# Code map

The deployed game is a single [index.html](index.html). Open it directly or serve the repository root. The inline CSS, JavaScript, Canvas drawing code and Web Audio run without a build step. Search for the symbols below inside the file. Line numbers change often.

## Chapter state and rendering

Follow the [code cleanliness rules](MASTER_PROMPT.md#code-cleanliness). Use `drawSprite` with string rows and a palette for pixel sprites.

`BrokenLight` holds the eight rosters and integrates them with `trailTrainers`. Its `sync` restores the correct Willowmere and Vesperfall grids on load, reset and mode changes. The quest uses `S.done.lightBroken`, individual trainer flags, `dawnstone` and finally `bell`. Only lantern restoration unlocks Vesperyn. `vesperquay` uses the existing return voyage. `hallFloor`, `veilGround` and `lightPassages` draw into the cached map.

## Title and startup

`paintTitle` draws the opening landscape with its own seeded generator. `titleMenu` and `titlePage` reuse the campaign button panel, `fieldOptions` and `confirmNewGame`. At selection time, `confirmNewGame` checks the active storage key and skips the warning for an empty slot. The title keeps the campaign inert and suppresses lifecycle saves. `enterCampaign` locks repeated input, fades through dark, restores the panel to its dock and starts the saved scene or the opening dialogue. Normal rendering, controls and saving resume with play.

## Keeper identity

`chooseKeeper` holds a provisional choice in `viewing` and `paintKeepers` reuses the starter observatory. Automatic saves are suspended during selection. `confirmKeeper` passes the chosen identity to `newGame`, which stores `S.keeper` with the introduction. Existing records without an identity default to Boy. `castSprite` caches the models separately and `person` applies the saved choice to interior, exterior and voyage scenes.

## Clinic shop

`supplyShop` filters unlocked items. `shopQuantity` reads `shopPrices`, clamps all input to the affordable range and handles the transaction. `navigateMenu` forwards horizontal input to `shopAdjust` until `resetPanel` clears it. Quantity changes do not alter the inventory.

## Clinic interiors

`roomArt` paints the tiled floor and runner. `furnishRoom` uses the house projection for clinic rows 4, 5 and 7. `roomActors` draws the medic between the cabinet and desk layers and the portal over its pedestal. Keep these contacts aligned with the existing solid tiles.

## Clinic storage

`addCatch` fills the first open team slot or appends to `S.vault`. `portalTransfer` exchanges creature records between this reserve and `partySlots()` and reverts failed saves. `portalList` and `teamCard` provide inspection. The solid tile at (3, 7) handles Action in each clinic and `paintMagePortal` renders it between actor passes. The Sunvault map key is independent of the collection.

## Sunset Ascent

The map key `ascent` owns Route 8. `cliffGrid` derives walkable rows and grass from the ledges and ladders. `cliffX` and `cliffY` align sprites with the embedded background in `paintCliff`. Keep the collision coordinates and artwork synchronized. `tryStep` handles the boat and summit in both directions. `cliffLoot` uses the campaign finds ledger. `spireTown` builds the town under the existing `spire` key.

## From input to the screen

1. `handleGameKey`, `pollPads` and `useDirection` route keyboard, standard gamepad and pointer actions. `choose` creates menu buttons. `navigateMenu` and `markOption` manage focus. Inspect `pauseMenu` for field commands and `openTeam` for the six slots.
2. `press`, `keepWalking` and `releaseDirection` maintain held directions. `move` handles turns and reversals. `tryStep` checks transitions, collision, NPCs and doors. `fieldAction` handles deliberate interactions. Verify both when editing an approach tile.
3. `MAPS` holds terrain rows. `homes` anchors buildings. `NPCS()` derives the current cast from story state. The rear roof strips are prepared before the species table. `microGrid` caches 3 × 3 occupancy masks by row-array identity. Replace the array or invalidate the cache when changing live terrain.
4. `treeFootprints` blocks the outermost tree tiles, then checks the north and side approaches of interior trees. `edgeBlocked` tests both sides of a step. The south strip of a passable tree stays closed. Preserve the Dawnharbor gym exception.
5. `walk` and `walkPoint` interpolate movement. `paintWorld` selects `paintLoweredWorld` outdoors or the room renderer indoors. Outdoor scenery is prepared by `cameraLayer` and sorted by ground contact. Check `roomRelief`, `furnishRoom` and `roomActors` for indoor depth. Avoid recalculating static geometry on idle frames.

## Encounters, combat and presentation

- On arrival, `tryStep` increments `wildStep` once per eligible tile, even for a miss. `wildAt` mixes the two saved seed words, ordinal, map and destination. It uses separate draws for entry protection, trigger, weighted species through `encounterPool`, level and individual stats. Draw 4 determines the hidden floor and draws 5–7 select distinct guaranteed slots. Mix draw 8 with the first campaign seed word so the six five-bit IVs can span every combination even for a fixed encounter key. Save only the resulting IVs and derive appraisal on demand. Developer markers preview the next ordinal without advancing it.
- `startWild` keeps the opponent in the unresolved battle checkpoint only. Continue restarts that fight with the counter already advanced. Build 109 alone imports a missing campaign slot from build 108, preserving the source.
- `trailTrainers` stores map coordinates before and after each victory, dialogue and teams. `NPCS` uses the saved victory flag, with local dialogue as a fallback for `smallTalk`. Keep sprite IDs in `wardrobe`. `paintCliff` projects every local trainer onto the ledges. Count both `MAPS[map].wild` and `newHabitats` when reviewing family limits.
- Amberbough and Prism Cave crossings use terrain, ordinary NPC collision and saved trainer positions. Keep the wall heights near these crossings in `cameraLayer` aligned with the paths. Outdoor S tiles use `outdoorSpring` in `paintMap`. Completed spring steps go through `exploreTile` and clinic interactions through `fieldAction`. Both use `healAtSpot` and `recoveryDestination`.
- `familyData` registers newer families across stats, moves, capture and model tables. Electric uses `zap`. Optional `coverage` entries replace generic move slots by scheduled level. Shale Ridge caches separate encounter pools before and after Brenna.
- `SP`, `families`, `TYPE2`, `PROFILES`, `schedules` and `learnset` describe species, evolution and moves. `speciesStats` grows toward each family’s six level-100 targets in `finalStats`, including entries supplied by `normals`. The Atlas calls the same stats function with adjustable IVs and zero training. Save stat version 5 applies moderate IV scaling. For version 4, compute prior HP with zero head start and preserve the health fraction or fainted state. `stats` adds IV and EV bonuses. `model` supplies creature artwork.
- `battle` owns the opponent index, active creature, participant tracking and EXP distribution. Inspect its nested `hit` and `shareExp` functions alongside `foePick`, `effect`, `baseDamage`, `rollDamage` and `gain`. Keep battle randomness independent of animation.
- `battleEntry` captures the last overworld frame and selects a visual effect independently of combat. `paintBattleFade` covers the scene change at 500 ms. The opening gates start 125 ms before the transition ends.
- `lanternGate` locks actions until the incoming creatures appear. `paintBattle` calls `paintGate` for each platform using independent durations. Keep gate state on the current fight only.
- `performAttack` coordinates the impact with combat state. `paintAttack` and `paintBattle` render it. `score` selects music. Check transitions after a battle, entering a building and leaving it.

## Evolution art

`model` builds geometry shared by portraits and battles. `evolvedCoats` is indexed from the first evolution. Check `renderModel` bounds at all eight angles and `bodyFrame` size limits. The level-up path in `gain` calls `evolutionMoment` after the two growth panels. The temporary canvas closes with the menu and the continuation handles remaining rewards.

## Progress and recovery

`S` holds campaign state. `fresh` creates defaults. Startup reads `worldKey` from localStorage. Since v96, `buildVersion` selects a separate campaign key and developer key. `switchMode` switches sessions. Changing the URL query alone does not select a build.

`snapshot` serializes progress. `save` compares the last stored value to detect conflicting tabs and preserves the pre-battle checkpoint during unresolved fights. Inspect `restoreGym`, `recoverParty` and `recoveryDestination` for migration and wipeout behavior. Use an isolated browser profile for destructive save tests.

The offline map editor is a separate project artifact. The repository's entry point is the playable campaign. Compare the editor's embedded game against this file before importing changes.

## Developer atlas

Serve the repository over HTTP (for example, `python3 -m http.server`) and open `atlas.html`. On each load, `atlas.js` reads the same-origin game file and evaluates selected roster and renderer definitions with isolated campaign flags. Keep section boundaries aligned with index.html and tests/roster.cjs. Never use external input for the code source. No game startup, player save or project token is needed.

Keep regional family starts in `reserved` stable, including the retired gaps. New families appear after the assigned lines automatically. Register their permanent numbers when shipping. Family lore comes from ABOUT, battle roles from PROFILES and species stats exclude individual and training bonuses. Habitat ranges describe wild family encounters with restoration complete. Vesperyn is shown as eligible before capture.

## Gym rewards

`gymSigils` maps interiors to leader flags, bonus Glimmer, move data and permitted types. `fieldSigils` maps wilderness areas to tiles, unlock flags, Glimmer bonuses, moves and type or family lists. `sigils` combines both sets with default power 16 and accuracy 100. Use `key` for ownership and `leader` for the victory check. The projected camera depth-sorts unclaimed outdoor chests alongside the Keeper. The Atlas shares `canLearnSigil`. A single `S.done` flag per Sigil tracks both collection and ownership. `learned` resolves equipped names separately from the 16 level moves. Keep names unique and register attack styles in `techniques`. Gym chests use a shared interior tile and reuse the ascent chest art.
