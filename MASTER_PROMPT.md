# Glimmerwild — The Lantern Keeper

This is the design brief for continuing development. Read [the roadmap](ROADMAP.md) for gaps between these requirements and the playable game. Use [the changelog](CHANGELOG.md) to identify the latest release. Preserve the existing art, progression and combat balance when a request concerns only one system.

**Build and maintain Glimmerwild: The Lantern Keeper** as an original, offline, top-down creature RPG. Deliver one playable HTML file containing the art, audio, CSS and JavaScript. Extend the latest working build, preserve compatible saves and test existing systems after every change. Keep smoothing off on the main canvas after resize. Skip offscreen tile effects, reuse sprite measurements and idle NPC lists, and recycle spawn markers.

Cache audio buffers with their source data and disconnect playback nodes after use. Preserve encounter roll order, timed movement and save format.

## Code cleanliness

Apply these rules to every Glimmerwild change and coding response.

1. **Use data tables.** Store entity stats, levels, cutscenes, dialogue and behaviors in compact arrays, objects or lookup tables. Avoid long conditional chains and repetitive switch statements.
2. **Keep pixel art compact.** Encode sprites as string grids with short color palettes. Render them through one reusable `drawSprite()` helper. Avoid sequences of individual `fillRect()` calls for sprites.
3. **Give each function one job.** Aim for fewer than 30 lines and keep functions under 40. Separate game state and logic updates from canvas rendering and audio triggers.
4. **Remove dead code.** Reuse existing utilities. Remove unused variables, obsolete comments containing old code, redundant helpers and unnecessary abstractions.
5. **Make targeted edits.** Preserve untouched code. When showing code changes, include only the changed functions or sections and explain exactly where they go. Rewrite the full source only when requested.

## World and story

Start new games in Your House in Willowmere with Mum, Dad and Kit. Kit’s window lamp guided Dad home when the great lantern went dark. Preserve the family reunion after choosing a starter and the expanded town layout. Professor Wren offers one exclusive level-5 partner in her lab. Choose Embercub, Puddlet or Sproutling. Give the player five Orbs, three Potions, one Phoenix Stone and room for six creatures.

Keep all starters out of wild encounters. Keep all three starters facing forward throughout selection. Remove automatic spinning and rotation controls. Browse with A/D, left/right or the on-screen buttons, select with Space and confirm or go back. Continue verifying every creature from all sides during development. When the player talks to Kit at home after choosing a starter, give Kit a one-time joke about Embercub’s sparks, Puddlet’s splashes or Sproutling’s wave.

Follow the starter family through evolution and party changes. Preserve the scarf and lamp reunion. Older saves can hear the joke once without repeating the reunion.

Cross Mosspath, challenge Scout Pim, then beat Miner Dot and Brenna in Cragford Gym. Award the Sunstone Shard and lift the shadow over Cragford and Shale Ridge. Keep Willowmere’s north gate sealed until the player returns the shard to Wren in the purple-roofed lab. Relighting the lantern restores Willowmere, Stillwater and Mosspath. The new Lantern Keeper can walk north above the lantern to Amberbough Forest and return through its south exit.

Shale Ridge ends east of Cragford. After defeating Guard Jasper, speak to him again to confront the Sunvault Shade. Its defeat restores Amberbough and Prism Cave. Keep Dawnharbor dark until the Shade is gone, Maris falls in the northeast gym and the player places her Tide Lens in the beacon on Dawnharbor Quay. Give existing Maris winners the unplaced lens. Maris uses levels 22, 23 and 24. Give the beacon puzzle three plate presses per visit.

Failure locks the puzzle until the player leaves and comes back. Award three Orbs once on success and keep the gate open across saves and defeats. Give each of the eight secret pickups a tiny gold glimmer that pulses every 2.4 seconds. Show a steady glimmer with reduced motion. Remove it on collection and keep it off after reload. Avoid labels, dialogue and advance hints. Require Space or Action while facing the pickup or standing on it.

Reflect each victory in the lighting, music, dialogue and quest hints. Ordinary trainer wins never cleanse a region. Preserve progress in older saves and return players beyond a still-locked gate to Wren’s doorstep. Preserve the mainland town grids. Use lanterns and subtle animated chevrons to mark both south piers and their northbound exits. Keep lettering off buildings and piers. Match Dawnharbor’s architecture with a domed roof, brass anchor crest and a warmly lit window.

Harbormaster Ivo explains the next objective on Action. Show a locked chain and red lanterns until Maris is defeated in Gym 2. Then lift the chain automatically and light the way to the beacon with teal lanterns. Leave the return route open. Let players board the Silverwake only after the beacon is lit. Show the Keeper boarding and riding on deck. Sail offscreen, cut to Saltveil Pier, then dock and disembark.

Offer a return trip and a still boarding scene for reduced motion. Walk north to Saltveil Strand and east to Vesperfall. Defeat Cantor Lev and Leader Veyra. Save lens placement, arrival, guard victories and restoration.

After Gym 3, ring the Moon Chime in Vesperfall. The light breaks. Use the original dark lighting everywhere except ruined Willowmere. Preserve earlier victories, open gates and ferry access. Open Vesperfall Pier south of the bell at that moment and keep it open after restoration. Use the original Silverwake crossing to Dawnharbor. Walk home through Prism Cave and Amberbough. Keep the longer Saltveil route available.

