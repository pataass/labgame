# CHEMWORKS — Project Map

Contract chemistry lab simulator (Vite + Three.js + vanilla JS). Player runs a contract analytical lab: buy glassware/reagents, assemble apparatus on a 3D bench, run distillations/titrations/neutralizations, fill and GHS-label shipping bottles, and ship validated products before deadlines.

## 1. File tree

```
C:\games\labgame\
├── index.html              # App shell: header, tab nav, 5 views, modal/toast roots
├── package.json            # vite + three + puppeteer-core; scripts: dev/build/preview/test/test:no-gpu
├── .gitignore
├── .opencode/free-model-router.json
├── README.md               # Gameplay overview + contract table
├── src/
│   ├── main.js             # Bootstrap: Game/LabScene/Apparatus/Sim/UI wiring, frame loop, tab switching
│   ├── state.js            # Game class: localStorage save/load, budget, inventory, deliveries, contracts, clock
│   ├── style.css           # Dark industrial theme (#0f1216, amber #f59e0b, cyan #06b6d4)
│   ├── data/
│   │   ├── catalog.js      # ITEMS (glassware/hardware/reagents/consumables), JOINT sizes, GHS, PRODUCTS, REAGENT_COMPOSITION
│   │   └── contracts.js    # CONTRACTS (c1–c5), prerequisites, rewards, deadlines, availableContracts()
│   ├── scene/
│   │   ├── labScene.js     # Three.js renderer, room, lights, orbit controls, ResizeObserver, render frame loop (LabScene.start)
│   │   ├── glassware.js    # Procedural borosilicate glassware builders, MATERIALS, brand logo textures, applyBrandingToGroup
│   │   ├── brandLogos.js   # Base64 SVG placeholder logos per manufacturer (Kimble, Schott, Corning, Pyrex, Simax, Sigma)
│   │   ├── apparatus.js    # Apparatus class: node graph, NS joint snapping, drag, select, assemblies, port highlights, raycasting
│   │   ├── labVisuals.js   # Shared visuals: MAT materials, CanvasTextures, boxes/cylinders, bottles, boxes, screens, floor decals
│   │   ├── firstPerson.js  # FirstPersonController: PointerLockControls, WASD, head bob, placement ghosts, pouring
│   │   └── stations.js     # Physical lab stations: analytical bench, stockroom shelves, supplier terminal, crates, packaging desk, drop-off pad
│   ├── sim/
│   │   └── chemistry.js    # ChemistrySim: heating/boiling/distillation pathfinding, overpressure, titration, neutralize, pH, validateShipment, analyzeContents, addReagent, fillBottleFromVessel
│   └── ui/
│       ├── bench.js        # BenchPanel: apparatus HUD, heater/reagent/burette controls, lab notebook
│       ├── store.js        # Supplier catalog UI, cart, checkout, delivery queue
│       ├── inventory.js    # Deliveries, equipment, reagents, bottles; unpack/add/fill/label actions
│       ├── contracts.js    # Contract board, inspection modal, shipping
│       └── labeler.js      # Interactive GHS label generator (name/formula/value/hazards/batch)
├── scripts/
│   ├── smoke.mjs           # UI-driven Contract #1 loop test (headless Chrome, puppeteer-core)
│   ├── playthrough.mjs     # All five contracts end-to-end incl. persistence after reload
│   ├── pointertest.mjs     # Real mouse click-select / click-to-snap / drag / deselect test
│   ├── run-tests.mjs       # Serves dist/ and runs the three tests above (npm test)
│   ├── lib/browser.mjs     # Finds Chrome, launches it, optional no-GPU mode
│   ├── _balcheck.mjs / _fptest.mjs / _probe.mjs / _tour.mjs  # Debug / probe scripts
│   └── shots/              # Screenshots from test runs
└── dist/                   # Vite build output (gitignored)
```

## 2. Core architecture

**Entry point:** `index.html` loads `/src/main.js` as a module.

**Game loop / render loop:** `LabScene.start(onFrame)` runs a `requestAnimationFrame` loop. Each frame calls `game.tickClock(dt)`, `sim.tick(dt)`, `apparatus.tick(dt,t)`, `fp.update(dt,t)`, `stations.update(dt,t)`, `benchPanel.update(dt)`, then renders the Three.js scene. Save to `localStorage` every 8 seconds.

**State management:** `state.js` exports `Game` class holding the single source of truth (`this.state`): budget, clock (minutes since 08:00 day 1), inventory, bottles, cart, deliveries, placements, connections, contracts, stats. `commit(save)` persists to `localStorage` and emits a `change` event that all UI modules subscribe to. `loadState()` reads `chemworks.save.v1` from localStorage.

**Physics / interaction:** `apparatus.js` handles the 3D bench interaction layer: pointer-down selects glassware or activates a port ring; drag moves an entire snapped assembly (vessels travel with their mantle/jack); click-to-snap connects compatible NS joints (cone↔socket, same size). `firstPerson.js` adds an optional walk mode (PointerLockControls, WASD, E to use stations, placement ghosts, pouring). `stations.js` builds physical lab stations (analytical bench with balance/pH/UV-Vis screens, stockroom, supplier terminal, delivery crates, packaging desk, drop-off pad).

