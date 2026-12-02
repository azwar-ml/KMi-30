-- CreateEnum
CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN', 'SUPERADMIN');

-- CreateEnum
CREATE TYPE "SubscriptionTier" AS ENUM ('FREE', 'PRO', 'INSTITUTIONAL');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT,
    "role" "Role" NOT NULL DEFAULT 'USER',
    "tier" "SubscriptionTier" NOT NULL DEFAULT 'FREE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Subscription" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "tier" "SubscriptionTier" NOT NULL,
    "maxMemos" INTEGER NOT NULL DEFAULT 10,
    "maxAlerts" INTEGER NOT NULL DEFAULT 5,
    "features" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "startDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endDate" TIMESTAMP(3),

    CONSTRAINT "Subscription_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Company" (
    "id" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sector" TEXT NOT NULL,
    "shortName" TEXT,
    "latestPrice" DOUBLE PRECISION,
    "latestVolume" BIGINT,
    "dayChangePercent" DOUBLE PRECISION,
    "lastFetchedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KMI30Index" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "ranking" INTEGER NOT NULL,
    "weight" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "KMI30Index_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KSE30Index" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "ranking" INTEGER NOT NULL,
    "weight" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "KSE30Index_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Price" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "open" DOUBLE PRECISION NOT NULL,
    "high" DOUBLE PRECISION NOT NULL,
    "low" DOUBLE PRECISION NOT NULL,
    "close" DOUBLE PRECISION NOT NULL,
    "volume" BIGINT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Price_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CompanyFundamental" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "totalAssets" DOUBLE PRECISION,
    "totalDebt" DOUBLE PRECISION,
    "equity" DOUBLE PRECISION,
    "debtToAssets" DOUBLE PRECISION,
    "revenue" DOUBLE PRECISION,
    "netIncome" DOUBLE PRECISION,
    "operatingCashFlow" DOUBLE PRECISION,
    "marketCap" DOUBLE PRECISION,
    "peRatio" DOUBLE PRECISION,
    "pbRatio" DOUBLE PRECISION,
    "nonHalalIncome" DOUBLE PRECISION,
    "illiquidAssets" DOUBLE PRECISION,
    "roe" DOUBLE PRECISION,
    "roa" DOUBLE PRECISION,
    "fcf" DOUBLE PRECISION,
    "moatStrength" TEXT,
    "dataSource" TEXT,
    "lastUpdated" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CompanyFundamental_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DCFAnalysis" (
    "id" TEXT NOT NULL,
    "fundamentalId" TEXT NOT NULL,
    "forecastYears" INTEGER NOT NULL DEFAULT 5,
    "terminalGrowthRate" DOUBLE PRECISION NOT NULL DEFAULT 0.02,
    "wacc" DOUBLE PRECISION NOT NULL DEFAULT 0.10,
    "terminalValue" DOUBLE PRECISION,
    "pvTerminalValue" DOUBLE PRECISION,
    "sumPVCashFlows" DOUBLE PRECISION,
    "enterpriseValue" DOUBLE PRECISION,
    "intrinsicValue" DOUBLE PRECISION,
    "fairValue" DOUBLE PRECISION,
    "downside" DOUBLE PRECISION,
    "upside" DOUBLE PRECISION,
    "marginOfSafety" DOUBLE PRECISION,
    "currentPrice" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DCFAnalysis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DCFSensitivity" (
    "id" TEXT NOT NULL,
    "dcfId" TEXT NOT NULL,
    "variable" TEXT NOT NULL,
    "baseValue" DOUBLE PRECISION NOT NULL,
    "testValue" DOUBLE PRECISION NOT NULL,
    "resultValue" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "DCFSensitivity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ShariaCompliance" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "debtAssetsRatio" DOUBLE PRECISION,
    "nonHalalIncomeRatio" DOUBLE PRECISION,
    "illiquidAssetsRatio" DOUBLE PRECISION,
    "isCompliant" BOOLEAN NOT NULL DEFAULT false,
    "complianceRating" INTEGER NOT NULL DEFAULT 0,
    "marginOfSafety" DOUBLE PRECISION,
    "failingCriteria" TEXT[],
    "flaggedForReview" BOOLEAN NOT NULL DEFAULT false,
    "lastAuditedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ShariaCompliance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AIMemo" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "headerBar" TEXT,
    "executiveSummary" TEXT,
    "scorecard" TEXT,
    "dcfAnalysis" TEXT,
    "businessMoat" TEXT,
    "riskFactors" TEXT,
    "macroContext" TEXT,
    "technicalView" TEXT,
    "sectorComparison" TEXT,
    "valuationSummary" TEXT,
    "disclaimer" TEXT,
    "generatedBy" TEXT NOT NULL DEFAULT 'Gemini-1.5-Flash',
    "generatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "promptTokens" INTEGER,
    "completionTokens" INTEGER,
    "totalCost" DOUBLE PRECISION,
    "expiresAt" TIMESTAMP(3),
    "regenerateRequired" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "AIMemo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Recommendation" (
    "id" TEXT NOT NULL,
    "memoId" TEXT NOT NULL,
    "signal" TEXT NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL,
    "entryZone" TEXT,
    "fairValue" DOUBLE PRECISION,
    "stopLoss" DOUBLE PRECISION,

    CONSTRAINT "Recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SavedMemo" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "memoId" TEXT NOT NULL,
    "title" TEXT,
    "notes" TEXT,
    "starred" BOOLEAN NOT NULL DEFAULT false,
    "savedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SavedMemo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserAlert" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "condition" TEXT NOT NULL,
    "threshold" DOUBLE PRECISION,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "triggered" BOOLEAN NOT NULL DEFAULT false,
    "triggeredAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UserAlert_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ScraperLog" (
    "id" TEXT NOT NULL,
    "source" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "recordsFetched" INTEGER NOT NULL DEFAULT 0,
    "startTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endTime" TIMESTAMP(3),
    "duration" INTEGER,
    "error" TEXT,
    "details" TEXT,

    CONSTRAINT "ScraperLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "APILog" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "endpoint" TEXT NOT NULL,
    "method" TEXT NOT NULL,
    "statusCode" INTEGER NOT NULL,
    "latency" INTEGER NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "APILog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GeminiPingLog" (
    "id" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "latency" INTEGER,
    "message" TEXT,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GeminiPingLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MLModel" (
    "id" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "modelType" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "trainingStartDate" TIMESTAMP(3) NOT NULL,
    "trainingEndDate" TIMESTAMP(3) NOT NULL,
    "accuracy" DOUBLE PRECISION,
    "rmse" DOUBLE PRECISION,
    "status" TEXT NOT NULL DEFAULT 'TRAINING',
    "metrics" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MLModel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ModelPrediction" (
    "id" TEXT NOT NULL,
    "modelId" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "predictedPrice" DOUBLE PRECISION NOT NULL,
    "confidence" DOUBLE PRECISION NOT NULL,
    "horizon" INTEGER NOT NULL,
    "actualPrice" DOUBLE PRECISION,
    "accuracy" DOUBLE PRECISION,
    "predictionDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolvedDate" TIMESTAMP(3),

    CONSTRAINT "ModelPrediction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Subscription_userId_key" ON "Subscription"("userId");

-- CreateIndex
CREATE INDEX "Subscription_userId_idx" ON "Subscription"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Company_symbol_key" ON "Company"("symbol");

-- CreateIndex
CREATE INDEX "Company_sector_idx" ON "Company"("sector");

-- CreateIndex
CREATE INDEX "Company_symbol_idx" ON "Company"("symbol");

-- CreateIndex
CREATE UNIQUE INDEX "KMI30Index_companyId_key" ON "KMI30Index"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "KMI30Index_ranking_key" ON "KMI30Index"("ranking");

-- CreateIndex
CREATE INDEX "KMI30Index_ranking_idx" ON "KMI30Index"("ranking");

-- CreateIndex
CREATE UNIQUE INDEX "KSE30Index_companyId_key" ON "KSE30Index"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "KSE30Index_ranking_key" ON "KSE30Index"("ranking");

-- CreateIndex
CREATE INDEX "Price_companyId_date_idx" ON "Price"("companyId", "date");

-- CreateIndex
CREATE INDEX "Price_date_idx" ON "Price"("date");

-- CreateIndex
CREATE UNIQUE INDEX "Price_companyId_date_key" ON "Price"("companyId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "CompanyFundamental_companyId_key" ON "CompanyFundamental"("companyId");

-- CreateIndex
CREATE INDEX "CompanyFundamental_companyId_idx" ON "CompanyFundamental"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "DCFAnalysis_fundamentalId_key" ON "DCFAnalysis"("fundamentalId");

-- CreateIndex
CREATE INDEX "DCFAnalysis_fundamentalId_idx" ON "DCFAnalysis"("fundamentalId");

-- CreateIndex
CREATE INDEX "DCFSensitivity_dcfId_idx" ON "DCFSensitivity"("dcfId");

-- CreateIndex
CREATE UNIQUE INDEX "ShariaCompliance_companyId_key" ON "ShariaCompliance"("companyId");

-- CreateIndex
CREATE INDEX "ShariaCompliance_companyId_idx" ON "ShariaCompliance"("companyId");

-- CreateIndex
CREATE INDEX "ShariaCompliance_isCompliant_idx" ON "ShariaCompliance"("isCompliant");

-- CreateIndex
CREATE INDEX "AIMemo_companyId_generatedAt_idx" ON "AIMemo"("companyId", "generatedAt");

-- CreateIndex
CREATE INDEX "AIMemo_expiresAt_idx" ON "AIMemo"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "Recommendation_memoId_key" ON "Recommendation"("memoId");

-- CreateIndex
CREATE INDEX "Recommendation_memoId_idx" ON "Recommendation"("memoId");

-- CreateIndex
CREATE INDEX "SavedMemo_userId_savedAt_idx" ON "SavedMemo"("userId", "savedAt");

-- CreateIndex
CREATE UNIQUE INDEX "SavedMemo_userId_memoId_key" ON "SavedMemo"("userId", "memoId");

-- CreateIndex
CREATE INDEX "UserAlert_userId_active_idx" ON "UserAlert"("userId", "active");

-- CreateIndex
CREATE INDEX "ScraperLog_source_startTime_idx" ON "ScraperLog"("source", "startTime");

-- CreateIndex
CREATE INDEX "APILog_userId_timestamp_idx" ON "APILog"("userId", "timestamp");

-- CreateIndex
CREATE INDEX "APILog_endpoint_statusCode_idx" ON "APILog"("endpoint", "statusCode");

-- CreateIndex
CREATE INDEX "GeminiPingLog_timestamp_idx" ON "GeminiPingLog"("timestamp");

-- CreateIndex
CREATE INDEX "MLModel_symbol_status_idx" ON "MLModel"("symbol", "status");

-- CreateIndex
CREATE UNIQUE INDEX "MLModel_symbol_modelType_version_key" ON "MLModel"("symbol", "modelType", "version");

-- CreateIndex
CREATE INDEX "ModelPrediction_symbol_horizon_idx" ON "ModelPrediction"("symbol", "horizon");

-- CreateIndex
CREATE INDEX "ModelPrediction_predictionDate_idx" ON "ModelPrediction"("predictionDate");

-- AddForeignKey
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KMI30Index" ADD CONSTRAINT "KMI30Index_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KSE30Index" ADD CONSTRAINT "KSE30Index_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Price" ADD CONSTRAINT "Price_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CompanyFundamental" ADD CONSTRAINT "CompanyFundamental_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DCFAnalysis" ADD CONSTRAINT "DCFAnalysis_fundamentalId_fkey" FOREIGN KEY ("fundamentalId") REFERENCES "CompanyFundamental"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DCFSensitivity" ADD CONSTRAINT "DCFSensitivity_dcfId_fkey" FOREIGN KEY ("dcfId") REFERENCES "DCFAnalysis"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ShariaCompliance" ADD CONSTRAINT "ShariaCompliance_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_memoId_fkey" FOREIGN KEY ("memoId") REFERENCES "AIMemo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedMemo" ADD CONSTRAINT "SavedMemo_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedMemo" ADD CONSTRAINT "SavedMemo_memoId_fkey" FOREIGN KEY ("memoId") REFERENCES "AIMemo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAlert" ADD CONSTRAINT "UserAlert_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "APILog" ADD CONSTRAINT "APILog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

