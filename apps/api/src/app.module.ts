import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule } from '@nestjs/throttler';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './integrations/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { StocksModule } from './modules/market/stocks.module';
import { HealthModule } from './modules/health/health.module';
import { CacheModule } from './integrations/cache/cache.module';

@Module({
  imports: [
    // Load environment variables
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['../../.env', '.env'],
      ignoreEnvFile: process.env.NS_AFIA_IGNORE_ENV_FILES === 'true',
    }),

    // Redis cache (global)
    CacheModule,

    // Rate limiting
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),

    // Task scheduling for data fetches
    ScheduleModule.forRoot(),

    // Core modules
    PrismaModule,
    AuthModule,
    StocksModule,
    HealthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
