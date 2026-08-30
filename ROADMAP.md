# knowlib · Roadmap

## Phase 0 — Scaffold (сейчас, 1-2 дня)

- [x] Repo init, лицензии (Apache 2.0 + CC-BY-4.0)
- [x] Root docs (README, CONTRIBUTING, CLAUDE.md, ROADMAP)
- [x] Structure — `domains/`, `engine/`, `mcp-server/`, `template-domain/`
- [x] Zod-schema для концепта (`engine/schema.ts`)
- [x] `template-domain/` — scaffold шаблон
- [x] Seed-концепт: `programming/algorithms/recursion` — reference implementation
- [ ] `scripts/new-concept.ts` — CLI генератор
- [ ] `scripts/validate.ts` — CLI валидатор (schema + graph invariants)
- [ ] Registry generator (`scripts/build-registry.ts`)

## Phase 1 — MCP MVP (1-2 недели)

- [ ] 8 базовых tools:
  - `know.search`, `know.explain`, `know.related`
  - `know.learn_path`, `know.example`, `know.compare`
  - `know.random`, `know.crossdomain`
- [ ] Simple lexical search index (Fuse.js / MiniSearch)
- [ ] 30-50 концептов в `programming/`:
  - `algorithms/` — recursion, sorting (bubble/quick/merge), search (linear/binary), BFS/DFS
  - `data-structures/` — array, linked-list, stack, queue, tree, hash-table, heap
  - `paradigms/` — imperative/OOP/FP essentials
- [ ] Deploy — `mcp.know.uamcp.com/mcp` на общий Hetzner
- [ ] Подключение к Claude Code + smoke-test

## Phase 2 — Site + Domain Expansion (1 месяц)

- [ ] Astro browse UI на `know.uamcp.com`:
  - Landing (обзор + featured concepts)
  - `/domain/<name>` — обзор домена + concept-list
  - `/concept/<slug>` — full concept + graph-view neighbours
  - Global search (шарит index с MCP-сервером)
- [ ] Reuse `@playable-mcp/design-system` (Fraunces/Inter tokens, dark theme)
- [ ] Semantic search (embeddings via @xenova/transformers или Voyage-3-Lite API)
- [ ] Второй домен: **`electronics/basics`** — ohm's law, ac/dc, kirchoff, semiconductors
- [ ] Full contribution flow — issue templates, PR schema validation в GitHub Actions
- [ ] CODEOWNERS для domain-curators

## Phase 3 — Public Launch (2-3 месяца)

- [ ] 200+ концептов через 5+ доменов
- [ ] Blog post — dev.to, lobste.rs, HackerNews
- [ ] SEO — sitemap, structured data (schema.org/DefinedTerm)
- [ ] Community: Discussions, curator handbook, first external contributors
- [ ] v1.0 announcement — semver freeze для core schema

## Post-launch

- [ ] Federation — mирror других open-datasets (mdn-content, Wikipedia)
- [ ] Native LLM providers integration (Anthropic featured, MCP marketplace)
- [ ] Anki-style export для learners
- [ ] Multi-language contributions (i18n на level концепта)
- [ ] Voice/audio explanations (TTS)

## Non-goals

- ❌ Заменить Wikipedia — используем как источник, не соревнуемся
- ❌ Гайды/туториалы — атомарные концепты, а не learning-paths (paths могут генерить LLM)
- ❌ Опросы/викторины (может Phase 4+ если community попросит)
- ❌ Realtime collaboration — Wikipedia-style edits, не Google Docs
