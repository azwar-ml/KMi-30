const fs = require('node:fs');
const path = require('node:path');
const api = path.resolve(__dirname, '../apps/api');
const load = name => require(require.resolve(name, { paths: [api] }));
const { PrismaClient } = load('@prisma/client');
const bcrypt = load('bcrypt');

async function main() {
  let target;
  try {
    target = new URL(process.env.DATABASE_URL);
  } catch {
    throw new Error('Set DATABASE_URL to the authorized local development database.');
  }
  if (process.env.NODE_ENV !== 'development' ||
      !['postgresql:', 'postgres:'].includes(target.protocol) ||
      !['127.0.0.1', 'localhost', '[::1]'].includes(target.hostname) ||
      !/^\/(kmi[-_]30[-_]dev|ns[-_]afia[-_]dev)$/i.test(target.pathname) ||
      [...target.searchParams.entries()].some(([key, value]) => key !== 'schema' || value !== 'public')) {
    throw new Error('Administrator tooling requires NODE_ENV=development and a named loopback development database.');
  }
  const { action, email, password } = JSON.parse(fs.readFileSync(0, 'utf8'));
  if (!['create', 'reset'].includes(action) || typeof email !== 'string' ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Specify a valid action and the exact target email.');
  }
  if (typeof password !== 'string' || password.length < 12 || Buffer.byteLength(password) > 72 ||
      !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password) || !/[^a-z0-9]/i.test(password)) {
    throw new Error('Use at least 12 characters, including upper and lower case, a number and a symbol, within 72 UTF-8 bytes.');
  }
  const db = new PrismaClient({ datasourceUrl: target.toString(), log: [] });
  try {
    const current = await db.user.findUnique({ where: { email }, select: { id: true, role: true } });
    if (action === 'create' && current) throw new Error('Account already exists; creation never changes roles.');
    if (action === 'reset' && current?.role !== 'ADMIN') throw new Error('Reset requires an existing ADMIN account.');
    const hash = await bcrypt.hash(password, 10);
    if (action === 'create') {
      await db.user.create({ data: { email, role: 'ADMIN', name: 'Development administrator', password: hash } });
    } else {
      const result = await db.user.updateMany({ where: { id: current.id, role: 'ADMIN' }, data: { password: hash } });
      if (result.count !== 1) throw new Error('The ADMIN account changed before the reset.');
    }
    console.log(action === 'create' ? 'Local administrator created.' : 'Local administrator password reset.');
  } finally {
    await db.$disconnect();
  }
}

main().catch(error => {
  console.error(error.constructor === Error && !error.code && !error.errorCode ?
    error.message : 'Administrator operation failed. Check the local account and database configuration.');
  process.exitCode = 1;
});
