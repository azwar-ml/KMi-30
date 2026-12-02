const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { randomBytes } = require('node:crypto');

const target = new URL(process.env.DATABASE_URL);
if (target.hostname !== '127.0.0.1' || target.pathname !== '/ns_afia_phase02_test' || process.env.AUTH_MAIL_MODE !== 'outbox') {
  throw new Error('Use a dedicated loopback phase 02 test database and the development outbox.');
}
const api = path.resolve('apps/api');
const { PrismaClient } = require(require.resolve('@prisma/client', { paths: [api] }));
const bcrypt = require(require.resolve('bcrypt', { paths: [api] }));
const db = new PrismaClient();
const port = Number(process.env.API_PORT);
const origin = process.env.WEB_URL;
const email = 'phase02-user@example.invalid';
const admin = 'phase02-admin@example.invalid';
const password = 'Fixture1-' + randomBytes(15).toString('hex');
const newPassword = 'Fixture2-' + randomBytes(15).toString('hex');

async function call(method, route, status, data, cookie, requestOrigin = origin) {
  const response = await fetch('http://127.0.0.1:' + port + route, {
    method, signal: AbortSignal.timeout(8000),
    headers: { Origin: requestOrigin, ...(data ? { 'Content-Type': 'application/json' } : {}), ...(cookie ? { Cookie: cookie } : {}) },
    body: data ? JSON.stringify(data) : undefined,
  });
  assert.equal(response.status, status, method + ' ' + route);
  const cookieHeader = response.headers.get('set-cookie');
  return { cookie: cookieHeader?.split(';')[0], cookieHeader, data: await response.json().catch(() => null) };
}

async function newestCode(recipient, contains) {
  const dir = process.env.AUTH_MAIL_OUTBOX;
  const messages = await Promise.all((await fs.readdir(dir)).map(async file => {
    const filename = path.join(dir, file);
    return { content: JSON.parse(await fs.readFile(filename, 'utf8')), time: (await fs.stat(filename)).mtimeMs };
  }));
  const message = messages.filter(({ content }) => content.to === recipient && content.text.includes(contains))
    .sort((a, b) => b.time - a.time)[0];
  assert.ok(message, 'Expected a delivered outbox message');
  return message.content.text.match(/\b\d{6}\b/)[0];
}

(async () => {
  await call('GET', '/health', 200);
  await db.user.create({ data: { email: admin, name: 'Disposable Admin', role: 'ADMIN', password: await bcrypt.hash(password, 10) } });
  const signup = await call('POST', '/auth/register', 201, { email, name: 'Fixture User', password, terms: true });
  assert.equal(signup.cookie, undefined);
  await call('POST', '/auth/login', 401, { email, password });
  const code = await newestCode(email, 'verify your email');
  const pending = await db.user.findUniqueOrThrow({ where: { email }, include: { authProfile: true } });
  assert.equal(pending.authProfile.emailVerifiedAt, null);
  const challenge = await db.verificationChallenge.findUniqueOrThrow({ where: { userId_purpose: { userId: pending.id, purpose: 'VERIFY' } } });
  assert.ok(challenge.digest.length === 64 && challenge.digest !== code);
  await call('POST', '/auth/challenge/request', 202, { email, purpose: 'VERIFY' });
  const same = await db.verificationChallenge.findUniqueOrThrow({ where: { userId_purpose: { userId: pending.id, purpose: 'VERIFY' } } });
  assert.equal(same.digest, challenge.digest);
  const verified = await call('POST', '/auth/challenge/verify', 200, { email, code, purpose: 'VERIFY' });
  assert.match(verified.cookieHeader, /HttpOnly/i);
  assert.match(verified.cookieHeader, /SameSite=Lax/i);
  assert.equal(verified.data.user.onboardingRequired, true);
  await call('POST', '/auth/challenge/verify', 400, { email, code, purpose: 'VERIFY' });
  await call('PATCH', '/auth/preferences', 403, { step: 1 }, verified.cookie, 'http://localhost:9999');
  await call('PATCH', '/auth/preferences', 200, { step: 2, currency: 'PKR' }, verified.cookie);
  const saved = await call('GET', '/auth/session', 200, undefined, verified.cookie);
  assert.equal(saved.data.profile.preferences.step, 2);
  await call('PATCH', '/auth/preferences', 200, { complete: true }, verified.cookie);
  const completed = await call('GET', '/auth/session', 200, undefined, verified.cookie);
  assert.equal(completed.data.user.onboardingRequired, false);

  await call('POST', '/auth/challenge/request', 202, { email, purpose: 'SIGN_IN' });
  const signInCode = await newestCode(email, 'sign in.');
  await db.verificationChallenge.update({ where: { userId_purpose: { userId: pending.id, purpose: 'SIGN_IN' } }, data: { expiresAt: new Date(0) } });
  await call('POST', '/auth/challenge/verify', 400, { email, purpose: 'SIGN_IN', code: signInCode });
  await db.verificationChallenge.update({ where: { userId_purpose: { userId: pending.id, purpose: 'SIGN_IN' } }, data: { sentAt: new Date(0) } });
  await call('POST', '/auth/challenge/request', 202, { email, purpose: 'SIGN_IN' });
  const fresh = await newestCode(email, 'sign in.');
  assert.notEqual(fresh, signInCode);
  const signed = await call('POST', '/auth/challenge/verify', 200, { email, purpose: 'SIGN_IN', code: fresh });
  await call('GET', '/auth/session', 200, undefined, signed.cookie);

  await call('POST', '/auth/challenge/request', 202, { email, purpose: 'RESET' });
  const reset = await newestCode(email, 'reset your password');
  await call('POST', '/auth/challenge/verify', 400, { email, purpose: 'SIGN_IN', code: reset });
  await call('POST', '/auth/challenge/verify', 200, { email, purpose: 'RESET', code: reset, password: newPassword });
  await call('GET', '/auth/session', 401, undefined, signed.cookie);
  await call('POST', '/auth/login', 401, { email, password });
  const loggedIn = await call('POST', '/auth/login', 200, { email, password: newPassword });
  await call('GET', '/admin/inquiries', 403, undefined, loggedIn.cookie);
  await call('POST', '/public/inquiries', 400, { name:'Fixture Research', email, type:'Enterprise', message:'Exploring the research workspace.', consent:false });
  await call('POST', '/public/inquiries', 201, { name:'Fixture Research', email, type:'Enterprise', message:'Exploring the research workspace.', consent:true });
  const loggedAdmin = await call('POST', '/auth/login', 200, { email:admin, password });
  assert.equal(loggedAdmin.data.user.role, 'ADMIN');
  const inquiries = await call('GET', '/admin/inquiries', 200, undefined, loggedAdmin.cookie);
  assert.equal(inquiries.data.length, 1);
  await call('POST', '/auth/logout-all', 204, undefined, loggedIn.cookie);
  await call('GET', '/auth/session', 401, undefined, loggedIn.cookie);
  await call('GET', '/auth/google/start', 503);
  console.log('Verified registration, real outbox delivery, cookie session, OTP expiry/replay/cooldown, onboarding persistence, passwordless login, reset and revocation, CSRF rejection, roles, and inquiry persistence.');
})().catch(error => { console.error(error.message); process.exitCode = 1; }).finally(() => db.$disconnect());
