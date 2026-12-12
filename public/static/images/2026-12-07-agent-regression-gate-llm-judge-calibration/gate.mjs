// 运行一个配置并把 Promptfoo 的退出码原样传出。
// 用法：node gate.mjs <配置名> [重复次数]
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const name = process.argv[2] ?? 'deterministic';
if (!['deterministic','threshold-semantics'].includes(name)) throw new Error('Unsupported experiment');
const repeat = process.argv[3] ?? '1';
const out = path.join(root, '.runs');
mkdirSync(out, { recursive: true });

const args = [
  'eval',
  '-c',
  path.join('promptfooconfig.' + name + '.json'),
  '--no-cache',
  '--no-write',
  '--no-share',
  '--no-progress-bar',
  '--no-table',
  '-j',
  '1',
  '--repeat',
  repeat,
  '-o',
  path.join(out, name + '.json'),
];

const env = {
  ...process.env,
  PROMPTFOO_CONFIG_DIR: path.join(out, 'config'),
  PROMPTFOO_DISABLE_TELEMETRY: '1',
  PROMPTFOO_DISABLE_UPDATE: 'true',
  PROMPTFOO_PASS_RATE_THRESHOLD: '100',
  PROMPTFOO_FAILED_TEST_EXIT_CODE: '100',
};

const r = spawnSync(path.join(root, 'node_modules', '.bin', 'promptfoo'), args, {
  cwd: root,
  env,
  stdio: 'inherit',
});
if (r.error) console.error(r.error.message);
process.exitCode = r.status ?? 1;