Open the hidden southern passage in ruined Willowmere. Place the healing spring one square up and right of the Veiled Hall entrance. Eight uniformed Veil guards alternate left and right. Require each victory before crossing its row. Give the Dawnstone after the eighth victory. Walk back and set it in Willowmere’s original lantern to restore the world. Seal the passage and move any hall recovery point to the lantern.

**Mage Portal**

Place an animated violet portal in the left corner of every clinic. Face it and use Action to open storage. Keep the shop on the right and the nurse at the counter. Share storage across clinics within one campaign. Use six entries per page with sprites, levels and health, plus access to the normal creature details. Let players deposit, withdraw into the first empty slot or swap directly with an occupied slot. Always keep a healthy teammate. Preserve each creature’s health, level, experience, moves and training. Save changes immediately and roll back failed transfers. Keep the collection separate from battles, team healing and EXP distribution.

**World map**

Use 30 × 22 tiles for the 18 standard outdoor and cave maps, including three docks. The Veiled Hall uses 30 × 40 tiles. Sunset Ascent uses a side view with 45 columns and 34 rows. Retain the 480 × 352 logical canvas. Use the lowered, scrolling perspective outdoors and preserve the wider field of view. Keep all building interiors including all three gyms and practice halls at 15 × 11. Connect Saltveil Strand, Lantern Fen, Sunset Ascent, Gloamspire, Blackglass Reach and Vesperfall in that order. Show buildings, trainer sprites and healing springs on future world maps without labeling individual landmarks.

Use wooden bridges on Saltveil Strand and in Lantern Fen, basalt crossings in Blackglass Reach, and canals in Vesperfall. Restrict volcanoes, lava and the editor’s lava brush to Blackglass Reach. Block lava in normal play. A single required grass tile in Lantern Fen is enough. Keep other encounter patches optional except on Sunset Ascent.

The small boat at the east edge of Lantern Fen and the dock at the bottom of Sunset Ascent exchange areas immediately on foot. Use no prompt or voyage animation. Keep the Silverwake voyage separate. Scroll both axes on the cliff. Keep five two-tile grass patches on the main path and one on each of two optional half-ladder ledges. The lower chest contains a Prism Orb and the upper one a Phoenix Stone. Collect each once. Meet Sil on the summit path. The cave connects to the west side of Gloamspire. Move older saves on newly blocked ground to the nearest safe path.

The upper road starts north of Willowmere and runs east from Amberbough to Dawnharbor. Keep the route numbers even where they differ from travel order. Keep the main roads, doors, bridges and story landmarks clear. Use an internal 3×3 collision grid within each tile. Low stone walls occupy the north, south, east or west strip. Block that strip from both sides and keep the center lane open. Align feet and wall art to the collision grid.

Full walls block the entire tile. Keep the editor controls, tile dimensions, layouts and saved coordinates unchanged. Decorate Willowmere with garden walls and flowers, Cragford with warm stone courtyards and Dawnharbor with quay walls, crates and barrels.

| Area | Theme / purpose | Exact wild encounter pool |
|---|---|---|
| RT 3 · Stillwater Meadow | Pond and meadow, wild levels 2–3 | Dewfrog, Ripplet, Reedwing, Lilypup, Glowfly, Hushop |
| Willowmere | Family home, lantern, Professor Wren and nurse | None |
| RT 1 · Mosspath | Deep forest, wild levels 4–5, Scout Pim | Burrmole, Mosscub, Capling, Zapmoth, Gustling, Mossnut |
| Cragford | Highland town, nurse, Old Tobin and gym entrance | None |
| RT 2 · Shale Ridge | Rocky highlands, wild levels 6–8 | Pebblit, Shalehog, Cindernewt, Oredillo, Cliffhawk, Wickbat, Brocket |
| RT 4 · Amberbough Forest | Autumn canopy, levels 9–11, eastern healing spring | Mosscub, Capling, Lilypup, Reedwing, Burrmole, Mossnut, Wispowl |
| RT 5 · Prism Cave · Mouth | Jade crystals, levels 12–14 | Pebblit, Shalehog, Oredillo, Glowfly, Cindernewt, Wickbat, Rivetick |
| RT 5 · Prism Cave · Mirror Lake | Blue crystals and healing spring, levels 15–17 | Ripplet, Dewfrog, Reedwing, Glowfly, Oredillo, Brinell, Quillfin, Bellkit |
| RT 5 · Prism Cave · Sunvault | Amber crystals, levels 18–20 | Cragmaw, Cindernewt, Cliffhawk, Shalehog, Pebblit, Sootram, Hartwarden |
| Dawnharbor | Harbor town with six interiors including Dawnharbor Gym | None |
| Dawnharbor Quay | Beacon and Silverwake boarding | None |
| Saltveil Pier | Return crossing and northern exit | None |
| RT 6 · Saltveil Strand | Lv 25–27 · Pilot Ness | Ripplet, Dewfrog, Reedwing, Lilypup, Saltip, Brinell, Quillfin, Tidecoil |
| RT 7 · Lantern Fen | Lv 28–30 · Healing spring and Lantern Tender Ori | Mosscub, Zapmoth, Capling, Glowfly, Burrmole, Wispowl, Fenfawn, Dewfrog |
| RT 8 · Sunset Ascent | Lv 31–33 · Climber Sil | Cliffhawk, Pebblit, Oredillo, Gustling, Shalehog, Rivetick, Voltwig, Kiteray |
| Gloamspire | No gym. Clinic with shop, Clifftop Reading Room, Ria’s House and Fenwick’s House | None |
| RT 9 · Blackglass Reach | Lv 34–36 · Diver Nere | Cragmaw, Cindernewt, Cliffhawk, Scorling, Sootram, Voltwig, Gryphalon, Vesperyn (conditional) |
| Vesperfall | Third gym, clinic, Bell Foundry, Net Loft and Glass House | None |
| Vesperfall Pier | Direct return to Dawnharbor | None |
| The Veiled Hall | Eight required Veil battles and a spring | None |

