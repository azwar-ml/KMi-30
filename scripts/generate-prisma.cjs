const { spawnSync } = require('node:child_process');
const { copyFileSync, existsSync, mkdtempSync, rmdirSync, unlinkSync } = require('node:fs');
const { join, resolve } = require('node:path');

const root = resolve(__dirname, '..');
const api = join(root, 'apps', 'api');
const schema = join(root, 'database', 'prisma', 'schema.prisma');
const prisma = require.resolve('prisma/build/index.js', { paths: [api] });

// Prisma 5 resolves the client relative to the schema. Stage a copy under the
// API package so generation uses its installed client and leaves the source schema central.
const temporary = mkdtempSync(join(api, '.prisma-generate-'));
const input = join(temporary, 'schema.prisma');
try {
  copyFileSync(schema, input);
  const result = spawnSync(process.execPath, [prisma, 'generate', '--schema', input], {
    cwd: api,
    env: { ...process.env, PRISMA_GENERATE_SKIP_AUTOINSTALL: '1' },
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  if (existsSync(input)) unlinkSync(input);
  rmdirSync(temporary);
}
