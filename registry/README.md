# registry/

Machine-readable манифест всех доменов и концептов. Генерируется
скриптом `bun scripts/build-registry.ts` (Phase 1) из frontmatter'ов
`domains/**/README.md`.

Результат:
- `registry/generated/domains.json` — все домены + метаданные
- `registry/generated/graph.json` — DAG concepts + edges (prereqs, related, cross-refs)
- `registry/generated/search-index.json` — inverted index для lexical поиска

Всё под `generated/` в `.gitignore` — не коммитим, только CI/build.
