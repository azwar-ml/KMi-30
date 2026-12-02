# Function and class registry

375 TypeScript/JavaScript AST entries across 66 files, including nested callbacks, methods and function-valued properties. IDs include source offset to disambiguate same-line callbacks. Callers are unique short-name matches and may include false positives. JSX, aliases, DI, and dynamic dispatch may not resolve. Inferred parameter and return types are left implicit. Database, API, side effects, and validation fields are static call indicators. Refer to the domain reports for semantic assessment and formulas.

| Path:line | Signature | Category | Calls | Caller candidates | Return / throw lines |
| --- | --- | --- | --- | --- | --- |
| backend/prisma/seed-with-data.ts:5 | seedWithLiveData() | Database | console.log, prisma.price.deleteMany, prisma.companyFundamental.deleteMany, prisma.shariaCompliance.deleteMany, prisma.kMI30Index.deleteMany, prisma.company.deleteMany, Promise.all, companies.map, prisma.kMI30Index.create, createdCompanies.find, prisma.price.create, Date, historicalDate.setDate, historicalDate.getDate, Math.random, Math.floor, prisma.companyFundamental.create, prisma.shariaCompliance.create |  |  /  |
| backend/prisma/seed-with-data.ts:38 | &lt;companies.map callback>(company) | Database | prisma.company.create |  |  /  |
| backend/prisma/seed-with-data.ts:77 | &lt;createdCompanies.find callback>(c) | Database |  |  |  /  |
| backend/prisma/seed-with-data.ts:202 | &lt;createdCompanies.find callback>(c) | Database |  |  |  /  |
| backend/prisma/seed-with-data.ts:235 | &lt;createdCompanies.find callback>(c) | Database |  |  |  /  |
| backend/prisma/seed-with-data.ts:261 | &lt;seedWithLiveData()   .catch callback>(e) | Database | console.error, process.exit |  |  /  |
| backend/prisma/seed-with-data.ts:265 | &lt;seedWithLiveData()   .catch((e) => {     console.error('❌ Seeding failed:', e);     process.exit(1);   })   .finally callback>() | Database | prisma.$disconnect |  |  /  |
| backend/prisma/seed.ts:61 | main() | Database | console.log, prisma.company.upsert, Math.min, prisma.company.findUnique, prisma.kMI30Index.upsert, prisma.user.upsert |  |  /  |
| backend/prisma/seed.ts:131 | &lt;main()   .catch callback>(e) | Database | console.error, process.exit |  |  /  |
| backend/prisma/seed.ts:135 | &lt;main()   .catch((e) => {     console.error(e);     process.exit(1);   })   .finally callback>() | Database | prisma.$disconnect |  |  /  |
| backend/src/app.controller.ts:4 | AppController | API | Controller |  |  /  |
| backend/src/app.controller.ts:6 | constructor(appService: AppService) | API |  |  |  /  |
| backend/src/app.controller.ts:8 | getHello(): string | API | Get, this.appService.getHello |  | 10 /  |
| backend/src/app.module.ts:13 | AppModule | Infrastructure or business logic | Module, ConfigModule.forRoot, ThrottlerModule.forRoot, ScheduleModule.forRoot |  |  /  |
| backend/src/app.service.ts:3 | AppService | Infrastructure or business logic | Injectable |  |  /  |
| backend/src/app.service.ts:5 | getHello(): string | Infrastructure or business logic |  |  | 6 /  |
| backend/src/auth/auth.controller.ts:4 | AuthController | Authentication | Controller |  |  /  |
| backend/src/auth/auth.controller.ts:6 | constructor(authService: AuthService) | Authentication |  |  |  /  |
| backend/src/auth/auth.controller.ts:8 | register(body: { email: string; password: string; name: string }) | Authentication | Post, HttpCode, Body, this.authService.register |  | 13 /  |
| backend/src/auth/auth.controller.ts:16 | login(body: { email: string; password: string }) | Authentication | Post, HttpCode, Body, this.authService.login |  | 19 /  |
| backend/src/auth/auth.module.ts:11 | AuthModule | Authentication | Module, PassportModule.register, JwtModule.registerAsync |  |  /  |
| backend/src/auth/auth.module.ts:17 | useFactory(configService: ConfigService) | Authentication | configService.get |  |  /  |
| backend/src/auth/auth.service.ts:6 | AuthService | Authentication | Injectable |  |  /  |
| backend/src/auth/auth.service.ts:8 | constructor(prisma: PrismaService, jwtService: JwtService) | Authentication |  |  |  /  |
| backend/src/auth/auth.service.ts:13 | register(email: string, password: string, name: string) | Authentication | this.prisma.user.findUnique, ConflictException, bcrypt.hash, this.prisma.user.create, this.jwtService.sign |  | 42 / 20 |
| backend/src/auth/auth.service.ts:53 | login(email: string, password: string) | Authentication | this.prisma.user.findUnique, UnauthorizedException, bcrypt.compare, this.jwtService.sign |  | 76 / 60, 66 |
| backend/src/auth/auth.service.ts:87 | validateUser(userId: string) | Authentication | this.prisma.user.findUnique, UnauthorizedException |  | 96 / 93 |
| backend/src/auth/jwt-auth.guard.ts:4 | JwtAuthGuard | Authentication | Injectable, AuthGuard |  |  /  |
| backend/src/auth/jwt.strategy.ts:13 | JwtStrategy | Authentication | Injectable, PassportStrategy, Logger |  |  /  |
| backend/src/auth/jwt.strategy.ts:17 | constructor(configService: ConfigService) | Authentication | super, ExtractJwt.fromAuthHeaderAsBearerToken, configService.get |  |  /  |
| backend/src/auth/jwt.strategy.ts:25 | validate(payload: any): Promise&lt;JwtPayload> | Authentication |  |  | 26 /  |
| backend/src/auth/roles.guard.ts:6 | RolesGuard | Authentication | Injectable |  |  /  |
| backend/src/auth/roles.guard.ts:8 | constructor(reflector: Reflector) | Authentication |  |  |  /  |
| backend/src/auth/roles.guard.ts:10 | canActivate(context: ExecutionContext): boolean | Authentication | this.reflector.get, context.getHandler, context.switchToHttp().getRequest, context.switchToHttp, ForbiddenException, requiredRoles.includes, requiredRoles.join |  | 14, 30 / 21, 25 |
| backend/src/cache/cache.module.ts:10 | CacheModule | Infrastructure or business logic | Module, NestCacheModule.registerAsync |  |  /  |
| backend/src/cache/cache.module.ts:15 | useFactory(configService: ConfigService): Promise&lt;any> | Infrastructure or business logic | configService.get, console.warn, parseInt |  | 20, 26 /  |
| backend/src/cache/cache.module.ts:37 | retryStrategy(times: number) | Infrastructure or business logic | Math.min |  | 39 /  |
| backend/src/health/health.controller.ts:5 | HealthController | API | Controller |  |  /  |
| backend/src/health/health.controller.ts:7 | constructor(healthService: HealthService) | API |  |  |  /  |
| backend/src/health/health.controller.ts:9 | getHealth() | API | Get, this.healthService.getSystemHealth |  | 11 /  |
| backend/src/health/health.controller.ts:14 | pingGemini() | API | Get, UseGuards, this.healthService.pingGemini |  | 17 /  |
| backend/src/health/health.module.ts:7 | HealthModule | Infrastructure or business logic | Module |  |  /  |
| backend/src/health/health.service.ts:5 | HealthService | Infrastructure or business logic | Injectable, Logger |  |  /  |
| backend/src/health/health.service.ts:9 | constructor(prisma: PrismaService, httpService: HttpService) | Infrastructure or business logic |  |  |  /  |
| backend/src/health/health.service.ts:14 | getSystemHealth() | Infrastructure or business logic | Date, this.checkDatabase, this.pingGemini | backend/src/health/health.controller.ts:9:287 | 27 /  |
| backend/src/health/health.service.ts:30 | checkDatabase(): Promise&lt;string> | Infrastructure or business logic | this.prisma.user.count, this.logger.error | backend/src/health/health.service.ts:14:360 | 33, 36 /  |
| backend/src/health/health.service.ts:40 | pingGemini(): Promise&lt;{     status: string;     latency: number;     message: string;   }> | Infrastructure or business logic | Date.now, this.prisma.geminiPingLog.create, this.logger.error |  | 51, 70, 87 /  |
| backend/src/main.ts:7 | bootstrap() | Infrastructure or business logic | NestFactory.create, app.get, Logger, app.use, helmet, app.enableCors, app.useGlobalPipes, ValidationPipe, app.listen, logger.log |  |  /  |
| backend/src/prisma/prisma.module.ts:4 | PrismaModule | Database | Module |  |  /  |
| backend/src/prisma/prisma.service.ts:4 | PrismaService | Database | Injectable, Global, Logger |  |  /  |
| backend/src/prisma/prisma.service.ts:9 | onModuleInit() | Database | this.$connect, this.logger.log |  |  /  |
| backend/src/prisma/prisma.service.ts:14 | enableShutdownHooks(app: INestApplication) | Database | process.on |  |  /  |
| backend/src/prisma/prisma.service.ts:16 | &lt;process.on callback>() | Database | this.logger.log, this.$disconnect, app.close |  |  /  |
| backend/src/stocks/data-engine.service.ts:22 | DataEngineService | Data ingestion | Injectable, Logger |  |  /  |
| backend/src/stocks/data-engine.service.ts:28 | constructor(cacheManager: Cache, httpService: HttpService, configService: ConfigService, prisma: PrismaService) | Data ingestion | Inject |  |  /  |
| backend/src/stocks/data-engine.service.ts:39 | fetchLivePrices(): Promise&lt;PriceData[]> | Data ingestion | this.cacheManager.get, this.logger.log, mockPrices.map, this.cacheManager.set, this.prisma.scraperLog.create, this.logger.error, this.logger.warn |  | 48, 96, 115, 118 /  |
| backend/src/stocks/data-engine.service.ts:67 | &lt;mockPrices.map callback>(item: any) | Data ingestion | Date |  |  /  |
| backend/src/stocks/data-engine.service.ts:125 | fetchHistoricalData(symbol: string, days: number): Promise&lt;PriceData[]> | Data ingestion | this.logger.log, this.configService.get, firstValueFrom, this.httpService.get, response.data.map, this.prisma.scraperLog.create, this.logger.error | backend/src/stocks/stocks.service.ts:187:5797 | 157, 170 /  |
| backend/src/stocks/data-engine.service.ts:137 | &lt;response.data.map callback>(item: any) | Data ingestion | Date |  |  /  |
| backend/src/stocks/data-engine.service.ts:178 | fetchPSXHeaderZip(): Promise&lt;any[]> | Data ingestion | this.logger.log, firstValueFrom, this.httpService.get, unzip, zip.loadAsync, Object.entries, filename.includes, file.async, content.split('\n').slice, content.split, row.split(',').map, row.split, constituents.push, this.prisma.scraperLog.create, this.logger.error | backend/src/stocks/stocks.service.ts:217:6813 | 221, 234 /  |
| backend/src/stocks/data-engine.service.ts:203 | &lt;row.split(',').map callback>(s) | Data ingestion | s.trim |  |  /  |
| backend/src/stocks/data-engine.service.ts:241 | syncMacroData(): Promise&lt;void> | Data ingestion | this.logger.log, this.logger.error |  |  /  |
| backend/src/stocks/data-engine.service.ts:258 | syncNewsHeadlines(): Promise&lt;void> | Data ingestion | this.logger.log, this.configService.get, this.logger.warn, firstValueFrom, this.httpService.get, this.logger.error |  | 265 /  |
| backend/src/stocks/data-engine.service.ts:289 | storePrices(prices: PriceData[]): Promise&lt;void> | Data ingestion | this.prisma.company.findUnique, this.logger.warn, this.prisma.price.upsert, Date, price.date.toDateString, this.logger.log, this.logger.error | backend/src/stocks/stocks.service.ts:171:5207, backend/src/stocks/stocks.service.ts:187:5797 |  /  |
| backend/src/stocks/data-engine.service.ts:336 | seedKMI30Companies(constituents: any[]): Promise&lt;void> | Data ingestion | this.prisma.company.upsert, constituents.indexOf, this.prisma.kMI30Index.upsert, this.logger.log, this.logger.error | backend/src/stocks/stocks.service.ts:217:6813 |  /  |
| backend/src/stocks/data-sources.service.ts:26 | DataSourcesService | Data ingestion | Injectable, Logger |  |  /  |
| backend/src/stocks/data-sources.service.ts:32 | constructor(configService: ConfigService, httpService: HttpService, prisma: PrismaService) | Data ingestion | this.configService.get |  |  /  |
| backend/src/stocks/data-sources.service.ts:44 | fetchPSXNews(): Promise&lt;NewsArticle[]> | Data ingestion | this.logger.log, firstValueFrom, this.httpService.get, response.data.articles.map, this.logger.error, this.getMockNews | backend/src/stocks/stocks.service.ts:314:9480 | 72, 75 /  |
| backend/src/stocks/data-sources.service.ts:61 | &lt;response.data.articles.map callback>(article: any) | Data ingestion | Date, this.analyzeSentiment, this.calculateRelevance |  |  /  |
| backend/src/stocks/data-sources.service.ts:82 | fetchIMFIndicators(): Promise&lt;IMFIndicator[]> | Data ingestion | this.logger.log, firstValueFrom, this.httpService.get, Date, this.logger.error, this.getMockIMFIndicators | backend/src/stocks/stocks.service.ts:328:9850 | 148, 151 /  |
| backend/src/stocks/data-sources.service.ts:158 | analyzeSentiment(text: string): 'positive' &#124; 'negative' &#124; 'neutral' | Data ingestion | text.toLowerCase, positiveKeywords.filter, negativeKeywords.filter | backend/src/stocks/data-sources.service.ts:61:1806 | 188, 189, 190 /  |
| backend/src/stocks/data-sources.service.ts:185 | &lt;positiveKeywords.filter callback>(k) | Data ingestion | lowerText.includes |  |  /  |
| backend/src/stocks/data-sources.service.ts:186 | &lt;negativeKeywords.filter callback>(k) | Data ingestion | lowerText.includes |  |  /  |
| backend/src/stocks/data-sources.service.ts:196 | calculateRelevance(title: string, description: string): number | Data ingestion | (title + ' ' + description).toLowerCase, text.includes, kmiKeywords.filter, Math.min | backend/src/stocks/data-sources.service.ts:61:1806 | 207 /  |
| backend/src/stocks/data-sources.service.ts:204 | &lt;kmiKeywords.filter callback>(k) | Data ingestion | text.includes |  |  /  |
| backend/src/stocks/data-sources.service.ts:213 | getMockNews(): NewsArticle[] | Data ingestion | Date, Date.now |  | 214 /  |
| backend/src/stocks/data-sources.service.ts:270 | getMockIMFIndicators(): IMFIndicator[] | Data ingestion | Date | backend/src/stocks/data-sources.service.ts:82:2513 | 271 /  |
| backend/src/stocks/intelligence.service.ts:28 | IntelligenceService | AI or machine learning | Injectable, Logger |  |  /  |
| backend/src/stocks/intelligence.service.ts:33 | constructor(configService: ConfigService, prisma: PrismaService, httpService: HttpService) | AI or machine learning | this.configService.get |  |  /  |
| backend/src/stocks/intelligence.service.ts:44 | generateAIMemo(symbol: string): Promise&lt;any> | AI or machine learning | this.logger.log, Error, this.prisma.company.findUnique, this.buildMemoContext, this.callGemini, this.prisma.aIMemo.create, Date, Date.now, this.logger.error | backend/src/stocks/intelligence.service.ts:249:8210 | 104 / 49, 63, 107 |
| backend/src/stocks/intelligence.service.ts:114 | callGemini(context: string): Promise&lt;MemoSections> | AI or machine learning | this.buildGeminiPrompt, firstValueFrom, this.httpService.post, this.parseMemoResponse, this.logger.error | backend/src/stocks/intelligence.service.ts:44:1167 | 141 / 144 |
| backend/src/stocks/intelligence.service.ts:151 | buildMemoContext(company: any): string | AI or machine learning |  | backend/src/stocks/intelligence.service.ts:44:1167 | 156 /  |
| backend/src/stocks/intelligence.service.ts:182 | buildGeminiPrompt(context: string): string | AI or machine learning |  | backend/src/stocks/intelligence.service.ts:114:3444 | 183 /  |
| backend/src/stocks/intelligence.service.ts:211 | parseMemoResponse(content: string): MemoSections | AI or machine learning | content.match, Error, JSON.parse, this.logger.error | backend/src/stocks/intelligence.service.ts:114:3444 | 220 / 216, 242 |
| backend/src/stocks/intelligence.service.ts:249 | getMemoOrGenerate(symbol: string): Promise&lt;any> | AI or machine learning | this.prisma.company.findUnique, Error, this.prisma.aIMemo.findFirst, Date, this.logger.log, this.generateAIMemo, this.logger.warn, this.getMockMemo | backend/src/stocks/stocks.service.ts:159:4908 | 271, 275, 279 / 256 |
| backend/src/stocks/intelligence.service.ts:286 | getMockMemo(symbol: string): any | AI or machine learning | Date | backend/src/stocks/intelligence.service.ts:249:8210 | 363 /  |
| backend/src/stocks/mock-psx-api.service.ts:18 | MockPSXApiService | Data ingestion | Injectable, Logger, Map, Date |  |  /  |
| backend/src/stocks/mock-psx-api.service.ts:167 | constructor(configService: ConfigService, httpService: HttpService) | Data ingestion | this.configService.get |  |  /  |
| backend/src/stocks/mock-psx-api.service.ts:178 | fetchLivePrices(): Promise&lt;PSXPrice[]> | Data ingestion | this.logger.log, firstValueFrom, this.httpService.get, Array.isArray, this.logger.warn, this.getMockLivePrices, this.logger.error |  | 192, 199, 202 /  |
| backend/src/stocks/mock-psx-api.service.ts:209 | getMockLivePrices(): PSXPrice[] | Data ingestion | Array.from(this.mockLivePrices.values()).map, Array.from, this.mockLivePrices.values | backend/src/stocks/mock-psx-api.service.ts:178:3668 | 210 /  |
| backend/src/stocks/mock-psx-api.service.ts:210 | &lt;Array.from(this.mockLivePrices.values()).map callback>(price) | Data ingestion | Math.random, parseFloat, simulatedClose.toFixed, changeFromOpen.toFixed, changePercent.toFixed, Date |  | 217 /  |
| backend/src/stocks/mock-psx-api.service.ts:230 | getPriceForSymbol(symbol: string): Promise&lt;PSXPrice &#124; null> | Data ingestion | this.fetchLivePrices, prices.find |  | 232 /  |
| backend/src/stocks/mock-psx-api.service.ts:232 | &lt;prices.find callback>(p) | Data ingestion |  |  |  /  |
| backend/src/stocks/mock-psx-api.service.ts:238 | getKMI30Prices(): Promise&lt;PSXPrice[]> | Data ingestion | this.fetchLivePrices |  | 239 /  |
| backend/src/stocks/shariah.service.ts:11 | ShariaService | Financial calculation | Injectable, Logger |  |  /  |
| backend/src/stocks/shariah.service.ts:20 | constructor(prisma: PrismaService) | Financial calculation |  |  |  /  |
| backend/src/stocks/shariah.service.ts:26 | auditCompliance(companyId: string): Promise&lt;any> | Financial calculation | this.logger.log, this.prisma.company.findUnique, Error, this.logger.warn, this.createDefaultCompliance, failingCriteria.push, Math.max, this.calculateMarginOfSafety, this.prisma.shariaCompliance.upsert, Date, failingCriteria.join, this.logger.error | backend/src/stocks/shariah.service.ts:137:4473 | 42, 127 / 36, 130 |
| backend/src/stocks/shariah.service.ts:137 | auditAllKMI30(): Promise&lt;void> | Financial calculation | this.logger.log, this.prisma.kMI30Index.findMany, this.auditCompliance, this.logger.error | backend/src/stocks/stocks.service.ts:233:7445 |  / 167 |
| backend/src/stocks/shariah.service.ts:174 | getNonCompliantCompanies(): Promise&lt;any[]> | Financial calculation | this.prisma.shariaCompliance.findMany, this.logger.error |  | 184 / 187 |
| backend/src/stocks/shariah.service.ts:194 | checkAndFlagThresholdBreach(symbol: string): Promise&lt;boolean> | Financial calculation | this.prisma.company.findUnique, this.logger.warn, this.logger.error |  | 202, 212, 215 /  |
| backend/src/stocks/shariah.service.ts:222 | calculateMarginOfSafety(debtAssetsRatio: number &#124; null, nonHalalIncomeRatio: number &#124; null): number | Financial calculation | Math.min | backend/src/stocks/shariah.service.ts:26:736 | 226, 233, 236 /  |
| backend/src/stocks/shariah.service.ts:242 | createDefaultCompliance(companyId: string): Promise&lt;any> | Financial calculation | this.prisma.shariaCompliance.upsert | backend/src/stocks/shariah.service.ts:26:736 | 243 /  |
| backend/src/stocks/shariah.service.ts:264 | getComplianceSummary(): Promise&lt;any> | Financial calculation | this.prisma.shariaCompliance.count, (compliant / total * 100).toFixed, this.logger.error | backend/src/stocks/stocks.service.ts:233:7445, backend/src/stocks/stocks.service.ts:248:7939 | 274 / 283 |
| backend/src/stocks/stocks.controller.ts:6 | StocksController | API | Controller, Logger |  |  /  |
| backend/src/stocks/stocks.controller.ts:10 | constructor(stocksService: StocksService) | API |  |  |  /  |
| backend/src/stocks/stocks.controller.ts:15 | getKMI30() | API | Get, this.stocksService.getKMI30Companies |  | 17 /  |
| backend/src/stocks/stocks.controller.ts:23 | getAllCompanies(skip: string, take: string, search: string) | API | Get, Query, this.stocksService.getAllCompaniesWithPagination, parseInt |  | 29 /  |
| backend/src/stocks/stocks.controller.ts:39 | getStock(symbol: string) | API | Get, Param, this.stocksService.getStockDetails |  | 41 /  |
| backend/src/stocks/stocks.controller.ts:47 | getMemo(symbol: string) | API | Get, UseGuards, Param, this.stocksService.getMemoForStock |  | 50 /  |
| backend/src/stocks/stocks.controller.ts:56 | syncLivePrices() | API | Post, UseGuards, Roles, this.stocksService.syncLivePrices |  | 61 /  |
| backend/src/stocks/stocks.controller.ts:67 | syncHistoricalData(body: { symbols?: string[] }) | API | Post, UseGuards, Roles, Body, this.stocksService.syncHistoricalData |  | 72 /  |
| backend/src/stocks/stocks.controller.ts:78 | syncPSXHeader() | API | Post, UseGuards, Roles, this.stocksService.syncPSXHeader |  | 83 /  |
| backend/src/stocks/stocks.controller.ts:89 | auditShariah() | API | Post, UseGuards, Roles, this.stocksService.auditAllShariah |  | 94 /  |
| backend/src/stocks/stocks.controller.ts:100 | getMarketNews() | API | Get, this.stocksService.getMarketNews |  | 102 /  |
| backend/src/stocks/stocks.controller.ts:108 | getMacroIndicators() | API | Get, this.stocksService.getMacroIndicators |  | 110 /  |
| backend/src/stocks/stocks.controller.ts:116 | getNonCompliant() | API | Get, UseGuards, this.stocksService.getNonCompliantCompanies |  | 119 /  |
| backend/src/stocks/stocks.controller.ts:125 | getScraperLogs() | API | Get, UseGuards, Roles, this.stocksService.getScraperLogs |  | 130 /  |
| backend/src/stocks/stocks.controller.ts:136 | getLatencyLogs() | API | Get, UseGuards, Roles, this.stocksService.getLatencyLogs |  | 141 /  |
| backend/src/stocks/stocks.module.ts:11 | StocksModule | Infrastructure or business logic | Module |  |  /  |
| backend/src/stocks/stocks.service.ts:8 | StocksService | Infrastructure or business logic | Injectable, Logger |  |  /  |
| backend/src/stocks/stocks.service.ts:12 | constructor(dataEngine: DataEngineService, intelligence: IntelligenceService, sharia: ShariaService, dataSources: DataSourcesService, prisma: PrismaService) | Infrastructure or business logic |  |  |  /  |
| backend/src/stocks/stocks.service.ts:23 | getKMI30Companies(): Promise&lt;any[]> | Infrastructure or business logic | this.prisma.kMI30Index.findMany, companies.map, this.logger.error | backend/src/stocks/stocks.controller.ts:15:497 | 37 / 51 |
| backend/src/stocks/stocks.service.ts:37 | &lt;companies.map callback>(index) | Infrastructure or business logic | Number, this.calculateChange |  |  /  |
| backend/src/stocks/stocks.service.ts:58 | getAllCompaniesWithPagination(skip: number, take: number, search: string): Promise&lt;any> | Infrastructure or business logic | Promise.all, this.prisma.company.findMany, this.prisma.company.count, companies.map, this.logger.error | backend/src/stocks/stocks.controller.ts:23:654 | 88 / 108 |
| backend/src/stocks/stocks.service.ts:89 | &lt;companies.map callback>(company: any) | Infrastructure or business logic | Number, this.calculateChange |  |  /  |
| backend/src/stocks/stocks.service.ts:115 | getStockDetails(symbol: string): Promise&lt;any> | Infrastructure or business logic | this.prisma.company.findUnique, Error, company.prices.map, this.logger.error |  | 131 / 128, 152 |
| backend/src/stocks/stocks.service.ts:145 | &lt;company.prices.map callback>(price) | Infrastructure or business logic | Number |  |  /  |
| backend/src/stocks/stocks.service.ts:159 | getMemoForStock(symbol: string): Promise&lt;any> | Infrastructure or business logic | this.intelligence.getMemoOrGenerate, this.logger.error | backend/src/stocks/stocks.controller.ts:47:1225 | 161 / 164 |
| backend/src/stocks/stocks.service.ts:171 | syncLivePrices(): Promise&lt;any> | Infrastructure or business logic | this.logger.log, this.dataEngine.fetchLivePrices, this.dataEngine.storePrices, this.logger.error |  | 176, 180 /  |
| backend/src/stocks/stocks.service.ts:187 | syncHistoricalData(symbols: string[]): Promise&lt;any> | Infrastructure or business logic | this.logger.log, this.prisma.kMI30Index.findMany, companies.map, this.dataEngine.fetchHistoricalData, this.dataEngine.storePrices, this.logger.error |  | 206, 210 /  |
| backend/src/stocks/stocks.service.ts:196 | &lt;companies.map callback>(c) | Infrastructure or business logic |  |  |  /  |
| backend/src/stocks/stocks.service.ts:217 | syncPSXHeader(): Promise&lt;any> | Infrastructure or business logic | this.logger.log, this.dataEngine.fetchPSXHeaderZip, this.dataEngine.seedKMI30Companies, this.logger.error |  | 222, 226 /  |
| backend/src/stocks/stocks.service.ts:233 | auditAllShariah(): Promise&lt;any> | Infrastructure or business logic | this.sharia.auditAllKMI30, this.sharia.getComplianceSummary, this.logger.error | backend/src/stocks/stocks.controller.ts:89:2290 | 237, 241 /  |
| backend/src/stocks/stocks.service.ts:248 | getShariaStatus(): Promise&lt;any> | Infrastructure or business logic | this.sharia.getComplianceSummary, this.logger.error |  | 250 / 253 |
| backend/src/stocks/stocks.service.ts:260 | getNonCompliantCompanies(): Promise&lt;any[]> | Infrastructure or business logic | this.sharia.getNonCompliantCompanies, this.logger.error |  | 262 / 265 |
| backend/src/stocks/stocks.service.ts:272 | getScraperLogs(): Promise&lt;any[]> | Infrastructure or business logic | this.prisma.scraperLog.findMany, this.logger.error |  | 274 / 280 |
| backend/src/stocks/stocks.service.ts:287 | getLatencyLogs(): Promise&lt;any[]> | Infrastructure or business logic | this.prisma.aPILog.findMany, this.logger.error |  | 289 / 295 |
| backend/src/stocks/stocks.service.ts:302 | calculateChange(prices: any[]): number | Financial calculation |  | backend/src/stocks/stocks.service.ts:37:1193, backend/src/stocks/stocks.service.ts:89:2730 | 303, 308 /  |
| backend/src/stocks/stocks.service.ts:314 | getMarketNews(): Promise&lt;any[]> | Infrastructure or business logic | this.logger.log, this.dataSources.fetchPSXNews, this.logger.error |  | 318 / 321 |
| backend/src/stocks/stocks.service.ts:328 | getMacroIndicators(): Promise&lt;any[]> | Infrastructure or business logic | this.logger.log, this.dataSources.fetchIMFIndicators, this.logger.error |  | 332 / 335 |
| frontend/next.config.js:12 | headers() | Frontend |  |  |  /  |
| frontend/src/app/(auth)/login/page.tsx:25 | LoginPage() | Frontend | useRouter, useAuth, useState, useForm, zodResolver, handleSubmit, register |  | 49 /  |
| frontend/src/app/(auth)/login/page.tsx:38 | onSubmit(data: LoginForm) | Frontend | setServerError, login |  |  /  |
| frontend/src/app/(auth)/login/page.tsx:197 | &lt;anonymous>() | Frontend | router.push |  |  /  |
| frontend/src/app/(auth)/register/page.tsx:22 | &lt;z   .object({     name: z.string().min(2, 'Name must be at least 2 characters'),     email: z.string().email('Invalid email address'),     password: z.string().min(8, 'Password must be at least 8 characters'),     confirmPassword: z.string(),   })   .refine callback>(data) | Frontend |  |  |  /  |
| frontend/src/app/(auth)/register/page.tsx:32 | RegisterPage() | Frontend | useRouter, useAuth, useState, useForm, zodResolver, handleSubmit, register |  | 56 /  |
| frontend/src/app/(auth)/register/page.tsx:45 | onSubmit(data: RegisterForm) | Frontend | setServerError, registerUser |  |  /  |
| frontend/src/app/(auth)/register/page.tsx:260 | &lt;anonymous>() | Frontend | router.push |  |  /  |
| frontend/src/app/(dashboard)/admin/page.tsx:20 | AdminPage() | Frontend | useState, useSyncLivePrices, useSyncHistorical, useSyncPSXHeader, useAuditShariah, useScraperLogs, useLatencyLogs, scraperLogs.data.map, latencyLogs.data.slice(0, 10).map, latencyLogs.data.slice |  | 33 /  |
| frontend/src/app/(dashboard)/admin/page.tsx:67 | &lt;anonymous>() | Frontend | syncLive.mutate |  |  /  |
| frontend/src/app/(dashboard)/admin/page.tsx:87 | &lt;anonymous>() | Frontend | syncHistorical.mutate |  |  /  |
| frontend/src/app/(dashboard)/admin/page.tsx:107 | &lt;anonymous>() | Frontend | syncPSXHeader.mutate |  |  /  |
| frontend/src/app/(dashboard)/admin/page.tsx:127 | &lt;anonymous>() | Frontend | auditShariah.mutate |  |  /  |
| frontend/src/app/(dashboard)/admin/page.tsx:154 | &lt;anonymous>() | Frontend | setShowLogs |  |  /  |
| frontend/src/app/(dashboard)/admin/page.tsx:176 | &lt;scraperLogs.data.map callback>(log) | Frontend |  |  |  /  |
| frontend/src/app/(dashboard)/admin/page.tsx:197 | &lt;latencyLogs.data.slice(0, 10).map callback>(log) | Frontend |  |  |  /  |
| frontend/src/app/(dashboard)/ai-committee/page.tsx:12 | AICommitteePage() | Frontend | useKMI30, useState, companies?.map |  | 16 /  |
| frontend/src/app/(dashboard)/ai-committee/page.tsx:36 | &lt;companies?.map callback>(company) | Frontend | company.change.toFixed |  |  /  |
| frontend/src/app/(dashboard)/ai-committee/page.tsx:39 | &lt;anonymous>() | Frontend | setSelectedSymbol |  |  /  |
| frontend/src/app/(dashboard)/faq/page.tsx:12 | FAQPage() | Frontend |  |  | 13 /  |
| frontend/src/app/(dashboard)/health/page.tsx:11 | HealthPage() | Frontend | useSystemHealth, useState, useGeminiPing, new Date(health.timestamp).toLocaleString, Date |  | 16 /  |
| frontend/src/app/(dashboard)/health/page.tsx:119 | &lt;anonymous>() | Frontend | setPingGemini |  |  /  |
| frontend/src/app/(dashboard)/layout.tsx:9 | ProtectedLayout({   children, }: {   children: React.ReactNode; }) | Frontend |  |  | 14 /  |
| frontend/src/app/(dashboard)/markets/page.tsx:17 | MarketsPage() | Frontend | useState, useAllCompanies, useMemo, companies.map |  | 36 /  |
| frontend/src/app/(dashboard)/markets/page.tsx:25 | &lt;useMemo callback>() | Frontend | setTimeout |  | 29 /  |
| frontend/src/app/(dashboard)/markets/page.tsx:26 | &lt;setTimeout callback>() | Frontend |  |  |  /  |
| frontend/src/app/(dashboard)/markets/page.tsx:29 | &lt;anonymous>() | Frontend | clearTimeout |  |  /  |
| frontend/src/app/(dashboard)/markets/page.tsx:65 | &lt;anonymous>(e) | Frontend | setSearchTerm |  |  /  |
| frontend/src/app/(dashboard)/markets/page.tsx:124 | &lt;companies.map callback>(company: any, idx: number) | Frontend | formatCurrency, formatPercentChange |  | 129 /  |
| frontend/src/app/(dashboard)/markets/page.tsx:190 | &lt;anonymous>() | Frontend | setDisplayCount |  |  /  |
| frontend/src/app/(dashboard)/news/page.tsx:8 | formatTimeAgo(date: Date &#124; string): string | Frontend | Date, now.getTime, past.getTime, Math.floor, past.toLocaleDateString |  | 16, 17, 18, 19, 20 /  |
| frontend/src/app/(dashboard)/news/page.tsx:23 | NewsSection() | Frontend | useMarketNews, news.map |  | 49, 57 /  |
| frontend/src/app/(dashboard)/news/page.tsx:26 | getSentimentIcon(sentiment: string) | Frontend |  |  | 29, 31, 33 /  |
| frontend/src/app/(dashboard)/news/page.tsx:37 | getSentimentColor(sentiment: string) | Frontend |  |  | 40, 42, 44 /  |
| frontend/src/app/(dashboard)/news/page.tsx:80 | &lt;news.map callback>(article: any, idx: number) | Frontend | getSentimentColor, getSentimentIcon, formatTimeAgo |  |  /  |
| frontend/src/app/(dashboard)/news/page.tsx:136 | MacroIndicatorsSection() | Frontend | useMacroIndicators, indicators?.map |  | 139 /  |
| frontend/src/app/(dashboard)/news/page.tsx:144 | &lt;indicators?.map callback>(indicator: any, idx: number) | Frontend | new Date(indicator.lastUpdated).toLocaleDateString, Date |  |  /  |
| frontend/src/app/(dashboard)/news/page.tsx:174 | NewsPage() | Frontend |  |  | 175 /  |
| frontend/src/app/(dashboard)/page.tsx:19 | DashboardPage() | Frontend | useState, useStockDetails |  | 23 /  |
| frontend/src/app/(dashboard)/shariah/page.tsx:12 | ShariaPage() | Frontend | useShariaStatus, useNonCompliantStocks, parseInt, nonCompliant.map |  | 16 /  |
| frontend/src/app/(dashboard)/shariah/page.tsx:97 | &lt;nonCompliant.map callback>(company) | Frontend |  |  |  /  |
| frontend/src/app/error.tsx:9 | reset(): void | Frontend |  |  |  /  |
| frontend/src/app/error.tsx:16 | ErrorPage({ error, reset }: ErrorPageProps) | Frontend | useEffect, error.digest.substring |  | 21 /  |
| frontend/src/app/error.tsx:17 | &lt;useEffect callback>() | Frontend | console.error |  |  /  |
| frontend/src/app/layout.tsx:27 | RootLayout({   children, }: {   children: React.ReactNode; }) | Frontend |  |  | 32 /  |
| frontend/src/app/page.tsx:20 | RootPage() | Frontend | useRouter, useAuth, useState, useStockDetails, useEffect |  | 33, 46, 49 /  |
| frontend/src/app/page.tsx:26 | &lt;useEffect callback>() | Frontend | router.push |  |  /  |
| frontend/src/components/admin/pulse-widget.tsx:12 | AdminPulseWidget() | Frontend | useSystemHealth, formatTime |  | 16, 27 /  |
| frontend/src/components/admin/pulse-widget.tsx:75 | StatusOrb({ label, isOnline, latency }: StatusOrbProps) | Frontend |  |  | 76 /  |
| frontend/src/components/analysis/dcf-slider-lab.tsx:11 | onCalculate(fairValue: number): void | Frontend |  |  |  /  |
| frontend/src/components/analysis/dcf-slider-lab.tsx:18 | DCFSliderLab({   currentPrice = 1450,   baseGrowthRate = 0.08,   baseWACC = 0.095,   onCalculate, }: DCFSliderLabProps) | Frontend | useState, useMemo, formatCurrency, (growthRate * 100).toFixed, (wacc * 100).toFixed, upside.toFixed |  | 59 /  |
| frontend/src/components/analysis/dcf-slider-lab.tsx:29 | &lt;useMemo callback>() | Frontend | Math.pow, Math.round |  | 45 /  |
| frontend/src/components/analysis/dcf-slider-lab.tsx:49 | &lt;useMemo callback>() | Frontend | setTimeout |  | 53 /  |
| frontend/src/components/analysis/dcf-slider-lab.tsx:51 | &lt;setTimeout callback>() | Frontend | setDisplayFairValue |  |  /  |
| frontend/src/components/analysis/dcf-slider-lab.tsx:101 | &lt;anonymous>(e) | Frontend | setGrowthRate, parseFloat |  |  /  |
| frontend/src/components/analysis/dcf-slider-lab.tsx:134 | &lt;anonymous>(e) | Frontend | setWACC, parseFloat |  |  /  |
| frontend/src/components/analysis/macro-risk-matrix.tsx:28 | MacroRiskMatrix({ data }: MacroRiskMatrixProps) | Frontend |  |  | 39 /  |
| frontend/src/components/analysis/macro-risk-matrix.tsx:100 | &lt;anonymous>(value: any) | Frontend |  |  |  /  |
| frontend/src/components/auth/ProtectedRoute.tsx:10 | ProtectedRoute({ children }: { children: React.ReactNode }) | Frontend | useAuth, useRouter, useEffect |  | 21, 34, 37 /  |
| frontend/src/components/auth/ProtectedRoute.tsx:14 | &lt;useEffect callback>() | Frontend | router.push |  |  /  |
| frontend/src/components/charts/CandlestickChart.tsx:28 | onReady(): void | Frontend |  | frontend/src/components/charts/CandlestickChart.tsx:52:1356 |  /  |
| frontend/src/components/charts/CandlestickChart.tsx:38 | CandlestickChart({   data,   symbol = 'KMI-30',   height = 500,   onReady, }: CandlestickChartProps) | Frontend | useRef, useState, useEffect |  | 180 /  |
| frontend/src/components/charts/CandlestickChart.tsx:52 | &lt;useEffect callback>() | Frontend | createChart, chart.addCandlestickSeries, data.map, series.setData, chart.timeScale().fitContent, chart.timeScale, setIsReady, onReady, ResizeObserver, resizeObserverRef.current.observe, console.error, setError |  | 53, 140 /  |
| frontend/src/components/charts/CandlestickChart.tsx:103 | &lt;data.map callback>(candle) | Frontend |  |  |  /  |
| frontend/src/components/charts/CandlestickChart.tsx:125 | handleResize() | Frontend | chart.applyOptions |  |  /  |
| frontend/src/components/charts/CandlestickChart.tsx:140 | &lt;anonymous>() | Frontend | resizeObserverRef.current.disconnect, chartRef.current.remove, setIsReady |  |  /  |
| frontend/src/components/charts/CandlestickChart.tsx:159 | &lt;useEffect callback>() | Frontend | data.map, seriesRef.current.setData, chartRef.current?.timeScale().fitContent, chartRef.current?.timeScale, console.error |  | 160 /  |
| frontend/src/components/charts/CandlestickChart.tsx:163 | &lt;data.map callback>(candle) | Frontend |  |  |  /  |
| frontend/src/components/error/WidgetErrorBoundary.tsx:23 | WidgetErrorBoundary | Frontend |  |  |  /  |
| frontend/src/components/error/WidgetErrorBoundary.tsx:27 | constructor(props: WidgetErrorBoundaryProps) | Frontend | super |  |  /  |
| frontend/src/components/error/WidgetErrorBoundary.tsx:32 | getDerivedStateFromError(error: Error) | Frontend |  |  | 33 /  |
| frontend/src/components/error/WidgetErrorBoundary.tsx:36 | componentDidCatch(error: Error, errorInfo: React.ErrorInfo) | Frontend | console.error |  |  /  |
| frontend/src/components/error/WidgetErrorBoundary.tsx:40 | handleReset() | Frontend | this.setState |  |  /  |
| frontend/src/components/error/WidgetErrorBoundary.tsx:44 | render() | Frontend |  |  | 46, 83 /  |
| frontend/src/components/error/WidgetErrorBoundary.tsx:90 | withWidgetErrorBoundary(Component: React.ComponentType&lt;P>, title: string, fallbackHeight: string) | Frontend |  |  | 95 /  |
| frontend/src/components/error/WidgetErrorBoundary.tsx:95 | WithErrorBoundary(props: P) | Frontend |  |  | 96 /  |
| frontend/src/components/layout/sidebar.tsx:30 | Sidebar() | Frontend | useState, usePathname, navItems.map, helpItems.map, adminItems.map |  | 52 /  |
| frontend/src/components/layout/sidebar.tsx:56 | &lt;anonymous>() | Frontend | setIsOpen |  |  /  |
| frontend/src/components/layout/sidebar.tsx:98 | &lt;anonymous>() | Frontend | setIsCollapsed |  |  /  |
| frontend/src/components/layout/sidebar.tsx:108 | &lt;navItems.map callback>(item) | Frontend |  |  | 112 /  |
| frontend/src/components/layout/sidebar.tsx:156 | &lt;helpItems.map callback>(item) | Frontend |  |  | 160 /  |
| frontend/src/components/layout/sidebar.tsx:204 | &lt;adminItems.map callback>(item) | Frontend |  |  | 207 /  |
| frontend/src/components/layout/sidebar.tsx:250 | &lt;anonymous>() | Frontend | setIsOpen |  |  /  |
| frontend/src/components/market/stock-data-table.tsx:17 | onSelectStock(symbol: string): void | Frontend |  |  |  /  |
| frontend/src/components/market/stock-data-table.tsx:26 | StockDataTable({ onSelectStock }: StockDataTableProps) | Frontend | useKMI30, useState, useSearchInputHandler, useCallback, useStockListOperations, filteredAndSorted.map |  | 65 /  |
| frontend/src/components/market/stock-data-table.tsx:37 | &lt;useCallback callback>(field: keyof KMI30Company) | Frontend | setSortDirection, setSortBy |  |  /  |
| frontend/src/components/market/stock-data-table.tsx:78 | &lt;anonymous>(e) | Frontend | handleSearchChange |  |  /  |
| frontend/src/components/market/stock-data-table.tsx:103 | &lt;anonymous>() | Frontend | handleSort |  |  /  |
| frontend/src/components/market/stock-data-table.tsx:109 | &lt;anonymous>() | Frontend | handleSort |  |  /  |
| frontend/src/components/market/stock-data-table.tsx:115 | &lt;anonymous>() | Frontend | handleSort |  |  /  |
| frontend/src/components/market/stock-data-table.tsx:125 | &lt;filteredAndSorted.map callback>(company, idx) | Frontend |  |  |  /  |
| frontend/src/components/market/stock-data-table.tsx:130 | &lt;anonymous>() | Frontend | onSelectStock |  |  /  |
| frontend/src/components/market/stock-data-table.tsx:144 | onClick(): void | Frontend |  |  |  /  |
| frontend/src/components/market/stock-data-table.tsx:147 | StockRow({ company, index, onClick }: StockRowProps) | Frontend | usePriceChangeColor, formatCurrency, formatPercentChange |  | 152 /  |
| frontend/src/components/market/stock-data-table.tsx:223 | &lt;memo callback>(prevProps, nextProps) | Frontend |  |  | 224 /  |
| frontend/src/components/market/top-ticker.tsx:16 | TopTicker({ onSelectStock }: { onSelectStock?: (symbol: string) => void }) | Frontend | useKMI30, useState, useEffect, useMemo, tickerItems.map |  | 33 /  |
| frontend/src/components/market/top-ticker.tsx:16 | onSelectStock(symbol: string): void | Frontend |  |  |  /  |
| frontend/src/components/market/top-ticker.tsx:21 | &lt;useEffect callback>() | Frontend | setLastUpdated, Date |  |  /  |
| frontend/src/components/market/top-ticker.tsx:28 | &lt;useMemo callback>() | Frontend |  |  | 29, 30 /  |
| frontend/src/components/market/top-ticker.tsx:57 | &lt;tickerItems.map callback>(company, idx) | Frontend |  |  |  /  |
| frontend/src/components/market/top-ticker.tsx:78 | onSelectStock(symbol: string): void | Frontend |  |  |  /  |
| frontend/src/components/market/top-ticker.tsx:81 | TickerItem({ company, onSelectStock }: TickerItemProps) | Frontend | formatCurrency, formatPercentChange |  | 86 /  |
| frontend/src/components/market/top-ticker.tsx:95 | &lt;anonymous>() | Frontend | onSelectStock |  |  /  |
| frontend/src/components/memo/intelligence-memo.tsx:18 | IntelligenceMemo({ symbol }: IntelligenceMemoProps) | Frontend | useMemo, useState, Set, getMemoRecommendation, formatTime, sections.map |  | 23, 31, 54 /  |
| frontend/src/components/memo/intelligence-memo.tsx:93 | &lt;sections.map callback>(section, idx) | Frontend | visibleSections.has |  |  /  |
| frontend/src/components/memo/intelligence-memo.tsx:99 | &lt;anonymous>() | Frontend | setVisibleSections |  |  /  |
| frontend/src/components/memo/intelligence-memo.tsx:100 | &lt;setVisibleSections callback>(prev) | Frontend | Set |  |  /  |
| frontend/src/components/memo/intelligence-memo.tsx:125 | onVisible(): void | Frontend |  | frontend/src/components/memo/intelligence-memo.tsx:131:4554 |  /  |
| frontend/src/components/memo/intelligence-memo.tsx:128 | MemoSection({ section, index, isVisible, onVisible }: MemeSectionProps) | Frontend | useEffect, section.id.toString().padStart, section.id.toString |  | 145 /  |
| frontend/src/components/memo/intelligence-memo.tsx:129 | &lt;useEffect callback>() | Frontend | IntersectionObserver, document.getElementById, observer.observe |  | 142 /  |
| frontend/src/components/memo/intelligence-memo.tsx:131 | &lt;anonymous>([entry]) | Frontend | onVisible |  |  /  |
| frontend/src/components/memo/intelligence-memo.tsx:142 | &lt;anonymous>() | Frontend | observer.disconnect |  |  /  |
| frontend/src/components/memo/intelligence-memo.tsx:167 | getMemoRecommendation(recommendation: any): string | Frontend | (recommendation.confidence * 100).toFixed, formatCurrency | frontend/src/components/memo/intelligence-memo.tsx:18:538 | 168, 182 /  |
| frontend/src/components/news/market-news-widget.tsx:10 | formatTimeAgo(date: Date &#124; string): string | Frontend | Date, now.getTime, past.getTime, Math.floor, past.toLocaleDateString |  | 18, 19, 20, 21, 22 /  |
| frontend/src/components/news/market-news-widget.tsx:32 | MarketNewsWidget() | Frontend | useMarketNews, news.map |  | 58, 66 /  |
| frontend/src/components/news/market-news-widget.tsx:35 | getSentimentIcon(sentiment: string) | Frontend |  |  | 38, 40, 42 /  |
| frontend/src/components/news/market-news-widget.tsx:46 | getSentimentColor(sentiment: string) | Frontend |  |  | 49, 51, 53 /  |
| frontend/src/components/news/market-news-widget.tsx:88 | &lt;news.map callback>(article: any, idx: number) | Frontend | getSentimentColor, getSentimentIcon, formatTimeAgo |  |  /  |
| frontend/src/components/ui/DataFreshnessIndicator.tsx:16 | DataFreshnessIndicator({   lastUpdated,   updateInterval = 1000, }: DataFreshnessIndicatorProps) | Frontend | useState, useEffect |  | 55 /  |
| frontend/src/components/ui/DataFreshnessIndicator.tsx:23 | &lt;useEffect callback>() | Frontend | updateTimeago, setInterval |  | 24, 52 /  |
| frontend/src/components/ui/DataFreshnessIndicator.tsx:26 | updateTimeago() | Frontend | Date, now.getTime, lastUpdated.getTime, setTimeago, setIsStale, Math.floor | frontend/src/components/ui/DataFreshnessIndicator.tsx:23:607 |  /  |
| frontend/src/components/ui/DataFreshnessIndicator.tsx:52 | &lt;anonymous>() | Frontend | clearInterval |  |  /  |
| frontend/src/components/ui/faq-accordion.tsx:29 | FAQAccordion({   items = DEFAULT_FAQ_ITEMS,   title = 'People Also Ask',   defaultOpen, }: FAQAccordionProps) | Frontend | useState, items.map |  | 40 /  |
| frontend/src/components/ui/faq-accordion.tsx:36 | toggleItem(id: string) | Frontend | setOpenId | frontend/src/components/ui/faq-accordion.tsx:57:1505 |  /  |
| frontend/src/components/ui/faq-accordion.tsx:47 | &lt;items.map callback>(item, index) | Frontend |  |  |  /  |
| frontend/src/components/ui/faq-accordion.tsx:57 | &lt;anonymous>() | Frontend | toggleItem |  |  /  |
| frontend/src/components/ui/neomorphic-scorecard.tsx:17 | NeomorphicScorecard({   label,   value,   description,   symbol, }: NeomorphicScorecardProps) | Frontend | useState, useEffect, getColor, displayValue.toFixed |  | 42 /  |
| frontend/src/components/ui/neomorphic-scorecard.tsx:26 | &lt;useEffect callback>() | Frontend | setTimeout |  | 28 /  |
| frontend/src/components/ui/neomorphic-scorecard.tsx:27 | &lt;setTimeout callback>() | Frontend | setDisplayValue |  |  /  |
| frontend/src/components/ui/neomorphic-scorecard.tsx:28 | &lt;anonymous>() | Frontend | clearTimeout |  |  /  |
| frontend/src/components/ui/neomorphic-scorecard.tsx:32 | getColor(val: number) | Frontend |  | frontend/src/components/ui/neomorphic-scorecard.tsx:17:352 | 33, 34, 35 /  |
| frontend/src/components/ui/shariah-badge.tsx:18 | ShariaHardGateBadge({   debtRatio,   rating,   showAlert = false, }: ShariaHardGateBadgeProps) | Frontend | getShariaStatus, [1, 2, 3, 4, 5].map, (debtRatio * 100).toFixed |  | 30 /  |
| frontend/src/components/ui/shariah-badge.tsx:67 | &lt;[1, 2, 3, 4, 5].map callback>(star) | Frontend |  |  |  /  |
| frontend/src/context/AuthContext.tsx:26 | login(email: string, password: string): Promise&lt;void> | Frontend |  |  |  /  |
| frontend/src/context/AuthContext.tsx:27 | register(email: string, password: string, name: string): Promise&lt;void> | Frontend |  |  |  /  |
| frontend/src/context/AuthContext.tsx:28 | logout(): void | Frontend |  |  |  /  |
| frontend/src/context/AuthContext.tsx:30 | hasRole(role: UserRole): boolean | Frontend |  |  |  /  |
| frontend/src/context/AuthContext.tsx:35 | AuthProvider({ children }: { children: React.ReactNode }) | Frontend | useRouter, useState, useEffect |  | 160 /  |
| frontend/src/context/AuthContext.tsx:42 | &lt;useEffect callback>() | Frontend | localStorage.getItem, setToken, setUser, JSON.parse, console.error, localStorage.removeItem, setIsLoading |  |  /  |
| frontend/src/context/AuthContext.tsx:60 | login(email: string, password: string) | Frontend | setIsLoading, fetch, JSON.stringify, response.json, Error, localStorage.setItem, setToken, setUser, router.push, console.error |  |  / 72, 88 |
| frontend/src/context/AuthContext.tsx:94 | register(email: string, password: string, name: string) | Frontend | setIsLoading, fetch, JSON.stringify, response.json, Error, localStorage.setItem, setToken, setUser, router.push, console.error |  |  / 106, 122 |
| frontend/src/context/AuthContext.tsx:128 | logout() | Frontend | localStorage.removeItem, setToken, setUser, router.push |  |  /  |
| frontend/src/context/AuthContext.tsx:142 | hasRole(role: UserRole): boolean | Frontend |  |  | 143, 144, 145 /  |
| frontend/src/context/AuthContext.tsx:166 | useAuth(): AuthContextType | Frontend | useContext, Error | frontend/src/app/(auth)/login/page.tsx:25:695, frontend/src/app/(auth)/register/page.tsx:32:977, frontend/src/app/page.tsx:20:860, frontend/src/components/auth/ProtectedRoute.tsx:10:229 | 171 / 169 |
| frontend/src/hooks/useApi.ts:21 | useKMI30() | Frontend | useQuery | frontend/src/app/(dashboard)/ai-committee/page.tsx:12:336, frontend/src/components/market/stock-data-table.tsx:26:796, frontend/src/components/market/top-ticker.tsx:16:623 | 22 /  |
| frontend/src/hooks/useApi.ts:24 | queryFn() | Frontend | stocksAPI.getKMI30 |  | 26 /  |
| frontend/src/hooks/useApi.ts:32 | useStockDetails(symbol: string &#124; null &#124; undefined) | Frontend | useQuery | frontend/src/app/(dashboard)/page.tsx:19:837, frontend/src/app/page.tsx:20:860 | 33 /  |
| frontend/src/hooks/useApi.ts:35 | queryFn() | Frontend | Error, stocksAPI.getStockDetails |  | 38 / 36 |
| frontend/src/hooks/useApi.ts:45 | useMemo(symbol: string &#124; null &#124; undefined) | Frontend | useQuery | frontend/src/app/(dashboard)/markets/page.tsx:17:564, frontend/src/components/analysis/dcf-slider-lab.tsx:18:427, frontend/src/components/market/top-ticker.tsx:16:623, frontend/src/components/memo/intelligence-memo.tsx:18:538, frontend/src/hooks/useListOptimization.ts:26:529, frontend/src/hooks/useListOptimization.ts:59:1408, frontend/src/hooks/useListOptimization.ts:98:2420, frontend/src/hooks/useListOptimization.ts:110:2754 | 46 /  |
| frontend/src/hooks/useApi.ts:48 | queryFn() | Frontend | Error, stocksAPI.getMemo |  | 51 / 49 |
| frontend/src/hooks/useApi.ts:58 | useAllCompanies(skip: number, take: number, search: string) | Frontend | useQuery | frontend/src/app/(dashboard)/markets/page.tsx:17:564 | 59 /  |
| frontend/src/hooks/useApi.ts:61 | queryFn() | Frontend | stocksAPI.getAllCompanies |  | 63 /  |
| frontend/src/hooks/useApi.ts:69 | useMarketNews() | Frontend | useQuery | frontend/src/app/(dashboard)/news/page.tsx:23:804, frontend/src/components/news/market-news-widget.tsx:32:1011 | 70 /  |
| frontend/src/hooks/useApi.ts:72 | queryFn() | Frontend | stocksAPI.getMarketNews, console.warn, getMockNews |  | 75, 79 /  |
| frontend/src/hooks/useApi.ts:84 | retryDelay(attemptIndex) | Frontend | Math.min |  |  /  |
| frontend/src/hooks/useApi.ts:88 | useMacroIndicators() | Frontend | useQuery | frontend/src/app/(dashboard)/news/page.tsx:136:5006 | 89 /  |
| frontend/src/hooks/useApi.ts:91 | queryFn() | Frontend | stocksAPI.getMacroIndicators, console.warn |  | 94, 97 /  |
| frontend/src/hooks/useApi.ts:105 | getMockNews() | Frontend | Date, Date.now |  | 106 /  |
| frontend/src/hooks/useApi.ts:141 | useShariaStatus() | Frontend | useQuery | frontend/src/app/(dashboard)/shariah/page.tsx:12:333 | 142 /  |
| frontend/src/hooks/useApi.ts:144 | queryFn() | Frontend | stocksAPI.getShariaStatus |  | 146 /  |
| frontend/src/hooks/useApi.ts:152 | useNonCompliantStocks() | Frontend | useQuery | frontend/src/app/(dashboard)/shariah/page.tsx:12:333 | 153 /  |
| frontend/src/hooks/useApi.ts:155 | queryFn() | Frontend | stocksAPI.getNonCompliant |  | 157 /  |
| frontend/src/hooks/useApi.ts:167 | useSystemHealth() | Frontend | useQuery | frontend/src/app/(dashboard)/health/page.tsx:11:279, frontend/src/components/admin/pulse-widget.tsx:12:287 | 168 /  |
| frontend/src/hooks/useApi.ts:170 | queryFn() | Frontend | healthAPI.getHealth |  | 172 /  |
| frontend/src/hooks/useApi.ts:179 | useGeminiPing(enabled) | Frontend | useQuery | frontend/src/app/(dashboard)/health/page.tsx:11:279 | 180 /  |
| frontend/src/hooks/useApi.ts:182 | queryFn() | Frontend | healthAPI.pingGemini |  | 184 /  |
| frontend/src/hooks/useApi.ts:195 | useScraperLogs(enabled) | Frontend | useQuery | frontend/src/app/(dashboard)/admin/page.tsx:20:448 | 196 /  |
| frontend/src/hooks/useApi.ts:198 | queryFn() | Frontend | adminAPI.getScraperLogs |  | 200 /  |
| frontend/src/hooks/useApi.ts:207 | useLatencyLogs(enabled) | Frontend | useQuery | frontend/src/app/(dashboard)/admin/page.tsx:20:448 | 208 /  |
| frontend/src/hooks/useApi.ts:210 | queryFn() | Frontend | adminAPI.getLatencyLogs |  | 212 /  |
| frontend/src/hooks/useApi.ts:223 | useSyncLivePrices() | Frontend | useQueryClient, useMutation | frontend/src/app/(dashboard)/admin/page.tsx:20:448 | 226 /  |
| frontend/src/hooks/useApi.ts:227 | mutationFn() | Frontend | adminAPI.syncLivePrices |  | 229 /  |
| frontend/src/hooks/useApi.ts:231 | onSuccess() | Frontend | queryClient.invalidateQueries |  |  /  |
| frontend/src/hooks/useApi.ts:238 | useSyncHistorical() | Frontend | useQueryClient, useMutation | frontend/src/app/(dashboard)/admin/page.tsx:20:448 | 241 /  |
| frontend/src/hooks/useApi.ts:242 | mutationFn(symbols: string[]) | Frontend | adminAPI.syncHistorical |  | 244 /  |
| frontend/src/hooks/useApi.ts:246 | onSuccess() | Frontend | queryClient.invalidateQueries |  |  /  |
| frontend/src/hooks/useApi.ts:252 | useSyncPSXHeader() | Frontend | useQueryClient, useMutation | frontend/src/app/(dashboard)/admin/page.tsx:20:448 | 255 /  |
| frontend/src/hooks/useApi.ts:256 | mutationFn() | Frontend | adminAPI.syncPSXHeader |  | 258 /  |
| frontend/src/hooks/useApi.ts:260 | onSuccess() | Frontend | queryClient.invalidateQueries |  |  /  |
| frontend/src/hooks/useApi.ts:266 | useAuditShariah() | Frontend | useQueryClient, useMutation | frontend/src/app/(dashboard)/admin/page.tsx:20:448 | 269 /  |
| frontend/src/hooks/useApi.ts:270 | mutationFn() | Frontend | adminAPI.auditShariah |  | 272 /  |
| frontend/src/hooks/useApi.ts:274 | onSuccess() | Frontend | queryClient.invalidateQueries |  |  /  |
| frontend/src/hooks/useListOptimization.ts:19 | StockItem(key: string): any | Frontend |  |  |  /  |
| frontend/src/hooks/useListOptimization.ts:26 | useStockListSorting(data: StockItem[] &#124; undefined, sortBy: keyof StockItem &#124; null, direction: SortDirection) | Frontend | useMemo | frontend/src/hooks/useListOptimization.ts:79:1935 | 31 /  |
| frontend/src/hooks/useListOptimization.ts:31 | &lt;useMemo callback>() | Frontend | [...data].sort |  | 32, 51 /  |
| frontend/src/hooks/useListOptimization.ts:34 | &lt;[...data].sort callback>(a, b) | Frontend | aVal.localeCompare, bVal.localeCompare |  | 39, 43, 48 /  |
| frontend/src/hooks/useListOptimization.ts:59 | useStockListFiltering(data: StockItem[] &#124; undefined, searchTerm: string) | Frontend | useMemo | frontend/src/hooks/useListOptimization.ts:79:1935 | 63 /  |
| frontend/src/hooks/useListOptimization.ts:63 | &lt;useMemo callback>() | Frontend | searchTerm.trim, searchTerm.toLowerCase, data.filter |  | 64, 68 /  |
| frontend/src/hooks/useListOptimization.ts:68 | &lt;data.filter callback>(item) | Frontend | item.symbol.toLowerCase().includes, item.symbol.toLowerCase, item.name.toLowerCase().includes, item.name.toLowerCase |  |  /  |
| frontend/src/hooks/useListOptimization.ts:79 | useStockListOperations(data: StockItem[] &#124; undefined, searchTerm: string, sortBy: keyof StockItem &#124; null, direction: SortDirection) | Frontend | useStockListFiltering, useStockListSorting | frontend/src/components/market/stock-data-table.tsx:26:796 | 91 /  |
| frontend/src/hooks/useListOptimization.ts:98 | usePriceChangeColor(change: number) | Frontend | useMemo | frontend/src/components/market/stock-data-table.tsx:147:5203 | 99 /  |
| frontend/src/hooks/useListOptimization.ts:99 | &lt;useMemo callback>() | Frontend |  |  | 100, 101, 102 /  |
| frontend/src/hooks/useListOptimization.ts:110 | useTrendDirection(changePercent: number) | Frontend | useMemo |  | 111 /  |
| frontend/src/hooks/useListOptimization.ts:111 | &lt;useMemo callback>() | Frontend |  |  | 112, 113, 114, 115, 116 /  |
| frontend/src/hooks/useListOptimization.ts:124 | useSearchInputHandler(setSearchTerm: (term: string) => void) | Frontend | useCallback | frontend/src/components/market/stock-data-table.tsx:26:796 | 127 /  |
| frontend/src/hooks/useListOptimization.ts:125 | setSearchTerm(term: string): void | Frontend |  | frontend/src/app/(dashboard)/markets/page.tsx:65:2295, frontend/src/hooks/useListOptimization.ts:127:3301 |  /  |
| frontend/src/hooks/useListOptimization.ts:127 | &lt;useCallback callback>(value: string) | Frontend | setSearchTerm |  |  /  |
| frontend/src/hooks/useListOptimization.ts:136 | useSortToggle(currentDirection: SortDirection, currentField: keyof StockItem &#124; null, targetField: keyof StockItem) | Frontend | useCallback |  | 141 /  |
| frontend/src/hooks/useListOptimization.ts:141 | &lt;useCallback callback>() | Frontend |  |  | 144, 145, 146, 149 /  |
| frontend/src/lib/api.ts:21 | &lt;api.interceptors.request.use callback>(config: InternalAxiosRequestConfig) | Frontend | localStorage.getItem |  | 28 /  |
| frontend/src/lib/api.ts:30 | &lt;api.interceptors.request.use callback>(error: AxiosError) | Frontend | Promise.reject |  | 31 /  |
| frontend/src/lib/api.ts:39 | &lt;api.interceptors.response.use callback>(response) | Frontend |  |  |  /  |
| frontend/src/lib/api.ts:40 | &lt;api.interceptors.response.use callback>(error: AxiosError) | Frontend | localStorage.removeItem, Promise.reject |  | 50 /  |
| frontend/src/lib/api.ts:73 | getKMI30() | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:74 | getStockDetails(symbol: string) | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:75 | getMemo(symbol: string) | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:76 | getAllCompanies(skip: number, take: number, search: string) | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:78 | getMarketNews() | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:79 | getMacroIndicators() | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:80 | getShariaStatus() | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:81 | getNonCompliant() | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:86 | syncLivePrices() | Frontend | api.post |  |  /  |
| frontend/src/lib/api.ts:87 | syncHistorical(symbols: string[]) | Frontend | api.post | frontend/src/hooks/useApi.ts:242:7075 |  /  |
| frontend/src/lib/api.ts:88 | syncPSXHeader() | Frontend | api.post |  |  /  |
| frontend/src/lib/api.ts:89 | auditShariah() | Frontend | api.post |  |  /  |
| frontend/src/lib/api.ts:90 | getScraperLogs() | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:91 | getLatencyLogs() | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:96 | getHealth() | Frontend | api.get |  |  /  |
| frontend/src/lib/api.ts:97 | pingGemini() | Frontend | api.get |  |  /  |
| frontend/src/lib/query-provider.tsx:22 | retry(failureCount, error: any) | Frontend |  |  | 24, 26 /  |
| frontend/src/lib/query-provider.tsx:29 | retryDelay(attemptIndex) | Frontend | Math.min, Math.pow |  | 30 /  |
| frontend/src/lib/query-provider.tsx:35 | retry(failureCount) | Frontend |  |  |  /  |
| frontend/src/lib/query-provider.tsx:45 | QueryProvider({ children }: QueryProviderProps) | Frontend |  |  | 46 /  |
| frontend/src/lib/utils.ts:4 | formatCurrency(value: number &#124; null &#124; undefined): string | Frontend | new Intl.NumberFormat('en-PK', {     style: 'currency',     currency: 'PKR',     minimumFractionDigits: 2,     maximumFractionDigits: 2,   }).format, Intl.NumberFormat | frontend/src/app/(dashboard)/markets/page.tsx:124:4976, frontend/src/components/analysis/dcf-slider-lab.tsx:18:427, frontend/src/components/market/stock-data-table.tsx:147:5203, frontend/src/components/market/top-ticker.tsx:81:2824, frontend/src/components/memo/intelligence-memo.tsx:167:5660 | 5, 6 /  |
| frontend/src/lib/utils.ts:17 | formatPercent(value: number &#124; null &#124; undefined, decimals): string | Frontend | (value * 100).toFixed |  | 18, 19 /  |
| frontend/src/lib/utils.ts:25 | formatPercentChange(value: number &#124; null &#124; undefined, decimals): string | Frontend | (value * 100).toFixed | frontend/src/app/(dashboard)/markets/page.tsx:124:4976, frontend/src/components/market/stock-data-table.tsx:147:5203, frontend/src/components/market/top-ticker.tsx:81:2824 | 26, 28 /  |
| frontend/src/lib/utils.ts:34 | formatCompactNumber(value: number &#124; null &#124; undefined): string | Frontend | Math.abs, (value / 1_000_000_000).toFixed, (value / 1_000_000).toFixed, (value / 1_000).toFixed, value.toFixed |  | 35, 40, 44, 48, 51 /  |
| frontend/src/lib/utils.ts:57 | getValueColor(value: number &#124; null &#124; undefined): string | Frontend |  |  | 58, 59, 60, 61 /  |
| frontend/src/lib/utils.ts:67 | getValueBgColor(value: number &#124; null &#124; undefined): string | Frontend |  |  | 68, 69, 70, 71 /  |
| frontend/src/lib/utils.ts:77 | formatTime(date: Date &#124; string, format: 'date' &#124; 'time' &#124; 'datetime'): string | Frontend | Date, d.toLocaleDateString, d.toLocaleTimeString, d.toLocaleString | frontend/src/components/admin/pulse-widget.tsx:12:287, frontend/src/components/memo/intelligence-memo.tsx:18:538 | 81, 85, 88 /  |
| frontend/src/lib/utils.ts:94 | clamp(value: number, min: number, max: number): number | Frontend | Math.min, Math.max |  | 95 /  |
| frontend/src/lib/utils.ts:101 | mapRange(value: number, min: number, max: number, outMin: number, outMax: number): number | Frontend |  |  | 102 /  |
| frontend/src/lib/utils.ts:108 | getShariaStatus(debtRatio: number &#124; null &#124; undefined, threshold): { isCompliant: boolean; message: string; color: string } | Frontend |  |  | 113, 118 /  |
| frontend/src/lib/utils.ts:128 | getRatingColor(rating: number &#124; null &#124; undefined): string | Frontend |  |  | 129, 130, 131, 132, 133 /  |
| frontend/tailwind.config.ts:117 | &lt;anonymous>({ addUtilities }: any) | Frontend | addUtilities |  |  /  |
