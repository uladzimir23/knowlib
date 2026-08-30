---
concept: TEMPLATE-REPLACE-ME               # kebab-case, same as directory name
domain: programming/algorithms              # 2-4 segments kebab-case
version: 0.1.0                              # semver, начинай с 0.1.0
difficulty: intermediate                    # intro | foundational | intermediate | advanced | expert
curator: your-github-handle
lastReviewed: 2026-08-30                    # ISO date
aliases: []                                 # alternative names для search
prereqs:
  - programming/languages/typescript/functions
related:
  - programming/algorithms/iteration
crossDomain:
  - math/discrete/induction
examples:
  - title: Basic factorial
    lang: typescript
    file: examples/factorial.ts
    note: Классический пример — базовый case + рекурсивный вызов
sources:
  - title: Introduction to Algorithms
    author: Cormen, Leiserson, Rivest, Stein
    year: 2022
    ref: ISBN 9780262046305
    where: Chapter 4 "Divide-and-Conquer"
---

# TEMPLATE — Concept Name

**Одна фраза** — что это, максимально коротко. Идеально — 15-25 слов.

## Intuition

Bird's-eye объяснение. Почему это существует, какую проблему решает.
2-4 абзаца. Без формул. Аналогии из повседневной жизни если помогают.

## Definition

Точное определение. Здесь можно формулу, псевдокод, invariant'ы.

```
Формальная запись если нужна
```

## How it works

Пошагово. Bullet list или numbered — как удобнее.

1. Шаг раз
2. Шаг два
3. Шаг три

## When to use

- Кейс 1
- Кейс 2

## When NOT to use

- Anti-case 1 (что вместо использовать → link)

## Common pitfalls

Список типовых ошибок и как их избежать.

## Related concepts

- **[X](../x/)** — how it relates
- **[Y](../y/)** — comparison / alternative

## Further reading

Дополнительные ресурсы (не canonical sources — те в frontmatter):
- Blog posts, videos, courses
- Interactive playgrounds