Keep towns, houses, docks and gyms free of wild encounters. Give each new route one or two original families. Include familiar creatures in later habitats when they fit. Maintain five to eight distinct wild families per wilderness area, counting conditional encounters when unlocked. Use fixed wild and trainer levels regardless of player level, story flags or revisits. Increase levels along the route. The Sunvault Shade uses levels 20, 21 and 22. Cap all teams at six. Players can use six at any level. Trainers and leaders normally use one to five. For six, every member must be at or below half the local midpoint, rounded down.

Use local reference levels 4 in Willowmere, 7 in Cragford, 8 in the gym and 21 in Dawnharbor, 33 in Gloamspire and 39 in Vesperfall. Lev uses levels 37 and 38. Veyra uses levels 38, 39, 40 and 41. Validate the rule in the editor, on import and in battle. Enable encounters after starter selection. Keep safe paths through the forest and caves, a healing spring at Mirror Lake and two-way travel. When the last conscious creature faints, fade to black.

Keep Skater Iris at (15, 16) in Mirror Lake before and after her battle. Give cave passages a soft gold glow. In Amberbough Forest, Mirror Lake, Lantern Fen and the Veiled Hall, heal and save on a completed step onto the spring. Leave movement active and confirm healing briefly. Do not trigger on an adjacent action or canceled step. While the screen is black, restore the entire party and return to the last clinic approach or spring tile used. Fade back in before accepting input. Use a brief blackout without fades for reduced motion. Never trigger this transition on a partial faint. Only using the healer sets this location. Visits, Potions and party recovery leave it unchanged. Fall back to Your House for new or older saves with no recorded healing spot.

Roll only on completed encounter tiles. Use 1/9 outdoors including Shale Ridge and Sunset Ascent, and 1/18 in Prism Cave. Skip the check 40% of the time on entry from safe terrain. If free water travel is added, use 1/45 there. Keep docks and boat transfers safe.

