import { z } from 'zod';

/**
 * Единая source-of-truth schema для knowledge-концепта.
 * frontmatter README.md парсится через gray-matter → валидируется этой схемой.
 * Всё что не проходит — CI fail.
 */

const ConceptSlugSchema = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'concept slug must be kebab-case (lower-case + dashes)');

const DomainPathSchema = z
  .string()
  .regex(
    /^[a-z0-9-]+(\/[a-z0-9-]+){1,3}$/,
    'domain path — 2–4 сегмента kebab-case через "/", e.g. programming/algorithms',
  );

/** Пример-снипет — либо inline код, либо reference на файл в examples/. */
export const ExampleSchema = z.object({
  title: z.string(),
  lang: z.enum([
    'typescript', 'javascript', 'python', 'rust', 'go', 'c', 'cpp',
    'haskell', 'ocaml', 'ruby', 'java', 'sql', 'bash', 'text', 'pseudocode',
  ]),
  /** Path relative to concept dir (e.g. `examples/factorial.ts`). */
  file: z.string().optional(),
  /** Inline snippet если нет отдельного файла. */
  code: z.string().optional(),
  /** Что этот пример иллюстрирует (1 предложение). */
  note: z.string().optional(),
}).refine(
  (v) => Boolean(v.file) !== Boolean(v.code),
  { message: 'example must have either `file` or `code`, not both' },
);

/** Ссылка на canonical источник (учебник, paper, стандарт). */
export const SourceSchema = z.object({
  /** Заголовок работы. */
  title: z.string(),
  /** Автор(ы). */
  author: z.string().optional(),
  /** Год издания. */
  year: z.number().int().min(1600).max(2100).optional(),
  /** ISBN / DOI / URL. */
  ref: z.string().optional(),
  /** Секция/страница (для точной ссылки). */
  where: z.string().optional(),
});

/**
 * Concept — атомарный knowledge unit.
 * Frontmatter README.md должен match'иться на эту схему.
 */
export const ConceptSchema = z.object({
  /** Slug (kebab-case), уникален внутри домена. Совпадает с dir name. */
  concept: ConceptSlugSchema,

  /** Полный путь домена, e.g. `programming/algorithms`. */
  domain: DomainPathSchema,

  /** Semver, начиная с 0.1.0 при первой публикации. */
  version: z.string().regex(/^\d+\.\d+\.\d+$/),

  /** Prereqs — концепты в этом же или другом домене. Формат `domain/subdomain/concept-slug`. */
  prereqs: z.array(z.string()).default([]),

  /** Related — концепты помимо prereqs (siblings, alternatives). */
  related: z.array(z.string()).default([]),

  /** Cross-domain — явные мосты в другие области (physics/thermo/entropy и т.д.). */
  crossDomain: z.array(z.string()).default([]),

  /** Difficulty — субъективно, чтоб LLM мог фильтровать. */
  difficulty: z.enum(['intro', 'foundational', 'intermediate', 'advanced', 'expert']),

  /** Примеры (min 1 для technical concepts). */
  examples: z.array(ExampleSchema).default([]),

  /** Canonical sources — минимум 1 для верифицируемости. */
  sources: z.array(SourceSchema).min(1, 'each concept must cite at least 1 canonical source'),

  /** Curator username (GitHub). */
  curator: z.string().optional(),

  /** Alternative names / synonyms (для search). */
  aliases: z.array(z.string()).default([]),

  /** ISO date of last review. Accepts YAML date or string. */
  lastReviewed: z
    .union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/), z.date()])
    .transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v))
    .optional(),
});

export type Concept = z.infer<typeof ConceptSchema>;
export type Example = z.infer<typeof ExampleSchema>;
export type Source = z.infer<typeof SourceSchema>;

/** Полный parsed концепт (frontmatter + body markdown). */
export interface ParsedConcept {
  frontmatter: Concept;
  body: string;
  /** Absolute path to concept directory. */
  path: string;
}
