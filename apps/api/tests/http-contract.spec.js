const { ValidationPipe } = require('@nestjs/common');
const { Test } = require('@nestjs/testing');
const { JwtService } = require('@nestjs/jwt');
const { ConfigModule } = require('@nestjs/config');
const { MailService } = require('../src/modules/auth/mail.service');
const { AuthModule } = require('../src/modules/auth/auth.module');
const { StocksModule } = require('../src/modules/market/stocks.module');
const { HealthModule } = require('../src/modules/health/health.module');
const { PrismaService } = require('../src/integrations/prisma/prisma.service');
const { StocksService } = require('../src/modules/market/stocks.service');
const { AppController } = require('../src/app.controller');
const { AppService } = require('../src/app.service');
const bcrypt = require('bcrypt');

const users = new Map();
const challenges = new Map();
const mail = { assertConfigured: jest.fn(), send: jest.fn().mockResolvedValue(undefined) };
const challengeKey = record => record.userId + ":" + record.purpose;
const prisma = {
  $queryRaw: jest.fn().mockResolvedValue([{ value: 1 }]),
  user: {
    findUnique: async ({ where }) => where.id ? [...users.values()].find(row=>row.id===where.id) : users.get(where.email),
    findUniqueOrThrow: async ({where}) => [...users.values()].find(row=>row.id===where.id),
    update: async ({where,data}) => {
      const row=[...users.values()].find(x=>x.id===where.id);
      if(data.password)row.password=data.password;
      if(data.authProfile)Object.assign(row.authProfile,data.authProfile.update);
      row.updatedAt=new Date(); return row;
    },
    create: async ({ data }) => {
      if (users.has(data.email)) throw new (require('@prisma/client').Prisma.PrismaClientKnownRequestError)('duplicate',{code:'P2002',clientVersion:'fixture'});
      const row = { ...data, authProfile:data.authProfile.create, id: 'fixture-' + (users.size + 1), role: 'USER', tier: 'FREE', updatedAt:new Date() };
      users.set(row.email, row);
      return row;
    },
  },
};
prisma.$transaction=async fn=>fn(prisma);
prisma.authProfile={findUnique:async ({where})=>[...users.values()].find(row=>row.id===where.userId)?.authProfile??null};
prisma.verificationChallenge={
 findUnique:async ({where})=>challenges.get(challengeKey(where.userId_purpose)),
 upsert:async({where,create,update})=>{
  const key=challengeKey(where.userId_purpose);
  challenges.set(key,challenges.has(key)?{...challenges.get(key),...update}:{...create,attempts:0,consumedAt:null});
 },
 updateMany:async ({where,data})=>{
  const row=challenges.get(challengeKey(where));
  if(!row||row.consumedAt||row.expiresAt<=where.expiresAt.gt||row.attempts>=5||row.digest!==where.digest)return {count:0};
  row.attempts++; if(data.consumedAt)row.consumedAt=data.consumedAt; return {count:1};
 },
 deleteMany:async ({where})=>{for(const [key,row] of challenges)if(row.userId===where.userId&&row.purpose!==where.purpose?.not)challenges.delete(key);},
};
const stocks = mockStocks();
function mockStocks() {
  const mock = Object.fromEntries([
    'getKMI30Companies', 'getStockDetails', 'getAllCompaniesWithPagination', 'getMemoForStock',
    'syncHistoricalData', 'syncPSXHeader', 'auditAllShariah', 'getMarketNews', 'getMacroIndicators',
    'getNonCompliantCompanies', 'getScraperLogs', 'getLatencyLogs',
  ].map(name => [name, jest.fn().mockResolvedValue([])]));
  mock.getShariaStatus = jest.fn().mockResolvedValue({ total: 1, insufficientEvidence: 1, complianceRate: 0 });
  mock.syncLivePrices = StocksService.prototype.syncLivePrices;
  return mock;
}
let app, base, jwt;
beforeAll(async () => {
  process.env.JWT_SECRET = 'isolated-ephemeral-test-signing-secret';
  delete process.env.GEMINI_API_KEY;
  const module = await Test.createTestingModule({
    imports: [ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }), AuthModule, StocksModule, HealthModule],
    controllers: [AppController],
    providers: [AppService],
  }).overrideProvider(PrismaService).useValue(prisma).overrideProvider(MailService).useValue(mail).overrideProvider(StocksService).useValue(stocks).compile();
  app = module.createNestApplication({ logger: false });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
  app.enableCors({ origin: ['http://localhost:3100'], credentials: true });
  await app.listen(0, '127.0.0.1');
  base = 'http://127.0.0.1:' + app.getHttpServer().address().port;
  jwt = app.get(JwtService);
});
afterAll(async () => { await app?.close(); });

