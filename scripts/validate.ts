#!/usr/bin/env bun
/**
 * bun scripts/validate.ts [path?]
 *
 * Валидирует один концепт или все `domains/**` если path не задан.
 * Проверяет: schema (Zod) + local invariants (validate.ts).
 * Cross-refs / DAG — отдельно (build-registry).
 */
import { readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { parseConceptFile, validateConcept, type ValidationError } from '../engine/src/validate.ts';

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const DOMAINS = join(ROOT, 'domains');

async function findConceptReadmes(dir: string, acc: string[] = []): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      await findConceptReadmes(full, acc);
    } else if (entry.name === 'README.md') {
      acc.push(full);
    }
  }
  return acc;
}

async function main() {
  const targetArg = process.argv[2];
  let readmes: string[];

  if (targetArg) {
    const target = join(ROOT, targetArg);
    const st = await stat(target).catch(() => null);
    if (!st) {
      console.error(`✗ path not found: ${targetArg}`);
      process.exit(1);
    }
    readmes = st.isDirectory()
      ? await findConceptReadmes(target)
      : [target];
  } else {
    readmes = await findConceptReadmes(DOMAINS);
  }

  let errors: ValidationError[] = [];
  let ok = 0;

  for (const readmePath of readmes) {
    try {
      const parsed = await parseConceptFile(readmePath);
      const errs = validateConcept(parsed, ROOT);
      if (errs.length === 0) {
        console.log(`  ✓ ${relative(ROOT, readmePath)}`);
        ok++;
      } else {
        for (const e of errs) console.log(`  ✗ ${relative(ROOT, readmePath)}: ${e.message}`);
        errors.push(...errs);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.log(`  ✗ ${relative(ROOT, readmePath)}: ${msg}`);
      errors.push({ path: readmePath, message: msg, severity: 'error' });
    }
  }

  console.log('');
  console.log(`Result: ${ok} ok, ${errors.length} errors, ${readmes.length} concepts total`);
  process.exit(errors.length === 0 ? 0 : 1);
}

main().catch((e) => {
  console.error('✗', e);
  process.exit(1);
});
