import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../integrations/prisma/prisma.service';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);
  constructor(private readonly prisma: PrismaService) {}

  async getSystemHealth() {
    let database: 'CONNECTED' | 'DISCONNECTED' = 'DISCONNECTED';
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      database = 'CONNECTED';
    } catch {
      this.logger.warn('Database readiness check failed');
    }
    return {
      status: database === 'CONNECTED' ? 'HEALTHY' : 'UNHEALTHY',
      timestamp: new Date(),
      database,
      gemini: await this.pingGemini(),
      services: { dataEngine: 'LIVE_FEED_UNAVAILABLE', intelligence: 'PROVIDER_NOT_CHECKED', shariah: 'LOADED' },
    };
  }
  async pingGemini() {
    return {
      status: process.env.GEMINI_API_KEY ? 'NOT_CHECKED' : 'OFFLINE',
      message: process.env.GEMINI_API_KEY ? 'Configured; provider availability not checked' : 'Gemini is not configured',
    };
  }
}