**UI / HUD layers:** Tabbed views — Bench (3D canvas + bench HUD + side panel), Store (catalog + cart), Inventory (deliveries/equipment/reagents/bottles), Contracts (board + inspection), Labeler (GHS label printer). `main.js` owns the `ctx` object shared by all UI modules and exposes `window.CHEMWORKS` for automation tests.

## 3. Dependency / data flow

```
data/catalog.js ────┐
                    ├─► scene/glassware.js (ITEM models, JOINT sizes)
                    ├─► scene/apparatus.js (ITEMS lookup for createNode)
                    ├─► sim/chemistry.js (ITEMS, REAGENT_COMPOSITION, PRODUCTS)
                    ├─► scene/stations.js (ITEMS for buildable objects)
                    ├─► ui/store.js / ui/inventory.js (catalog rendering)
                    └─► src/state.js (ITEMS for bottle pack unpacking)
data/contracts.js ──┤
                    ├─► scene/stations.js (validateShipment import)
                    ├─► src/main.js (CONTRACTS, availableContracts)
                    └─► ui/contracts.js
sim/chemistry.js ───┤
                    ├─► src/main.js (ChemistrySim, analyzeContents, addReagent, fillBottleFromVessel, validateShipment)
                    ├─► scene/glassware.js (updateLiquidVisual via analyzeContents)
                    ├─► scene/apparatus.js (emptyContents, cloneContents, analyzeContents)
                    ├─► scene/stations.js (validateShipment, analyzeContents)
                    └─► ui/bench.js (analyzeContents)
src/state.js ──────► src/main.js (Game, loadState, formatMoney)
scene/labScene.js ─┐
                   ├─► src/main.js (LabScene)
                   ├─► scene/glassware.js (MATERIALS)
                   └─► scene/labVisuals.js (shared textures/materials)
scene/apparatus.js ─► src/main.js (Apparatus)
scene/firstPerson.js► src/main.js (FirstPersonController)
scene/stations.js ─► src/main.js (createStations)
ui/*.js ─────────► src/main.js (BenchPanel, createStoreUI, createInventoryUI, createContractsUI, createLabelerUI)
```

**Key runtime object graph (built in `main.js`):** `Game` → `LabScene` → `Apparatus(lab, game)` → `ChemistrySim(apparatus, game)` → `BenchPanel(ctx)` + 4 UI factories. All share `ctx` (game, lab, apparatus, sim, switchTab, etc.).

## 4. Assets, configs, scripts

- **3D models:** Fully procedural — no external model files. Geometry built in `glassware.js` (lathes, cylinders, toruses, cones) and `labVisuals.js` (boxes, shared geometries).
- **Textures:** Procedural `CanvasTexture`s generated at runtime (bench top, pack texture, floor decals, wall sign, exit sign, GHS label paints in `stations.js`/`labVisuals.js`). Brand logos are base64 data URIs in `brandLogos.js`.
- **Audio:** None.
- **Data definitions:** `src/data/catalog.js` (items, joints, GHS, products, reagent composition), `src/data/contracts.js` (5 contracts).
- **Build scripts:** Vite (`npm run dev` / `npm run build` / `npm run preview`). Test scripts in `scripts/` drive the built app headless via `puppeteer-core` + Chrome, found by `scripts/lib/browser.mjs` (override with `CHROME_PATH`).
- **Persistence:** `localStorage` key `chemworks.save.v1` (no server, no database).

## 5. Quick-start notes

**Run / build:**
```
npm install          # install deps
npm run dev          # dev server http://localhost:5173
npm run build        # production bundle to dist/
npm run preview      # serve dist/ http://localhost:4173
```

**Where to look:**
- New glassware item → add to `ITEMS` in `catalog.js` + builder in `glassware.js` (`createGlassware` switch in `createGlassware(def)`).
- New contract → add entry to `CONTRACTS` in `contracts.js` (product spec, hazards, deadline, reward, unlock chain).
- New reagent → add to `ITEMS` + `REAGENT_COMPOSITION` in `catalog.js`; `addReagent()` in `chemistry.js` applies composition per unit.
- New UI view → add tab/button in `index.html`, view section, factory in `src/ui/*.js`, wire in `main.js` (`switchTab`, `ui.*`, `ctx`).
- New 3D station/prop → `stations.js` (uses `labVisuals.js` helpers).
- Simulation rules (boiling, distillation rate, overpressure, pH, titration, shipment validation) → `chemistry.js` (`ChemistrySim.tick`, `validateShipment`).
- Save format / clock / contract completion → `state.js` (`Game` class).

**Save file:** `localStorage` key `chemworks.save.v1`. "NEW LAB" button in header wipes it.

**Tests:** `npm run build` then `npm test` or `npm run test:no-gpu`; both run `smoke` (Contract #1), `pointertest` (mouse interaction) and `playthrough` (all 5 contracts). Scripts write screenshots to `scripts/shots/`.