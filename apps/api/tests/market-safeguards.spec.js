const { of, throwError } = require('rxjs');
const { DataEngineService } = require('../src/modules/market/data-engine.service');
const { ShariaService } = require('../src/modules/market/shariah.service');

const quote = { symbol: 'TEST', date: '2024-01-31', open: 100, high: 108, low: 99, close: 105, volume: 0 };
function historical(payload, endpoint = 'https://prices.example.invalid') {
  const tx = {
    price: { createMany: jest.fn().mockResolvedValue({ count: 1 }) },
    scraperLog: { create: jest.fn() },
  };
  const db = {
    company: { findUnique: jest.fn().mockResolvedValue({ id: 'fixture' }) },
    $transaction: jest.fn(fn => fn(tx)),
  };
  const http = { get: jest.fn().mockReturnValue(of({ data: payload })) };
  return { service: new DataEngineService(http, { get: key => key === 'PSXDATA_API_URL' ? endpoint : 'true' }, db), db, tx, http };
}

describe('historical ingestion', () => {
  test.each([
    ['fixture marker', { synthetic: true }],
    ['fixture source', { source: 'mock feed' }],
    ['wrong symbol', { symbol: 'OTHER' }],
    ['bad range', { high: 104 }],
    ['nonfinite price', { open: Infinity }],
    ['unsafe volume', { volume: -1 }],
    ['invalid date', { date: '2024-02-30' }],
  ])('rejects %s before starting a transaction', async (_label, changes) => {
    const { service, db } = historical([quote, { ...quote, ...changes }]);
    await expect(service.syncHistoricalPrices('TEST')).rejects.toMatchObject({ status: 502 });
    expect(db.$transaction).not.toHaveBeenCalled();
  });

  test('rejects duplicate trading days before persistence', async () => {
    const { service, db } = historical([quote, quote]);
    await expect(service.syncHistoricalPrices('TEST')).rejects.toMatchObject({ status: 502 });
    expect(db.$transaction).not.toHaveBeenCalled();
  });

  test('appends validated quotes without overwriting and records batch provenance', async () => {
    const { service, tx } = historical([quote]);
    await expect(service.syncHistoricalPrices('TEST')).resolves.toEqual({ fetched: 1, inserted: 1 });
    expect(tx.price.createMany).toHaveBeenCalledWith({
      skipDuplicates: true, data: [{ companyId: 'fixture', date: new Date('2024-01-31'), open: 100,
        high: 108, low: 99, close: 105, volume: 0n }],
    });
    expect(JSON.parse(tx.scraperLog.create.mock.calls[0][0].data.details).origin).toBe('https://prices.example.invalid');
  });

  test('distinguishes provider failure from an empty successful response', async () => {
    const { service, http, db } = historical([]);
    http.get.mockReturnValueOnce(throwError(() => Error('provider error')));
    await expect(service.syncHistoricalPrices('TEST')).rejects.toMatchObject({ status: 502 });
    expect(db.$transaction).not.toHaveBeenCalled();
    await expect(service.syncHistoricalPrices('TEST')).resolves.toEqual({ fetched: 0, inserted: 0 });
  });
});

const fundamentals = { totalDebt: 33, totalAssets: 100, revenue: 100, nonHalalIncome: 5, illiquidAssets: 25 };
test.each([
  ['inclusive limits', {}, 'COMPLIANT', 5],
  ['zero valid numerator', { totalDebt: 0, nonHalalIncome: 0 }, 'COMPLIANT', 5],
  ['zero illiquid assets', { illiquidAssets: 0 }, 'NON_COMPLIANT', 4],
  ['zero denominator', { totalAssets: 0 }, 'INSUFFICIENT_EVIDENCE', 0],
  ['negative denominator', { revenue: -1 }, 'INSUFFICIENT_EVIDENCE', 0],
  ['null input', { totalDebt: null }, 'INSUFFICIENT_EVIDENCE', 0],
  ['missing input', { nonHalalIncome: undefined }, 'INSUFFICIENT_EVIDENCE', 0],
  ['invalid numerator', { illiquidAssets: NaN }, 'INSUFFICIENT_EVIDENCE', 0],
])('screens %s', async (_label, patch, outcome, complianceRating) => {
  const db = {
    company: { findUnique: async () => ({ symbol: 'TEST', fundamentals: { ...fundamentals, ...patch } }) },
    shariaCompliance: { upsert: async args => args.create },
  };
  const result = await new ShariaService(db).auditCompliance('fixture');
  expect(result).toMatchObject({ outcome, complianceRating, isCompliant: outcome === 'COMPLIANT' });
});

test('requires explicit provider approval even if a historical URL is present', async () => {
  const service = new DataEngineService({ get: jest.fn() }, { get: key => key === 'PSXDATA_API_URL' ? 'https://prices.example.invalid' : undefined }, {});
  await expect(service.syncHistoricalPrices('TEST')).rejects.toMatchObject({ status: 503 });
});

test('summary excludes legacy passed scores with missing evidence', async () => {
  const historicalPass = { isCompliant: true, debtAssetsRatio: 0, nonHalalIncomeRatio: 0,
    illiquidAssetsRatio: 0.25, failingCriteria: [], flaggedForReview: false };
  const db = { shariaCompliance: { findMany: jest.fn().mockResolvedValue([
    historicalPass, { ...historicalPass, illiquidAssetsRatio: null },
  ]) } };
  await expect(new ShariaService(db).getComplianceSummary()).resolves.toMatchObject({
    total: 2, compliant: 1, insufficientEvidence: 1, nonCompliant: 0, flagged: 1, complianceRate: 50,
  });
});

test('isolated dev profile blocks a configured historical provider before HTTP', async () => {
  const { service, http } = historical([quote]);
  const previous = process.env.NS_AFIA_IGNORE_ENV_FILES;
  process.env.NS_AFIA_IGNORE_ENV_FILES = 'true';
  try {
    await expect(service.syncHistoricalPrices('TEST')).rejects.toMatchObject({ status: 503 });
    expect(http.get).not.toHaveBeenCalled();
  } finally {
    if (previous === undefined) delete process.env.NS_AFIA_IGNORE_ENV_FILES;
    else process.env.NS_AFIA_IGNORE_ENV_FILES = previous;
  }
});
