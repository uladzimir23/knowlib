# knowlib — гайд для Claude Code

Ты работаешь над **open-source библиотекой знаний**, доставляемой LLM
через MCP-протокол. Каждый knowledge-домен — маленький IDP (структура +
контент + auto-tested examples + cross-refs).

## Что где

- **`README.md`** — обзор проекта
- **`ROADMAP.md`** — фазы (Phase 0 → Phase 3)
- **`CONTRIBUTING.md`** — как добавить концепт (schema, validation)
- **`domains/`** — коллекция knowledge-доменов (structure-as-contract)
  - `domains/<area>/<subarea>/<concept-slug>/` — атомарный концепт
- **`template-domain/`** — scaffold для нового концепта (single-source)
- **`engine/`** — parse/index/validate/graph
- **`mcp-server/`** — StreamableHTTP MCP endpoint
- **`registry/`** — сгенерированный из engine манифест (domains graph)
- **`site/`** — Astro-based browse UI (Phase 2)
- **`docs/decisions/`** — ADR проекта (в основном мета, не контент)

## Дисциплина проекта

- **Атомарность концептов** — один README.md = одна идея. Разбивай если больше.
- **Schema строго валидируется** — frontmatter обязателен, cross-refs проверяются
- **Examples auto-tested** — не псевдокод, только запускаемое
- **Sources canonical** — учебники/стандарты/paper'ы, не Stack Overflow
- **SDD-first** — новая domain-структура через ADR в `domains/<x>/decisions/`
- **Двойная лицензия** — Apache 2.0 (code) + CC-BY-4.0 (content)
- **Contributor role** — curator per домен в CODEOWNERS

## Типовые задачи

| Задача | Инструмент |
|---|---|
| Новый концепт | `bun scripts/new-concept.ts <domain-path>` |
| Валидация | `bun scripts/validate.ts <path>` |
| Прогнать example-тесты | `bun scripts/test-examples.ts <path>` |
| Regenerate registry | `bun scripts/build-registry.ts` |
| Локально MCP-server | `bun mcp-server/dev` (после Phase 1) |

## Инварианты

- Cross-refs — двусторонние (validator ловит односторонние)
- Prereqs → DAG (никаких циклов; validator ловит)
- Каждый концепт в **одном** домене (не дублировать через симлинки — использовать cross-refs)
- Semantic versioning per домен (manifest.json)

## Anti-patterns

- ❌ **Inline объяснять prereq** — надо ссылку, не текст
- ❌ **Псевдокод в examples/** — только runnable
- ❌ **Циклический prereq** — validation fail
- ❌ **Одностороняя cross-ref** — validation fail
- ❌ **>500 строк README.md** — концепт нужно разбить на 2+
- ❌ **Копипаст Wikipedia** — своя формулировка + cite Wikipedia в sources[]