async function request(path, method = 'GET', role, data) {
  const token = role && (role === 'expired' ? jwt.sign({ sub: 'fixture', role: 'ADMIN' }, { expiresIn: -1 }) :
    role === 'bad' ? 'invalid' : jwt.sign({ sub: 'fixture', role }));
  const response = await fetch(base + path, {
    method, headers: {
      Origin: 'http://localhost:3100',
      ...(token && { Authorization: 'Bearer ' + token }),
      ...(data && { 'Content-Type': 'application/json' }),
    },
    body: data ? JSON.stringify(data) : undefined,
  });
  const body = await response.text();
  return { status: response.status, body, headers: response.headers };
}

test('registration requires verification, issues a cookie, and preserves password login and JWT protection', async () => {
  process.env.AUTH_V2_ENABLED='true';
  process.env.AUTH_CHALLENGE_SECRET='fixture-only-32-character-challenge-key';
  try {
    const input = { email: 'researcher@example.invalid', password: 'Fixture-Password-123', name: 'Fixture', terms:true };
    expect((await request('/auth/register', 'POST', undefined, { ...input, role: 'ADMIN' })).status).toBe(400);
    const register = await request('/auth/register', 'POST', undefined, input);
    expect(register.status).toBe(201);
    expect(register.headers.get('access-control-allow-origin')).toBe('http://localhost:3100');
    expect(JSON.parse(register.body)).toEqual({verificationRequired:true});
    expect(register.headers.get('set-cookie')).toBeNull();
    expect(await bcrypt.compare(input.password, users.get(input.email).authProfile.pendingPassword)).toBe(true);
    expect((await request('/auth/login','POST',undefined,{email:input.email,password:input.password})).status).toBe(401);
    const code=mail.send.mock.calls[0][2].match(/\d{6}/)[0];
    const body={email:input.email,purpose:'VERIFY',code};
    const verify=await request('/auth/challenge/verify','POST',undefined,body);
    expect(verify.status).toBe(200);
    expect(JSON.parse(verify.body).user.role).toBe('USER');
    const cookie=verify.headers.get('set-cookie');
    expect(cookie).toMatch(/HttpOnly/);
    const token=cookie.match(/nsafia_session=([^;]+)/)[1];
    expect(jwt.verify(token).exp).toBeGreaterThan(Date.now()/1000);
    expect((await request('/auth/challenge/verify','POST',undefined,body)).status).toBe(400);
    expect((await request('/auth/register', 'POST', undefined, input)).status).toBe(409);
    expect((await request('/auth/login', 'POST', undefined, { email: input.email, password: input.password })).status).toBe(200);
    expect((await request('/auth/login', 'POST', undefined, { email: input.email, password: 'bad' })).status).toBe(401);
    expect((await request('/stocks/admin/logs/latency', 'GET', 'expired')).status).toBe(401);
    expect((await request('/stocks/admin/logs/latency', 'GET', 'bad')).status).toBe(401);
  } finally { delete process.env.AUTH_V2_ENABLED; delete process.env.AUTH_CHALLENGE_SECRET; }
});

test.each([
 ['/','GET',undefined,200], ['/health','GET',undefined,200],
 ['/health/gemini-ping','GET',undefined,401], ['/health/gemini-ping','GET','USER',200],
 ['/stocks/kmi-30','GET',undefined,200], ['/stocks/all/paginated','GET',undefined,200],
 ['/stocks/TEST','GET',undefined,200], ['/stocks/TEST/memo','GET',undefined,401],
 ['/stocks/TEST/memo','GET','USER',200],
 ['/stocks/sync/live','POST','ADMIN',503], ['/stocks/sync/live','POST','USER',403],
 ['/stocks/sync/historical','POST','ADMIN',201], ['/stocks/sync/psx-header','POST','ADMIN',201],
 ['/stocks/audit/shariah','POST','ADMIN',201],
 ['/stocks/market/news','GET',undefined,200], ['/stocks/market/macro','GET',undefined,200],
 ['/stocks/shariah/summary','GET','USER',200], ['/stocks/shariah/summary','GET',undefined,401],
 ['/stocks/shariah/non-compliant','GET','USER',200],
 ['/stocks/admin/logs/scraper','GET','ADMIN',403], ['/stocks/admin/logs/scraper','GET','SUPERADMIN',200],
 ['/stocks/admin/logs/latency','GET','USER',403], ['/stocks/admin/logs/latency','GET','ADMIN',200],
])('%s %s with %s returns %s', async (path, method, role, expected) => {
 expect((await request(path, method, role)).status).toBe(expected);
});

test('health reports database failure and never marks Gemini online based on a key', async () => {
 prisma.$queryRaw.mockRejectedValueOnce(new Error('offline'));
 process.env.GEMINI_API_KEY = 'non-network-test-marker';
 try {
  const { body } = await request('/health');
  expect(JSON.parse(body)).toMatchObject({ status: 'UNHEALTHY', database: 'DISCONNECTED', gemini: { status: 'NOT_CHECKED' } });
 } finally { delete process.env.GEMINI_API_KEY; }
});

test('CORS omits an allow-origin header for a different origin', async () => {
  const response = await fetch(base + '/health', { headers: { Origin: 'http://localhost:9999' } });
  expect(response.status).toBe(200);
  expect(response.headers.get('access-control-allow-origin')).toBeNull();
  await response.text();
});
