# tecduck — TecDoc catalogue in DuckDB (API + MCP)

Read-only DuckDB copy of the TecDoc TAF catalogue (articles, OE numbers, GTINs, vehicle fitment), served
as a REST API and an MCP server (claude.ai connector "tecDuck") so Claude can write SQL for workers.

- `backend/` — Node + TypeScript via tsx, Express 5, `@duckdb/node-api` (READ_ONLY). Start: `npm start` (port 4000).
- Runs on the RDP only: TecDoc delivers the data packages there and its API is IP-restricted to that machine.
  Exposed through ngrok (`PUBLIC_BASE_URL`).
- Monthly refresh: `POST /api/tecdoc/admin/refresh` rebuilds `tecdoc.next.duckdb` and swaps it in
  (refuses if a table loses >10% of rows).
- Table meanings and join keys: `backend/src/assets/tecdoc-notes.md`. Never guess column names.
- **OEM → part type** (used by the self-correction loop to tell a radiator from a heater core):
  `t203.ref_norm` → `(brand_no, art_no)` → `t211.gen_art_no` → `t320.term_no` → `t030.term`.

## The system this belongs to — read first
This repo is one part of a larger system. The map and memory of **all** projects lives in the hub repo
**[z-system](https://github.com/Yonathangurevich/z-system)**:
- `SYSTEM.md` — every project, how they connect, where each signal is recorded, open questions
- `projects/tecduck.md` — this project as the rest of the system sees it
- `findings-catalog.md` — self-correction cases (detectors to build)
- `roadmap.md`, `decisions/`, `glossary.md`

Rules for every session in this repo:
1. Before changing anything another project calls or depends on (an API route, an MCP tool, a table, an
   env var, a URL), read `SYSTEM.md` and the other project's doc in the hub.
2. When you change this project's interface, behaviour or deployment, update `projects/tecduck.md` in the
   hub (and its "Last surveyed" date) in the same piece of work. The hub is the memory; chats are not.
3. New way the system gives a wrong answer? Add a row to the hub's `findings-catalog.md`.
4. A decision that affects more than this repo → `decisions/NNNN-title.md` in the hub.
5. Never write secret values into this repo or the hub: env var names only.