Generate a fresh campaign seed before partner selection. Save it with the eligible step count. With matching version, progress and route, copied saves reproduce encounter timing, species, levels and IVs. Keep partner, Keeper, lead, battle rolls, menus, canceled steps and time out of this sequence. Preserve pending wild opponents when resuming a battle. Apply [hidden wild IV guarantees](DESIGN_RULES.md#hidden-wild-encounters) once at generation. Never signal quality before capture.

Hide encounters in all three Prism Cave chambers and on Shale Ridge. Render the same stone texture, shadows and flecks on ordinary and encounter ground. Keep worn paths subtle. Preserve visible grass in grassland and forest zones. Reserve tall crystals for impassable stone.

Require Ranger Fern at the Amberbough entrance and Warden Ash at its eastern exit. Place a healing spring one tile south of Ash. Keep it usable before and after that battle. Require Caver Luma at the Mouth exit, Angler Brook at the Mirror Lake exit and Scout Opal inside Sunvault before Guard Jasper. Keep alternate routes from bypassing these trainers. Preserve free return travel after victory.

Move defeated trainers out of travel lanes and persist their victories. Keep two trainers in Stillwater Meadow, three each in Mosspath, Shale Ridge, Amberbough Forest and each Prism Cave chamber, four each in Saltveil Strand, Lantern Fen and Blackglass Reach, and three on Sunset Ascent. Place one trainer on each main cliff ledge. Keep both treasure ladders optional. Preserve Tobin’s one-time gift of three Orbs and two Potions and Captain Sol’s four Orbs and three Potions. Once a battle, gift or story action is complete, keep the character available for a short personal observation about everyday life. Preserve unfinished objectives and never repeat rewards. Medics follow the healing rule below.

## Camera and collision

Keep the lowered camera at a pitch factor of 0.75 and preserve scrolling. Draw scenery in depth order using the player's moving feet. Raise lanterns, walls, flowers and indoor props with the existing pixel art and lighting. Keep paths, the south boundary and trainers readable. Keep the outermost tree tiles compact and solid. Check trees adjoining the border individually for rear access. Preserve mandatory trainer routes. Retain tall interior trees without proximity fading.

Let the player walk one tile farther under a roof or tree crown when a clear path exists behind it. The roof or foliage may hide the player. Keep front walls and trunks solid. Enter buildings from the front only. Grass and ground flowers allow movement. Raised planters, crates, barrels, lanterns and furniture occupy solid space.

## Art, controls and buildings

Give Glimmerwild a gloomy gothic fantasy look with original 16-bit RPG pixel art. The Lantern Keeper wears a crimson cape, silver hair, dark armor and a turquoise clasp. Use plum, midnight blue and antique gold for the interface. Give each NPC a stable identity with a distinct silhouette, hairstyle, skin tone, outfit and role-specific accessories. Preserve the three medics’ shared cross insignia.

Check all four directions and both walking poses when changing the player. Keep trainer designs consistent after victories. Preserve story beats, NPC dialogue and interaction triggers when changing art. Give all 81 creature forms across 33 families bright eyes, deep shadows and distinctive silhouettes. Give each family its own anatomy, silhouette, stance and scale. Use compact hovering insects, low amphibians, long-tailed newts, long-legged wading birds, broad-winged raptors and heavy armored beasts.

Give every stage a readable change in silhouette and palette from both battle angles. Build new anatomy around the family theme. Show the old and new forms together on evolution after the stat panels, including for reserve participants. Respect reduced motion and wait for Next before resolving move choices.

Grow each family visibly through evolution. Render into a 232 × 208 working canvas and scale from the visible outline. Keep feet on the platform, allow hovering clearance and scale shadows to body width. Target attacks and Orbs at the displayed body center. Show the same models in starter selection and rotating Team close-ups. Size is visual only. Check faces at actual battle size. Keep pupils, irises and highlights distinct in the three-quarter view.

Use selective dark outlines around eyes, brows, muzzles, beaks and tusks. Keep horns and tusks clear of the eyes. Use bright catchlights, curved scale patterns, tapered stripes and narrow shadows between overlapping parts. Show markings, crests and evolution details from both sides in battle. Use cool dusk colors and warm lanterns in towns, moonlit spires outdoors and luminous crystals underground.

Keep doors, paths and grass legible. Render solid character and creature models on a low-resolution pixel grid. Use upper-left light, highlights, midtones, dark lower edges, crisp outlines and ground shadows. Blend path edges, layer tree crowns, shade banks and roofs, and make encounter grass easy to distinguish. Preserve the layered tree canopies, grassy banks, path stones, carved doors, warm windows and patterned interiors.

Combine Soviet-inspired stepped crowns and spires with Turkish-inspired ribbed domes, tiled hips and gold finials. Keep the purple lab dome, stepped red clinic roofs with white crosses, book and house emblems, and Cragford Gym’s star spire and twin copper domes. Roof changes must preserve façades and door locations. Keep interface text sharp. Offer Full screen with F to toggle and Escape to exit.

Preserve the entire map and its aspect ratio, with scrollable controls alongside on wide screens or below on narrow screens. Fit the window when native fullscreen is unavailable. Keep about 90% of the v1.13 ground flowers on each map, preserving the surviving flowers’ positions and sizes. Leave raised planters unchanged. Sway flowers gently from their stems, ripple outdoor and cave water, and let lilies bob slightly. After a short pause at rest, animate the Keeper’s shoulders and head in a gentle 3.6-second breathing cycle with feet planted.

Stop breathing during movement. Pause overworld motion in battle. Animate the battle canvas behind the creatures without changing prompts, combat timing, random rolls or saves. Pause ambient motion in hidden tabs and respect reduced motion. Give every zone a recognizable arena. Similar biomes may share art. Keep drifting leaves and fireflies in Mosspath and Amberbough, ripples in Stillwater, wind on Shale Ridge and pulsing crystals, drips, reflections or sparks in the three Prism Cave chambers.

Give every gym its own design. Reserve the Sunstone forge, red banners and animated braziers for Cragford. Vary editor practice halls by location with distinct crests, colors and architecture. Idle frames must preserve steps, encounters and saves.

Support standard PlayStation and Xbox gamepads alongside arrows, WASD and touch. Use the left stick or D-pad for movement and navigation, Cross or A for action and confirmation, Circle or B for back, and Options or Menu to pause or resume. Release movement when a controller disconnects. Start walking on contact with a direction button. Tap for one tile, hold for continuous steps and slide to another arrow to turn.

Highlight the pressed direction. Release, pointer cancellation, leaving the pad and hiding the tab must stop repeat movement without adding a click step. Keep menu navigation to one selection per tap. Face the pressed direction even at walls. Keep a steady pace of 170 ms per tile with keyboard, touch and No Clip. Lock movement to horizontal or vertical grid lines. Reverse immediately along the current edge.

Turn perpendicular at the nearest tile center, using only the latest direction. Never move diagonally, build up a list of steps or accelerate on rapid taps. Ignore keyboard auto-repeat. Use Space or the on-screen Action button while facing NPCs, trainers, counters, shops, springs or the ship. Walking against them alone must never start an interaction. Leave scripted story events, pressure plates, doors and wild encounters automatic.

Clear held inputs on pause, dialogue, battle or loss of focus. Show a brief area title on entry. Respect reduced motion. Show a Space hint on Next. Enter or Space advances one line at a time in the intro, NPC dialogue, battles and level-up screens, even after using the direction pad. During menus and battles, use WASD or arrows to move a gold highlight among enabled buttons. Space selects the highlighted option.

Esc returns where a back action exists. Ignore held Space, clear held movement on menu entry and never skip animations. Preserve text entry and map editor shortcuts. During exploration Enter finishes the current step and opens the pause menu unless a battle starts. Open a vertical menu on the right side of the map from Enter or the on-screen Menu button. List Team, Bag, Field Guide, Save game, Options, New game and Resume.

Keep only Sound and Full screen in campaign Options. Mirror dialogue in a pixel-bordered box inside the scene while retaining the existing panel. Keep the two copies in sync, clear the box on menu entry or dismissal and keep battle HP readable. Require confirmation before erasing progress. Enter resumes from the pause menu. Keep mouse and touch controls available.

Give each home a visible door, furnished room, solid furniture, indoor residents and a marked mat. Walk up to enter and down to exit at the same house. Keep Wren’s lab and clinic in Willowmere, the gym, clinic, reading room and Tobin’s home in Cragford, and the clinic, Harbor House and Tide Archive in Dawnharbor. Include two additional homes per town. Mina and Orin live in Willowmere, Sela and Hollis in Cragford, Nuri and Ada in Dawnharbor, and Iria and Teo in Vesperfall.

Their conversations are independent of the main quest.

Use the same projected furniture and depth ordering in clinics as in homes. Keep the medic visible behind the raised desk, with stocked potion cabinets, hanging lamps and a low shop display. Mark each clinic with a white cross on a red roof. Place the medic behind a solid checkout counter with a register, bottles and stocked shelves. Walking into the front heals the whole party for free, including fainted creatures. Every visit gives only “Your whole team is fully healed.” Keep the Mirror Lake spring’s text limited to restoring the team. Never add social dialogue, quest hints or cleansing commentary to healing.

## Team, moves and battle

Choose Classic Fade, Lantern Iris or Diamond Fade independently at each battle opening. Fade out for 500 ms and back in for 500 ms. Skip the transition for reduced motion. Do not replay it on switches or consume gameplay rolls. Keep the lighter v1.4 sparkle density on both sides.

Use Lantern Gate for both opening creatures, wild encounters, trainer and boss teams, voluntary switches and replacements after a knockout. Show both types on separate rings for dual types. Allow 800 ms for a standard arrival and 1150 ms for Legendary creatures with a gold halo. Run simultaneous entrances together. Respect reduced motion and preserve turn costs.

Only when adding creatures, review the entire roster against the existing tier budgets, rarity weights, level curves and 5–8 species per wilderness area. Adjust stats and nonlegendary habitats as needed during development. Preserve Vesperyn in Blackglass Reach with its Dawnstone restoration requirement and one-capture limit. Keep the resulting tables fixed during play and unrelated updates. Run `node tests/roster.cjs` before release.

Follow the [creature identity principle and family mix](DESIGN_RULES.md#creature-identity). Preserve all 44 families, their roles, evolution levels, type pairings and individual move schedules until specific revisions are approved. Give each creature HP, Attack, Defense, Special Attack, Special Defense and Speed. Pair physical moves with Attack and Defense, special moves with Special Attack and Special Defense. Multiply both defensive type matchups. At level 100, include HP in the six-stat total before IV and EV bonuses. Assign each family a fixed total within its tier. Common 680–760, Uncommon 730–810, Rare 790–870, Starter 830–880, Pseudo-legendary 900–960 and Legendary 970–1,050. Never roll this total per catch.

Use the shipped six-stat distributions as the baseline for approved role changes and preserve family specialties. Increase all six base stats every level through level 30, then at least five every level through 100. Stagger slower gains so no stat falls. Preserve the health fraction and fainted state when migrating older saves. Keep damage in proportion to the lower HP curve. Show the tier on Team → About and keep the budget hidden during play.

Saltip evolves at level 28, Fenfawn at 31, Kiteray at 34 and Scorling at 37. Each can be caught on its home island route before evolution.

Preserve the new Mossnut, Wickbat, Rivetick, Brinell, Quillfin, Sootram, Wispowl, Voltwig, Tidecoil and Vesperyn families. Weight wild encounters by tier. Vesperyn appears in Blackglass Reach after the Dawnstone restores Willowmere’s lantern and can be kept once per save. Assign six fixed IVs from 0–31 and six zero EVs. At level L capped at 100, add floor(((IV + floor(EV / 4)) × L × 31 + 4 × IV × (100 − L)) / 3100) to each stat. Round once after combining IV and training contributions. Show only the six final stats in Team → Stats, with current/max HP.

Use the [IV appraisal scale](DESIGN_RULES.md#iv-appraisal) in owned creature details. Outside that summary, keep IVs, EVs, bonus breakdowns and training details hidden. Retain training through evolution, switching and saves. Give old parties stable IVs and zero EVs while preserving their health fraction and fainted states. Show the current form’s face, name and level in every occupied Team row without slot numbers. Keep empty rows free of portraits and levels. Retain reordering, battle HP, Active, Fainted and Send out.

Enter → Field Guide shows the regional index with 100 numbered forms from 44 families. Keep families together in evolution order. Start with the Grass, Fire and Water starter lines, follow route order, and retain Voltwig, Tidecoil and #073 Vesperyn in their original positions. Append Saltip and Breakclaw at #074–075, Fenfawn and Lumenhart at #076–077, Kiteray and Galefin at #078–079, and Scorling and Kilnsting at #080–081. Reserve #082–084 for Hushop → Velhare (12) → Jackalune (29), #085–086 for Brocket → Brockler (28), #088–089 for Bellkit → Carachime (32), #092 for Hartwarden and #094 for Gryphalon. These last two never evolve. Retire #087, #090, #091 and #093 without showing empty entries. Preserve assigned numbers on later additions. Show six entries per page with a seen counter.

Hide both name and sprite behind ??? until that specific form appears. Show seen sprites, names and types on inspection. Record starter previews, party members, evolutions, captures and individual opponents when they appear. Never reveal an entire trainer roster beforehand. Retain sightings through escape, defeat and mid-battle reload without committing partial battle progress. For older saves recover current party forms only.

Show a type symbol on each battle move button. Keep physical and special classification in move details. A leader victory unlocks one chest inside that gym in addition to normal payouts. Each chest gives bonus Glimmer and a reusable Move Sigil. Teach from the Bag outside battle, display compatibility first and respect the four slots. A forgotten Sigil move can be taught again. Four optional exploration chests give a reusable move with a one-time Glimmer bonus. Keep ownership independent from victory, show the required opponent on locked chests and share family compatibility with the Atlas.

Start with a signature attack and Pounce. Apply 0.6× damage when the attack type matches a defensive type, including Normal. Multiply both matches for dual types. Pounce stays at power 15 and deals 1× against elemental types. Learn 16 moves per family over time, with four active slots. Fill empty slots automatically. Confirm any permanent replacement or refusal and preserve the choice across evolution and reload. Cap level at 100. On each knockout, give the active victor 1 EV for a base opponent, 2 for a first evolution or 3 for a second evolution, even at level 100. Cap each stat at 252 and each creature at 510.

Use the defeated family’s stat from trainingPools. Apply gains immediately without a training notification. Keep captured IVs. Capturing or fleeing gives no EVs. For each knockout, split a single EXP pool (5 × defeated level for wild creatures, 6 × for trainer creatures including bosses) evenly among eligible creatures sent out against that opponent. A lone eligible participant gets the entire pool. Teammates that never faced that opponent earn zero. Give leftover points one at a time to the eligible finisher first, then in order of first entry.

If nobody qualifies, award no EXP. Skip fainted creatures and level 100 creatures for EXP. Once a creature faints in a battle, it earns no further EXP in that battle, even if it participated, is revived or faces another opponent. Keep previously earned EXP. Clear this restriction when a new battle starts. Count each participant once per opponent, including automatic replacements. Reset participation for each new foe.

Summarize shared gains and resolve every level, evolution and move choice in sequence. Carry excess past each 7 × current level threshold. Capturing and fleeing award no EXP.

Show six party dots on each battle card. Mint lights indicate surviving player creatures and gold lights indicate surviving opponents. Mark fainted slots with a slash, leave empty slots hollow and synchronize changes with visible HP. Show current/max health as numbers alone to the right of each battle health bar, with EXP below. In normal play, hide Speed on both battle cards and keep it in Team stats.

Resolve attacks by Speed, with ties going to the player. Drain HP and show red damage in sequence, pausing for Next. Skip a fainted attacker. Show misses without hit effects. Animate EXP and show stat changes before new values. Start with the first healthy creature in slot order and send the next healthy teammate after a faint. Follow the last healing spot rule on a wipeout. Animate every move for both combatants.

Match the action to the description and use the element for color and particles. Give bites closing jaws, roots a snare, rolling attacks a spinning charge and Faultline Collapse a ground fissure. Apply damage at contact and synchronize the hit sound, HP drain, party dots and fainting. Show misses and Infinite HP protection without damage. Honor reduced motion. Keep effects out of saves and combat randomness.

Add an animation mapping when adding a move. For either side, roll a 1-in-24 critical hit on each landed damaging attack except one-hit knockout moves. Multiply damage by 1.5 before rounding and cap it at remaining HP. Start both dialogue displays with “Critical hit!” through the Next prompt. Misses and Infinite HP blocks cannot crit. Selected moves can inflict one temporary status per creature on either side.

Roll 20% once after a damaging hit that leaves the target conscious. Burn reduces physical Attack, Shock reduces Special Defense, Soak reduces Special Attack, Snare reduces Speed and Fracture reduces Defense. Each reduction is 20% of the current stat, rounded to the nearest whole point with a minimum stat of one. Block stacking and replacement. Clear the effect on switching out, fainting or ending combat.

Show the chance in move details, announce the effect on hit, and label the affected battle card. Use effective stats for turn order, damage, enemy decisions and developer inspection. Keep status out of saves.

Use two rows of two move names, disabled empty slots, then Bag and Team side by side, then Run. Keep Send out inside the battle Team menu only. Show each teammate’s HP and label active and fainted slots. Selecting a name opens details. Switching to a conscious reserve costs one turn and preserves the pre-battle party order. Inspection and Back are free. Escape wild fights immediately. In trainer fights show “unable to run from a true test” and return without consuming a turn.

Award two regional Orbs, one bottle of the highest unlocked potion tier and Glimmer once per trainer victory. Pay 60 plus four times the highest opponent level plus 20 for each additional creature. Double this for gym leaders and the Shade. A wild knockout pays 4 plus 2 × floor(level / 10). Keep all v73 shop prices unchanged. Capturing or fleeing pays nothing. Give every equipped enemy move a chance.

Favor strong, accurate moves based on type and defenses. Reduce the weight of the last move each creature attempted this battle but allow repeats. Keep wild foes less focused than trainers and bosses slightly more focused. Give the weighted move selection 53.5% of the probability for wild foes, 65% for trainers and 70% for bosses. Split the remainder uniformly. Never inspect the player’s pending choice or save attack history. Recheck balance after AI changes.

Keep other lists vertical. Show the area in the header and only the objective and Menu button below the map during normal exploration. Preserve Team and Bag as battle commands. Team lists names in six numbered slots. Outside battle, allow dragging a creature or selecting ⇅ and a destination to exchange any two slots. Keep empty positions and fill the first vacancy on capture. No separate lead label, menu or confirmation.

Lock the order in battle. Sending a replacement during combat never rearranges the team. Open a name to see five swipe or arrow pages in order — About, Moves, Stats, Experience and Appraisal. Offer a direct Appraisal button on About. Put types and role in About. Show only currently equipped moves in battle order on the Moves page. Keep new moves and replacement prompts at level-up. Open a move for description, category, type, power, accuracy and matchups.

Back returns to Moves.

Keep Bag separate from moves. Show quantities, descriptions, Use and Back. Use five fixed healing amounts, capped at missing HP. Only injured creatures with at least 1 HP can take a potion. Start with Potion (75 HP, 40 Glimmer). Unlock Dew Potion at Mirror Lake (105 HP, 60 Glimmer), Tide Potion when the Dawnharbor beacon is lit (130 HP, 80 Glimmer), Dusk Potion at Gloamspire Cliffs (155 HP, 100 Glimmer) and Moon Potion at Vesperfall (180 HP, 125 Glimmer).

Each unlock adds two free bottles once and permanently expands all clinic shops. Credit prior progress on older saves. Reserve a sixth full-heal tier for future design only. Keep it out of the build and developer mode. A Phoenix Stone revives a fainted ally at half maximum HP rounded down. Invalid use costs no item or turn. Give older saves one stone only when the count is absent. Show icons beside Bag and shop items, using the actual Orb art, color-coded bottles with tier marks and a glowing red Phoenix Stone.

Start each new save and any older save without a balance with 100 Glimmer. Preserve zero. Show funds in the Enter menu, Bag and clinic shops. Spend Glimmer at the right cabinet. An Orb costs 25, a Potion 40, a Dusk Orb 60, a Prism Orb 100 and a Phoenix Stone 150. Unlock upgraded stock with the corresponding regional packs. Offer a horizontal quantity selector from 1 through the smaller of 99 and the whole units affordable at the current price. Show the unit price, quantity, total and remaining balance. If one unit is unaffordable, show the shortfall and only allow Back. Recheck funds at confirmation, save the inventory and balance together, and roll back if saving fails. Keep healing separate.

Animate Orb throws only against wild foes. Use a base rate per evolutionary form in captureRates and multipliers of 1× for standard Orbs, 1.5× for Dusk and 2× for Prism. Give five Dusk Orbs upon entering Amberbough and five Prism Orbs at Mirror Lake, once per save. Credit existing campaigns in those regions. Trainer victories give Glimmer, two regional Orbs and one bottle of the strongest unlocked potion.

Use Dusk in Amberbough and the cave mouth, Prism from Mirror Lake onward. Track each type separately and show distinct artwork. Use the [Generation VI–VII regular capture curve](https://www.dragonflycave.com/mechanics/gen-vi-vii-capturing/). Set X to the form rate times the Orb multiplier times (3 × maximum HP − 2 × current HP) divided by (3 × maximum HP). Keep fractional precision and cap X at 255.

Each of four independent 16-bit rolls must be below floor(65536 × (X / 255)^(3/16)). Reject fainted targets. No critical catches or first-route guarantees. Show up to three shakes before capture or release. Keep the odds hidden during play. When all six slots are occupied, send every successful capture to the shared Mage Portal, including Vesperyn. Tell the player where it went and record the capture immediately. Keep the shard, Tide Lens and Moon Chime in the Bag until their respective handoffs. Inspection costs no turn. Switching, successful Potion or Phoenix Stone use and failed captures allow a reply.

## Music and effects

Start muted. Sound controls all music and effects. Use the offline instrumental score with plucked and bowed strings, reeds, bells and frame drums. Retain each regional motif while shifting to a brighter mode after cleansing. Give the Shade its own battle music. Use distinct sounds for healing, restoration, Orb throws and captures. Keep battles energetic and gyms ceremonial. Use an original hit on damage and a descending effect only when a player creature faints.

Ordinary homes continue their town track without restarting. Share one theme per specialty type across towns, including clinics, labs, reading rooms and gyms. Tide Archive uses the reading-room theme. Battle music takes priority. Restore the correct location track afterward and the parent town track on exit.

## Opening screen

Begin on a lantern-lit title screen. Offer Continue, New Game and Settings. Continue resumes the current build’s last saved map, tile or introduction. Disable it without a valid save. When there is no save, skip the erase warning and go straight to Keeper selection. For an existing save, use the campaign reset warning and safe default. Settings opens the existing Sound and Full screen options in place. A simple fade leads into play after Continue or a confirmed new game. Do not write campaign progress from the title screen.

On New Game only, show Boy and Girl in the starter observatory. Let players browse with left and right, tap a Keeper, and confirm or go back. Do not overwrite an existing campaign until the new choice is confirmed. Save the selected Keeper before the family introduction. Continue must restore the same character without prompting. Only a new campaign can change this choice. Keep starter selection independent.

## Saving and test tools

Build 100 is v1.0. Increment the minor number from 0 through 99, then increment the major number and reset the minor to 0. The order includes v1.9, v1.10 and later v1.99, v2.0. Use the integer build ID (100 × major + minor) for storage and the dotted label for releases, links and checkpoint branches.

New builds normally start fresh. As a one-time exception, v1.9 copies an existing v1.8 campaign on the same browser and origin into an empty v1.9 slot and assigns its encounter seed. Resume that build’s own save on later visits and preserve older keys. Keep developer progress separate. Documentation updates must leave the build number alone.

Keep Save game and New game inside the Enter menu, separated by Options. Save immediately on click and briefly show Saved ✓ only on success. Save immediately after starter selection, healing at a clinic or spring, entering a fight, and resolving a victory, catch, escape or blackout. Record the healed return position even during a defeat animation. Save on visibilitychange to hidden and on pagehide for phone app switches, closing, refreshing or navigation.

Use the last completed tile. Skip duplicate writes and routine walking. Browser storage is local and a forced shutdown can skip lifecycle events.

Resume from the current build’s `glimmer-vN` storage key, including intro progress, indoor map and tile, six-slot order, Mage Portal collection, last healing spot, party, HP, levels, EXP, moves, inventory, victories, gifts, seen creature forms and story flags. During unresolved battles or move decisions save the pre-battle state, merging only newly recorded sightings so Field Guide progress survives without committing partial combat or inventory changes.

After resolution keep the result. Exclude transient animation and test flags. Warn on failed writes or newer saves in another tab. For pre-expansion saves, move outdoor and gym positions to safe landing tiles while preserving the team, inventory, and story progress. Keep ordinary interior positions.

For an occupied slot, require a red reset warning with Keep playing first. Cancel preserves progress. Confirming Erase save and restart resets the story, location, party, items, sound and test settings.

Keep temporary Developer Mode in Glimmerwild.html. Use a dedicated header button above the game and F2. Keep it out of the intro and Enter menu. Use separate save slots and restore campaign state on exit. Place the developer panel outside the map with Infinite HP and No Clip first. Enter always opens the standard menu. Keep travel, party and move editing, encounters, rematches, story scenes, healing, No Clip, Infinite HP, spawn markers, encounter suppression, guaranteed catches and blackout testing.

Maintain these only as needed. In Developer Mode only, show the active foe’s final Attack, Defense, Special Attack, Special Defense and Speed below its current and maximum HP. Refresh the values when the opponent changes. Keep IVs and EVs hidden. Keep editor playtests temporary.

## Map editor and game exports

Maintain the standalone offline editor in Glimmerwild Development alongside the game. Check the editor’s embedded build against the current release and update its version label when synchronizing the export. Keep the renderer, collision rules, encounters, trainer behavior and embedded game template synchronized when the main game changes. Keep editing controls out of playable exports.

Use horizontal dropdowns with illustrated assets for Floors, Walls, Nature, Buildings, NPCs, Trainers and Objects. Support drag painting, picking tiles, erasing, a grid, undo and redo. Edit the 17 overworld areas and Cragford Gym. Protect story landmarks, original door locations and trainer return tiles. Only place wild encounters in wilderness areas. Show hidden encounters with an exclamation mark when the editor grid is enabled.

Hide the overlay in normal play. Added buildings use existing room templates. Include all four half-wall orientations in Walls and flower boxes, crates and barrels in Objects. Check paths using the same edge collisions as the game.

Let designers place dialogue NPCs, configure new trainer teams with up to five creatures at levels 1–100 or six under the weak-team rule, and move story trainers without losing their quest behavior. Warn about disconnected routes. Playtest the selected area with temporary progress.

Keep draft storage separate from adventure saves. The Glimmerwild-2 JSON project stores area rows, characters, teams and placed buildings. Import and validate edits before exporting a self-contained Glimmerwild_Custom.html with a separate save. When the user attaches Glimmerwild_Changes.json for implementation, compare the base version and changed areas with the latest game, preserve unrelated changes, validate trainer teams and routes, integrate the edits, test progression and refresh the editor, this specification and the world map.

Preserve older drafts separately. Validate dimensions per area. Convert the old unedited 30 × 22 gym to 15 × 11 on draft import. Preserve custom oversized gyms for manual conversion. Move older gym saves to the new entrance at (7, 9).

## Future work

Use RT 10 for the next new route. Update the map and encounter table together when routes change. Keep [design rules](DESIGN_RULES.md) and the playtest checklist in [the roadmap](ROADMAP.md) aligned with each approved change.
