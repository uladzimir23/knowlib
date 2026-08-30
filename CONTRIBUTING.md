# Contributing to knowlib

Каждый концепт — отдельный PR по единой схеме. Валидируется в CI.

## Как добавить новый концепт

1. **Выбрать домен.** Каждый концепт живёт в `domains/<domain>/<subdomain>/<concept-slug>/`.
   Пример: `domains/programming/algorithms/quicksort/`.
   Если нужного subdomain нет — открой issue (обсудим прежде чем создавать).

2. **Scaffold через template.**
   ```bash
   bun scripts/new-concept.ts programming/algorithms/quicksort
   ```
   Создаст файлы по [`template-domain/`](./template-domain/).

3. **Заполни:**
   - `README.md` — frontmatter (schema см. `template-domain/README.md`) + body
   - `manifest.json` — machine-readable meta (auto-заполняется из frontmatter)
   - `examples/` — 1+ runnable snippet (auto-tested в CI)
   - `cross-refs.json` — мосты в другие концепты/домены (опционально)

4. **Локально проверить:**
   ```bash
   bun scripts/validate.ts domains/programming/algorithms/quicksort
   bun scripts/test-examples.ts domains/programming/algorithms/quicksort
   ```

5. **PR.** Reviewer'ы (curator домена) прогонят: schema + example-tests + peer-review контента.

## Что валидируется

- **Schema** (Zod, см. `engine/schema.ts`):
  - `concept`, `domain`, `difficulty` — required
  - `prereqs[]`, `related[]` — существующие концепты (валидатор checks graph)
  - `sources[]` — минимум 1 caonical reference
- **Cross-refs** — двусторонние (если A → B, то B upvotes A в related)
- **Examples** — все snippets в `examples/` должны compile/pass tests
- **Style** — markdown-lint (headings, code-blocks) + writing tone

## Governance

- **Curators** — maintainer'ы конкретных доменов (в `.github/CODEOWNERS`)
- **ADR** для architectural decisions домена — в `domains/<name>/decisions/`
- **SemVer** каждого домена: `manifest.json → version`

## Content licensing

Всё в `domains/` и `docs/` — под **CC-BY-4.0** (attribution). Контрибьютя,
ты соглашаешься что твой вклад публикуется под этой лицензией.

Код (`engine/`, `mcp-server/`, `scripts/`, `site/`) — под **Apache 2.0**.

## Стиль концептов

- **Атомарность** — один концепт = одна идея. Если приходится объяснять больше двух подконцептов внутри — это два отдельных концепта.
- **Prereqs first** — если reader не знает X, ссылка на X в prereqs, не inline объяснение.
- **Examples runnable** — не псевдокод. Только реальные snippets которые можно запустить/скомпилировать.
- **Sources canonical** — не Stack Overflow. Учебники, стандарты, оригинальные paper'ы.
- **Cross-domain welcome** — если recursion связан с math/induction — добавь cross-ref, не бойся выйти за домен.
