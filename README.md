# CHEMWORKS — Contract Chemistry Lab

A modular 3D chemistry-lab simulator & lab-management game built with **Vite**, **Three.js** and vanilla **JavaScript ES modules**. You run a contract analytical lab: order real borosilicate glassware with NS 29/32 and NS 14/23 ground-glass joints, assemble apparatus on the bench, run the chemistry, fill and GHS-label shipping bottles, and ship validated products before deadlines expire.

## Run

```bash
npm install
npm run dev        # dev server (http://localhost:5173)
npm run build      # production bundle in dist/
npm run preview    # serve dist/ (http://localhost:4173)
```

The game opens on a play screen: continue the lab you played last, start a new one, or open, rename, copy or delete a saved lab. Every lab saves itself as you play. **Save a copy** in the side menu keeps the lab as it is now under a name of its own, and **Menu** goes back to the play screen. Saves live in `localStorage` (`chemworks.save.v1` and `chemworks.save.v1.*`).

There are two kinds of lab. **Contracts** is the game described below. **Sandbox** is free play: everything in the store is free, unlocked and there at once, and there are no contracts or deadlines.

### Linux and macOS

```bash
./start.sh         # installs what is missing, builds, opens the game
./start.sh menu    # adds CHEMWORKS to the applications menu
./start.sh work    # opens the game and Claude Code
./start.sh test    # runs the browser tests
```

It needs Node.js 20.19+ or 22.12+, and Chrome or Chromium for the tests.

### Windows .exe

```bash
cd desktop
npm install
npm run exe        # desktop/release/CHEMWORKS-<version>.exe
```

The .exe is a single portable file that needs no installation or network. It keeps its own save in `%APPDATA%\CHEMWORKS`, separate from the browser's. **F11** toggles full screen.

## Gameplay loop

1. **Contracts** – accept a job (deadline starts on acceptance). Each lists product, volume, purity/concentration/pH, hazards, reward and required steps.
2. **Store** – buy glassware, hardware and reagents with the lab budget. Most glassware and hardware comes from two or three makers at different prices; the pieces work the same. Checkout queues a delivery (~15 lab minutes; 1 real second = 1 lab minute).
3. **Inventory** – unpack arrived deliveries, place glassware on the bench, add reagents to the selected vessel, fill shipping bottles.
4. **Bench** – assemble the apparatus with click-to-snap joints (cone ↔ socket of the same size):
   - Click glassware to select it. Its free joints glow **amber**; compatible joints on other parts glow **cyan**. Click a cyan joint to snap.
   - Drag a part to move it (connected assemblies, the mantle, the lab jack and a stand that holds it travel with it). Drag empty space to orbit the camera.
   - Drag pieces out of the "In stock" list straight onto the bench.
   - Drag a clamp onto a retort stand's rod, or onto a flask neck, condenser or column up to 190 mm from a rod. Glassware it holds stays at that height and moves when you slide the clamp. "Let go" sets it down.
   - In first person, press E on a retort stand to pick it up with its clamps on, or on a single clamp to move it.
   - Work the machines directly: click a switch or key, and drag or scroll a knob. This covers the mantle's switch and dial, the burette's funnel and stopcock, the lab jack, and all keys of the balance, pH meter and UV-Vis. While walking, use E and the mouse wheel.
   - The bench panel can also switch the mantle on/off and set power, empty or remove vessels, fill/titrate with the burette, and unsnap joints.
   - Heating a sealed apparatus builds overpressure and pops the stopper with a warning.
5. **Label printer** – fill in name, formula, declared value (purity / concentration / pH), batch ID and GHS pictograms. Declared values are checked against the bottle's real measured contents at shipping.
6. **Contracts → Inspect and ship** – inspection runs nine checks (identity, volume, assay, label present, name, formula, declared value, hazard set, batch ID). Passing pays the reward and unlocks new glassware and orders.

### Starter kit
$500 budget, a 250 mL round-bottom flask seated on a heating mantle, a retort stand with two clamps, a 250 mL Erlenmeyer flask and 2000 mL distilled water. Contract #1 requires ordering a distillation still head, Liebig condenser, receiving adapter, 100 mL receiving flask, ethanol wash and shipping bottles.

### Contracts
| # | Client | Product | Unlocks |
|---|--------|---------|---------|
| c1 | Northwind Pharma | Ethanol ≥ 70 % v/v, 100 mL | 500 mL flask, Vigreux column |
| c2 | Vltava Analytical | 0.10 M HCl, 250 mL | — |
| c3 | Bohemia Biotech | 0.50 M CuSO₄, 150 mL | — |
| c4 | Křemže Brewery | Neutral NaCl solution, pH 6.8–7.3, 100 mL | — |
| c5 | Northwind Pharma | Ethanol ≥ 82 % v/v, 200 mL | — (needs 500 mL flask + Vigreux column + 250 mL receiver on a lab jack) |

## Project structure

```
index.html               app shell: header, tabs, five views
src/main.js              bootstrap, frame loop, tab switching, ctx actions, tutorial, toasts
src/style.css            white enamel and cobalt theme (#e8eef1, #1b46b4), phenolphthalein pink #b8156a for attention
src/state.js             central Game state: budget, inventory, bottles, deliveries, contracts, reading old saves
src/saves.js             the list of saved labs in localStorage
src/data/catalog.js      glassware / hardware / reagents (English + Czech tooltip, NS specs, prices, GHS)
src/data/contracts.js    contract definitions and requirements
src/scene/labScene.js    renderer, studio lighting, RoomEnvironment reflections, epoxy workbench, OrbitControls
src/scene/glassware.js   procedural borosilicate glassware (MeshPhysicalMaterial transmission, frosted NS collars)
src/scene/apparatus.js   bench apparatus graph, snapping, dragging, supports, serialization
src/sim/chemistry.js     thermal/phase/pH tick, distillation, neutralization, overpressure, shipment validation
src/ui/start.js          play screen: continue, new lab, saved labs
src/ui/bench.js          bench HUD, apparatus panel, heater/reagent/burette controls, lab notebook
src/ui/store.js          supplier catalog, cart, checkout, delivery queue
src/ui/inventory.js      deliveries, equipment, reagents, bottles
src/ui/contracts.js      contract board, inspection modal, shipping
src/ui/labeler.js        interactive GHS label generator
```

## Verification scripts

`scripts/smoke.mjs` (UI-driven Contract #1 loop), `scripts/playthrough.mjs` (all five contracts end-to-end, including persistence after reload) and `scripts/pointertest.mjs` (real mouse click-select, click-to-snap, drag and deselect) drive the built app in headless Chrome via `puppeteer-core`. `scripts/savetest.mjs` covers the play screen, saved labs and sandbox mode. The scripts open the game with `?play`, which skips the play screen. Start `npm run preview` first, then run e.g. `node scripts/playthrough.mjs`. `scripts/benchmodetest.mjs` covers bench mode (Q). The scripts find Chrome or Chromium on Windows, macOS and Linux (set `CHROME_PATH` to use another one) and write screenshots to `scripts/shots/`.
