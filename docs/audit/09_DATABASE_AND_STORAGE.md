# Database and storage

Declared PostgreSQL schema, 19 models. The database catalog and data were not queried. Optionality, columns, foreign keys, indexes and defaults below are taken from the Prisma schema. No tracked migration history. Seed scripts require deliberate database writes. Redis or process memory provides transient caching. User passwords are stored as hashes by AuthService. No artifact/report object storage, financial report citations or portfolio tables found. A unique company fundamental snapshot cannot represent period history. AIMemo company ID and prediction/model symbols lack corresponding relational constraints. Price is unique per company/date and live sync can overwrite that day’s historical row. DB backup/recovery is unverified.

~~~mermaid
erDiagram
  User
  Subscription
  Company
  KMI30Index
  KSE30Index
  Price
  CompanyFundamental
  DCFAnalysis
  DCFSensitivity
  ShariaCompliance
  AIMemo
  Recommendation
  SavedMemo
  UserAlert
  ScraperLog
  APILog
  GeminiPingLog
  MLModel
  ModelPrediction
  User ||--o| Subscription : user
  Company ||--o| KMI30Index : company
  Company ||--o| KSE30Index : company
  Company ||--o{ Price : company
  Company ||--o| CompanyFundamental : company
  CompanyFundamental ||--o| DCFAnalysis : fundamental
  DCFAnalysis ||--o{ DCFSensitivity : dcf
  Company ||--o| ShariaCompliance : company
  AIMemo ||--o| Recommendation : memo
  User ||--o{ SavedMemo : user
  AIMemo ||--o{ SavedMemo : memo
  User ||--o{ UserAlert : user
  User o|--o{ APILog : user
~~~

## User

    id        String   @id @default(cuid())
    email     String   @unique
    password  String
    name      String?
    role      Role     @default(USER)
    tier      SubscriptionTier @default(FREE)
    subscription   Subscription?
    apiLogs        APILog[]
    savedMemos     SavedMemo[]
    alerts         UserAlert[]
    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt

## Subscription

    id        String   @id @default(cuid())
    userId    String   @unique
    tier      SubscriptionTier
    maxMemos     Int      @default(10)
    maxAlerts    Int      @default(5)
    features     String[] @default([])
    startDate DateTime @default(now())
    endDate   DateTime?
    user User @relation(fields: [userId], references: [id], onDelete: Cascade)
    @@index([userId])

## Company

    id           String   @id @default(cuid())
    symbol       String   @unique
    name         String
    sector       String
    shortName    String?
    kmi30Index   KMI30Index?
    kse30Index   KSE30Index?
    prices       Price[]
    fundamentals CompanyFundamental?
    shariah      ShariaCompliance?
    latestPrice  Float?
    latestVolume BigInt?
    dayChangePercent Float?
    lastFetchedAt DateTime?
    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
    @@index([sector])
    @@index([symbol])

## KMI30Index

    id        String   @id @default(cuid())
    companyId String   @unique
    ranking   Int      @unique
    weight    Float    // Portfolio weight percentage
    company   Company  @relation(fields: [companyId], references: [id], onDelete: Cascade)
    @@index([ranking])

## KSE30Index

    id        String   @id @default(cuid())
    companyId String   @unique
    ranking   Int      @unique
    weight    Float
    company   Company  @relation(fields: [companyId], references: [id], onDelete: Cascade)

## Price

    id        String   @id @default(cuid())
    companyId String
    open      Float
    high      Float
    low       Float
    close     Float
    volume    BigInt
    date      DateTime
    company   Company  @relation(fields: [companyId], references: [id], onDelete: Cascade)
    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
    @@unique([companyId, date])
    @@index([companyId, date])
    @@index([date])

## CompanyFundamental

    id        String   @id @default(cuid())
    companyId String   @unique
    totalAssets         Float?
    totalDebt           Float?
    equity              Float?
    debtToAssets        Float? // Shariah check: must be < 33%
    revenue             Float?
    netIncome           Float?
    operatingCashFlow   Float?
    marketCap           Float?
    peRatio             Float?
    pbRatio             Float?
    nonHalalIncome      Float? // Must be < 5% of revenue
    illiquidAssets      Float? // Must be > 25% for compliance buffer
    roe                 Float?
    roa                 Float?
    fcf                 Float? // Free Cash Flow
    moatStrength        String? // "Strong", "Moderate", "Weak"
    dataSource          String? // "PSX DPS" | "psxdata" | "API"
    lastUpdated         DateTime?
    company Company @relation(fields: [companyId], references: [id], onDelete: Cascade)
    dcfAnalysis DCFAnalysis?
    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
    @@index([companyId])

## DCFAnalysis

    id        String   @id @default(cuid())
    fundamentalId String @unique
    forecastYears         Int      @default(5)
    terminalGrowthRate    Float    @default(0.02) // 2%
    wacc                  Float    @default(0.10)  // 10% discount rate
    terminalValue         Float?
    pvTerminalValue       Float?
    sumPVCashFlows        Float?
    enterpriseValue       Float?
    intrinsicValue        Float?
    fairValue             Float?
    downside              Float?
    upside                Float?
    marginOfSafety        Float?
    currentPrice          Float?
    fundamental CompanyFundamental @relation(fields: [fundamentalId], references: [id], onDelete: Cascade)
    sensitivity DCFSensitivity[]
    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
    @@index([fundamentalId])

## DCFSensitivity

    id          String   @id @default(cuid())
    dcfId       String
    variable    String   // "WACC" | "TerminalGrowth" | "FCFGrowth"
    baseValue   Float
    testValue   Float
    resultValue Float
    dcf DCFAnalysis @relation(fields: [dcfId], references: [id], onDelete: Cascade)
    @@index([dcfId])

## ShariaCompliance

    id        String   @id @default(cuid())
    companyId String   @unique
    debtAssetsRatio         Float?  // < 33% (PASS)
    nonHalalIncomeRatio     Float?  // < 5% (PASS)
    illiquidAssetsRatio     Float?  // > 25% (PASS)
    isCompliant             Boolean @default(false)
    complianceRating        Int     @default(0) // 0-5 stars
    marginOfSafety          Float?  // How far below/above threshold
    failingCriteria         String[] // Which criteria failed
    flaggedForReview        Boolean @default(false)
    company Company @relation(fields: [companyId], references: [id], onDelete: Cascade)
    lastAuditedAt DateTime?
    createdAt     DateTime @default(now())
    updatedAt     DateTime @updatedAt
    @@index([companyId])
    @@index([isCompliant])

## AIMemo

    id        String   @id @default(cuid())
    companyId String
    headerBar              String?  // Symbol, Price, Change%
    executiveSummary       String?  // 2-3 sentences
    scorecard              String?  // Key metrics snapshot
    recommendation         Recommendation?
    dcfAnalysis            String?  // 2-Stage DCF explanation
    businessMoat           String?  // Competitive advantages
    riskFactors            String?  // Downside risks
    macroContext           String?  // GDP/Inflation/FX impact
    technicalView          String?  // Trend analysis
    sectorComparison       String?  // Peer benchmarking
    valuationSummary       String?  // P/E, P/B, EV/Sales
    disclaimer             String?  // Legal boilerplate
    generatedBy            String   @default("Gemini-1.5-Flash")
    generatedAt            DateTime @default(now())
    promptTokens           Int?
    completionTokens       Int?
    totalCost              Float?   // Gemini API cost
    expiresAt              DateTime? // TTL for cache
    regenerateRequired     Boolean @default(false)
    savedBy                SavedMemo[]
    @@index([companyId, generatedAt])
    @@index([expiresAt])

## Recommendation

    id        String   @id @default(cuid())
    memoId    String   @unique
    signal                String   // "BUY" | "HOLD" | "SELL"
    confidence            Float    // 0.0 - 1.0
    entryZone             String?  // Price range for entry
    fairValue             Float?
    stopLoss              Float?
    memo AIMemo @relation(fields: [memoId], references: [id], onDelete: Cascade)
    @@index([memoId])

## SavedMemo

    id        String   @id @default(cuid())
    userId    String
    memoId    String
    title     String?
    notes     String?
    starred   Boolean @default(false)
    savedAt   DateTime @default(now())
    user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
    memo      AIMemo   @relation(fields: [memoId], references: [id], onDelete: Cascade)
    @@unique([userId, memoId])
    @@index([userId, savedAt])

## UserAlert

    id        String   @id @default(cuid())
    userId    String
    symbol    String
    condition String   // e.g., "price_drop_5%" | "debt_ratio_alert"
    threshold Float?
    active    Boolean @default(true)
    triggered Boolean @default(false)
    triggeredAt DateTime?
    user User @relation(fields: [userId], references: [id], onDelete: Cascade)
    createdAt DateTime @default(now())
    @@index([userId, active])

## ScraperLog

    id        String   @id @default(cuid())
    source    String   // "psx-dps" | "psxdata" | "psx-api"
    status    String   // "SUCCESS" | "FAILED" | "PARTIAL"
    recordsFetched Int  @default(0)
    startTime DateTime @default(now())
    endTime   DateTime?
    duration  Int?     // milliseconds
    error     String?
    details   String?
    @@index([source, startTime])

## APILog

    id        String   @id @default(cuid())
    userId    String?
    endpoint  String
    method    String   // GET, POST, etc.
    statusCode Int
    latency   Int      // milliseconds
    timestamp DateTime @default(now())
    user      User?    @relation(fields: [userId], references: [id], onDelete: SetNull)
    @@index([userId, timestamp])
    @@index([endpoint, statusCode])

## GeminiPingLog

    id        String   @id @default(cuid())
    status    String   // "ONLINE" | "OFFLINE" | "DEGRADED"
    latency   Int?     // milliseconds
    message   String?
    timestamp DateTime @default(now())
    @@index([timestamp])

## MLModel

    id        String   @id @default(cuid())
    symbol    String
    modelType String   // "LSTM" | "RandomForest"
    version   String
    trainingStartDate DateTime
    trainingEndDate   DateTime
    accuracy  Float?
    rmse      Float?   // Root Mean Squared Error
    status    String   @default("TRAINING") // "TRAINING" | "DEPLOYED" | "ARCHIVED"
    metrics   String?  // JSON with detailed metrics
    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt
    @@unique([symbol, modelType, version])
    @@index([symbol, status])

## ModelPrediction

    id        String   @id @default(cuid())
    modelId   String
    symbol    String
    predictedPrice Float
    confidence Float // 0.0 - 1.0
    horizon   Int    // days ahead
    actualPrice Float?
    accuracy    Float?
    predictionDate DateTime @default(now())
    resolvedDate   DateTime?
    @@index([symbol, horizon])
    @@index([predictionDate])

## Enum definitions

    enum Role {
      USER
      ADMIN
      SUPERADMIN
    }

    enum SubscriptionTier {
      FREE
      PRO
      INSTITUTIONAL
    }
