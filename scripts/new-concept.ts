#!/usr/bin/env bun
/**
 * bun scripts/new-concept.ts <domain-path>/<concept-slug>
 *
 * Копирует template-domain/ в domains/<path>/ и подставляет slug/domain
 * в frontmatter. Пример:
 *   bun scripts/new-concept.ts programming/algorithms/quicksort
 */
import { mkdir, cp, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, basename, join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const TEMPLATE = join(ROOT, 'template-domain');

async function main() {
  const arg = process.argv[2];
  if (!arg) {
    console.error('Usage: bun scripts/new-concept.ts <domain-path>/<concept-slug>');
    console.error('Example: bun scripts/new-concept.ts programming/algorithms/quicksort');
    process.exit(1);
  }

  const target = join(ROOT, 'domains', arg);
  if (existsSync(target)) {
    console.error(`✗ уже существует: ${target}`);
    process.exit(1);
  }

  const slug = basename(arg);
  const domain = dirname(arg);

  // Копируем template
  await mkdir(dirname(target), { recursive: true });
  await cp(TEMPLATE, target, { recursive: true });

  // Патчим README frontmatter
  const readmePath = join(target, 'README.md');
  const raw = await readFile(readmePath, 'utf8');
  const patched = raw
    .replace(/^concept: .*$/m, `concept: ${slug}`)
    .replace(/^domain: .*$/m, `domain: ${domain}`)
    .replace(/^lastReviewed: .*$/m, `lastReviewed: ${new Date().toISOString().slice(0, 10)}`);
  await writeFile(readmePath, patched);

  console.log(`✓ создан ${target}/`);
  console.log(`  — заполни frontmatter (curator, prereqs, examples, sources)`);
  console.log(`  — добавь examples/*.ts (runnable)`);
  console.log(`  — валидируй: bun scripts/validate.ts domains/${arg}`);
}

main().catch((e) => {
  console.error('✗', e);
  process.exit(1);
});
