#!/usr/bin/env bun
/**
 * bun scripts/test-examples.ts [path?]
 *
 * Прогоняет все runnable examples в domains/**\/examples/*.ts через
 * `bun run <file>`. Каждый example должен содержать inline-asserts
 * (см. domains/programming/algorithms/recursion/examples/factorial.ts).
 *
 * Другие языки (py, rs, ...) — Phase 1 (пока только .ts).
 */
import { readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { spawn } from 'node:child_process';

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const DOMAINS = join(ROOT, 'domains');

async function findTsExamples(dir: string, acc: string[] = []): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      await findTsExamples(full, acc);
    } else if (entry.name.endsWith('.ts') && full.includes('/examples/')) {
      acc.push(full);
    }
  }
  return acc;
}

function runBun(file: string): Promise<{ ok: boolean; output: string }> {
  return new Promise((resolve) => {
    const child = spawn('bun', ['run', file], { stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    child.stdout.on('data', (d) => (output += d.toString()));
    child.stderr.on('data', (d) => (output += d.toString()));
    child.on('close', (code) => resolve({ ok: code === 0, output: output.trim() }));
  });
}

async function main() {
  const targetArg = process.argv[2];
  let examples: string[];
  if (targetArg) {
    const target = join(ROOT, targetArg);
    const st = await stat(target).catch(() => null);
    if (!st) {
      console.error(`✗ path not found: ${targetArg}`);
      process.exit(1);
    }
    examples = st.isDirectory() ? await findTsExamples(target) : [target];
  } else {
    examples = await findTsExamples(DOMAINS);
  }

  let ok = 0;
  let fail = 0;
  for (const file of examples) {
    const result = await runBun(file);
    if (result.ok) {
      console.log(`  ✓ ${relative(ROOT, file)}`);
      ok++;
    } else {
      console.log(`  ✗ ${relative(ROOT, file)}`);
      console.log(`    ${result.output.split('\n').join('\n    ')}`);
      fail++;
    }
  }
  console.log('');
  console.log(`Result: ${ok} passed, ${fail} failed, ${examples.length} total`);
  process.exit(fail === 0 ? 0 : 1);
}

main().catch((e) => {
  console.error('✗', e);
  process.exit(1);
});
