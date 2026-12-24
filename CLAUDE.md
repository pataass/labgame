# CHEMWORKS

Always read `PROJECT_MAP.md` first before exploring or editing files.

- Use Graphify first (if available/configured) to trace dependencies before reading full source files.
- Compare glassware/joint (`NS 14/23`, `NS 29/32`, 1:10 taper) geometry edits against `refs-/` and verify via `npm run build`, `npm run preview`, `node scripts/pointertest.mjs`, `node scripts/smoke.mjs`, and PNGs in `scripts/shots/`.
- Keep `localStorage` save format (`chemworks.save.v1`) backwards compatible.
- Side/scout agents stay read-only unless explicitly assigned a separate git branch/worktree.- If `node_modules/` is missing, run `npm ci`. `npm test` builds nothing: run `npm run build` first. Without a graphics card (cloud, CI) use `npm run test:no-gpu`.
- `refs-/` and `src/assets/brands/` are private and never committed. They may be missing; the build works without them.
