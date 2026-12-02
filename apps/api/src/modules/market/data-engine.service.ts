import { externalProvidersDisabled } from '../../config/external-providers';
import { BadGatewayException, BadRequestException, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../integrations/prisma/prisma.service';
import { firstValueFrom } from 'rxjs';
import * as unzip from 'jszip';

function validateHistoricalPrice(item: unknown, symbol: string) {
  if (!item || typeof item !== 'object') throw new BadGatewayException('Invalid historical quote');
  const { date, open, high, low, close, volume, symbol: suppliedSymbol, synthetic, source } = item as Record<string, unknown>;
  const price = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0;
  if ((suppliedSymbol !== undefined && suppliedSymbol !== symbol) ||
      (synthetic !== undefined && synthetic !== false) ||
      (typeof source === 'string' && /mock|fixture|synthetic|demo/i.test(source)) ||
      !price(open) || !price(high) || !price(low) || !price(close) ||
      low > Math.min(open, close) || high < Math.max(open, close) ||
      typeof volume !== 'number' || !Number.isSafeInteger(volume) || volume < 0 ||
      typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new BadGatewayException('Invalid historical quote');
  }
  const day = new Date(date + 'T00:00:00.000Z');
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== date || day.getTime() > Date.now()) {
    throw new BadGatewayException('Invalid historical trade date');
  }
  return { date: day, open, high, low, close, volume: BigInt(volume) };
}

@Injectable()
export class DataEngineService {
  private logger = new Logger('DataEngineService');

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {}

  async syncHistoricalPrices(symbol: string, days = 365) {
    if (!/^[A-Z0-9][A-Z0-9.-]{0,19}$/.test(symbol) || !Number.isInteger(days) || days < 1 || days > 365) {
      throw new BadRequestException('Invalid symbol or historical window');
    }
    if (externalProvidersDisabled()) {
      throw new ServiceUnavailableException('External providers are disabled in this session');
    }
    if (this.configService.get<string>('ENABLE_VERIFIED_HISTORICAL_INGESTION') !== 'true') {
      throw new ServiceUnavailableException('Historical ingestion is disabled pending provider approval');
    }
    const endpoint = this.configService.get<string>('PSXDATA_API_URL');
    if (!endpoint) throw new ServiceUnavailableException('No approved historical price provider configured');
    let url: URL;
    try {
      url = new URL(endpoint);
      if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) throw new Error();
      url.pathname = url.pathname.replace(/\/$/, '') + '/historical';
    } catch {
      throw new ServiceUnavailableException('Historical provider requires an approved HTTPS base URL');
    }
    const company = await this.prisma.company.findUnique({ where: { symbol }, select: { id: true } });
    if (!company) throw new BadRequestException('Unknown symbol');
    let payload: unknown;
    try {
      payload = (await firstValueFrom(this.httpService.get<unknown>(url.toString(), {
        params: { symbol, days }, timeout: 8000, maxRedirects: 0, maxContentLength: 2_000_000,
      }))).data;
    } catch {
      this.logger.warn('Historical price provider request failed');
      throw new BadGatewayException('Historical price provider unavailable');
    }
    if (!Array.isArray(payload) || payload.length > days) throw new BadGatewayException('Invalid historical price batch');
    const dates = new Set<string>();
    const rows = payload.map((item: unknown) => {
      const quote = validateHistoricalPrice(item, symbol);
      const day = quote.date.toISOString();
      if (dates.has(day)) throw new BadGatewayException('Duplicate historical trade date');
      dates.add(day);
      return { ...quote, companyId: company.id };
    });
    return this.prisma.$transaction(async (tx) => {
      const inserted = rows.length ? (await tx.price.createMany({ data: rows, skipDuplicates: true })).count : 0;
      await tx.scraperLog.create({ data: {
        source: 'psxdata', status: 'SUCCESS', recordsFetched: rows.length,
        details: JSON.stringify({ origin: url.origin, symbol, dates: [...dates], inserted }),
      } });
      return { fetched: rows.length, inserted };
    });
  }

  /**
   * Path C (The Crawler): Fetch PSX Header ZIP from https://dps.psx.com.pk/downloads
   * Extract and store constituent data (KMI-30 companies)
   */
  async fetchPSXHeaderZip(): Promise<any[]> {
    if (externalProvidersDisabled()) {
      throw new ServiceUnavailableException('External providers are disabled in this session');
    }
    try {
      this.logger.log('🔄 Path C (Crawler): Fetching PSX Header ZIP...');

      const zipUrl = 'https://dps.psx.com.pk/downloads/PSX_Header_Tradable_Indices.zip';
      
      const response = await firstValueFrom(
        this.httpService.get<ArrayBuffer>(zipUrl, {
          responseType: 'arraybuffer',
        }),
      );

      // Parse ZIP file
      const zip = new unzip();
      await zip.loadAsync(response.data);

      const constituents: Array<{ symbol: string; name: string; sector: string }> = [];
      
      // Look for CSV files in the ZIP
      for (const [filename, file] of Object.entries(zip.files)) {
        if (filename.includes('KMI-30') || filename.includes('KSE-30')) {
          const content = await file.async('string');
          const rows = content.split('\n').slice(1); // Skip header
          
          for (const row of rows) {
            const [symbol, name, sector] = row.split(',').map(s => s.trim());
            if (symbol) {
              constituents.push({ symbol: symbol || '', name: name || '', sector: sector || '' });
            }
          }
        }
      }

      this.logger.log(`✓ Extracted ${constituents.length} constituents from PSX Header ZIP`);

      await this.prisma.scraperLog.create({
        data: {
          source: 'psx-dps',
          status: 'SUCCESS',
          recordsFetched: constituents.length,
        },
      });

      return constituents;
    } catch (error) {
      this.logger.error('Path C (Crawler) fetch failed', error);
      
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      await this.prisma.scraperLog.create({
        data: {
          source: 'psx-dps',
          status: 'FAILED',
          error: errorMessage,
        },
      });

      return [];
    }
  }

  /**
   * Bulk create KMI-30 index companies
   */
  async seedKMI30Companies(constituents: any[]): Promise<void> {
    try {
      for (const constituent of constituents) {
        const company = await this.prisma.company.upsert({
          where: { symbol: constituent.symbol },
          update: {
            name: constituent.name,
            sector: constituent.sector,
          },
          create: {
            symbol: constituent.symbol,
            name: constituent.name,
            sector: constituent.sector,
            shortName: constituent.symbol,
          },
        });

        // Create KMI-30 index entry if not exists
        const indexRanking = constituents.indexOf(constituent) + 1;
        if (indexRanking <= 30) {
          await this.prisma.kMI30Index.upsert({
            where: { companyId: company.id },
            update: { ranking: indexRanking, weight: 100 / 30 },
            create: {
              companyId: company.id,
              ranking: indexRanking,
              weight: 100 / 30,
            },
          });
        }
      }

      this.logger.log(`✓ Seeded ${constituents.length} KMI-30 companies`);
    } catch (error) {
      this.logger.error('Failed to seed companies', error);
    }
  }
}
