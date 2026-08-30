import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import matter from 'gray-matter';
import { ConceptSchema, type ParsedConcept } from './schema.ts';

export interface ValidationError {
  path: string;
  message: string;
  severity: 'error' | 'warn';
}

/** Парсит один концепт из README.md — frontmatter + body. */
export async function parseConceptFile(readmePath: string): Promise<ParsedConcept> {
  const raw = await readFile(readmePath, 'utf8');
  const parsed = matter(raw);
  const frontmatter = ConceptSchema.parse(parsed.data);
  return { frontmatter, body: parsed.content, path: dirname(readmePath) };
}

/**
 * Проверяет что концепт соответствует schema + graph инвариантам.
 * Полная валидация графа (cross-refs двусторонние, DAG) — на build-registry.
 */
export function validateConcept(parsed: ParsedConcept, repoRoot: string): ValidationError[] {
  const errors: ValidationError[] = [];
  const { frontmatter, path } = parsed;

  // Slug должен совпадать с directory name
  const dirName = basename(path);
  if (frontmatter.concept !== dirName) {
    errors.push({
      path,
      message: `concept slug "${frontmatter.concept}" ≠ directory name "${dirName}"`,
      severity: 'error',
    });
  }

  // Domain path должен совпадать с actual path
  const relativePath = relative(join(repoRoot, 'domains'), dirname(path));
  if (relativePath !== frontmatter.domain) {
    errors.push({
      path,
      message: `frontmatter.domain "${frontmatter.domain}" ≠ actual path "${relativePath}"`,
      severity: 'error',
    });
  }

  // Каждый example-file должен существовать
  for (const example of frontmatter.examples) {
    if (example.file) {
      const filePath = join(path, example.file);
      if (!existsSync(filePath)) {
        errors.push({
          path,
          message: `example.file "${example.file}" не существует в ${path}`,
          severity: 'error',
        });
      }
    }
  }

  // Prereqs не должны включать самого себя
  const selfRef = `${frontmatter.domain}/${frontmatter.concept}`;
  if (frontmatter.prereqs.includes(selfRef)) {
    errors.push({
      path,
      message: `concept "${selfRef}" не может быть prereq самого себя`,
      severity: 'error',
    });
  }

  return errors;
}
