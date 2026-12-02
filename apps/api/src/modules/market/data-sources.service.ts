import { externalProvidersDisabled } from '../../config/external-providers';
import { Injectable, Logger, ServiceUnavailableException, BadGatewayException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { PrismaService } from '../../integrations/prisma/prisma.service';

interface NewsArticle {
  title: string;
  description: string;
  source: string;
  url: string;
  publishedAt: Date;
  sentiment: 'positive' | 'negative' | 'neutral';
  relevance: number; // 0-100
}

interface IMFIndicator {
  country: string;
  indicator: string;
  value: number;
  unit: string;
  lastUpdated: Date;
  trend: 'up' | 'down' | 'stable';
}

@Injectable()
export class DataSourcesService {
  private logger = new Logger('DataSourcesService');
  private newsApiKey: string;

  constructor(
    private configService: ConfigService,
    private httpService: HttpService,
    private prisma: PrismaService,
  ) {
    this.newsApiKey = this.configService.get<string>('NEWS_API_KEY', '');
  }

  /**
   * Fetch PSX and Pakistan market news from NewsAPI
   */
  async fetchPSXNews(): Promise<NewsArticle[]> {
    if (externalProvidersDisabled()) {
      throw new ServiceUnavailableException('External providers are disabled in this session');
    }
    if (!this.newsApiKey) throw new ServiceUnavailableException('News provider is not configured');
    try {
      this.logger.log('📰 Fetching PSX market news from NewsAPI...');

      // Query NewsAPI for Pakistan stocks/markets news
      const response = await firstValueFrom(
        this.httpService.get('https://newsapi.org/v2/everything', {
          timeout: 8000,
          params: {
            q: '(PSX OR "Pakistan Stock Exchange" OR "KMI-30" OR banking OR cement)',
            sortBy: 'publishedAt',
            language: 'en',
            apiKey: this.newsApiKey,
            pageSize: 20,
          },
        }),
      );

      const articles: NewsArticle[] = response.data.articles.map((article: any) => ({
        title: article.title,
        description: article.description,
        source: article.source.name,
        url: article.url,
        publishedAt: new Date(article.publishedAt),
        sentiment: this.analyzeSentiment(article.description || article.title),
        relevance: this.calculateRelevance(article.title, article.description),
      }));

      this.logger.log(`✓ Fetched ${articles.length} PSX news articles`);
      return articles;
    } catch {
      this.logger.warn('News provider request failed');
      throw new BadGatewayException('News provider unavailable');
    }
  }

  /**
   * Fetch IMF macro indicators for Pakistan
   */
  async fetchIMFIndicators(): Promise<IMFIndicator[]> {
    throw new ServiceUnavailableException('Verified macroeconomic data is unavailable');
  }

  /**
   * Analyze sentiment of text (basic implementation)
   */
  private analyzeSentiment(text: string): 'positive' | 'negative' | 'neutral' {
    const positiveKeywords = [
      'gain',
      'profit',
      'rise',
      'surge',
      'growth',
      'strong',
      'bullish',
      'upgrade',
      'recovery',
      'outperform',
    ];
    const negativeKeywords = [
      'loss',
      'decline',
      'fall',
      'crash',
      'weakness',
      'bearish',
      'downgrade',
      'recession',
      'underperform',
      'risk',
    ];

    const lowerText = text.toLowerCase();
    const positiveCount = positiveKeywords.filter((k) => lowerText.includes(k)).length;
    const negativeCount = negativeKeywords.filter((k) => lowerText.includes(k)).length;

    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  }

  /**
   * Calculate news relevance to KMI-30 stocks
   */
  private calculateRelevance(title: string, description: string): number {
    const text = (title + ' ' + description).toLowerCase();
    const kmiKeywords = ['psel', 'unity', 'hbl', 'sbl', 'trg', 'luck', 'ppl', 'ogdc', 'mcb', 'sngpl'];

    let relevanceScore = 0;
    if (text.includes('psx') || text.includes('pakistan stock exchange')) relevanceScore += 30;
    if (text.includes('kmi-30')) relevanceScore += 50;

    const matchedKeywords = kmiKeywords.filter((k) => text.includes(k)).length;
    relevanceScore += matchedKeywords * 15;

    return Math.min(relevanceScore, 100);
  }

}
