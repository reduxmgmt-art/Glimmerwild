# Glimmerwild — The Lantern Keeper

An offline fantasy creature RPG. Open `index.html` in a browser to play. All game code, pixel art and sound are included.

The roster has 44 families and 100 forms. Look for Chirrup on Mosspath, Mallowump in Stillwater Meadow, Orbloom on Shale Ridge after Brenna, Zippit in Amberbough, Magnip at the Prism Cave mouth and Flickit in Sunvault. Find Hushop in Stillwater Meadow, Brocket on Shale Ridge, Bellkit at Mirror Lake, Hartwarden in Sunvault and Gryphalon in Blackglass Reach. Tidecoil remains at Saltveil Strand.

Choose New Game to select Boy or Girl. Browse with left and right and confirm with Space, Cross or A. Continue resumes this build’s campaign with the same Keeper. Starting a new campaign is the only way to change your selection. Settings controls sound and full screen. Use arrows and Enter or Space on the title screen.

Move with WASD or the arrow keys. Space interacts, Enter opens the menu and F toggles full screen. On-screen controls support touch.

Connect a PlayStation or Xbox controller and press a button in the focused game. Use the left stick or D-pad to move, Cross or A to interact, Circle or B to go back, and Options or Menu to pause. Requires a browser that reports a standard gamepad mapping.

## Trainer battles

Route trainers use creatures around the same levels as nearby wild encounters. They choose effective attacks more often. At level 20, defeating one of their creatures earns 120 EXP compared with 100 in the wild. Eligible teammates who faced that opponent share the reward.

## Gym and exploration Sigils

After defeating a gym leader, face the chest to the leader’s right and press Space, Cross or A. Each chest awards extra Glimmer and a reusable Move Sigil once. Open **Bag** outside battle, select the Sigil and choose a compatible teammate. At four moves, review the replacement carefully. You can teach a Sigil again, but forgetting a natural move is permanent.

Four outdoor and cave chests give reusable Sigils with a one-time Glimmer bonus. You can collect Heavy Slam and Steam Burst in either order.

| Move | Defeat | Location | Class | Power | Glimmer |
| --- | --- | --- | --- | --- | --- |
| Heavy Slam | Brenna | Shale Ridge east of Pella | Normal physical | 25 | 50 |
| Static Pulse | Warden Ash | Amberbough south of the exit | Electric special | 23 | 75 |
| Echo Burst | Diver Reeve | Mirror Lake east bank | Normal special | 30 | 100 |
| Thunder Fang | Sunvault Shade | Sunvault north of the east path | Electric physical | 32 | 125 |

Search a move in the Atlas to see its compatible families.

Battle buttons show the attack’s type. Open move details to check its physical or special category, power and accuracy.

## Buying supplies

Face the right cabinet in a clinic and select an item. Use left and right, tap the arrows or drag the slider to change the quantity. Confirm Buy with Space, Enter, Cross or A. Back cancels the order. Each purchase is limited to 99 items and your available Glimmer.

## Mage Portal

Select **Team → a creature → Appraisal** or **Mage Portal → View details → Appraisal**. Stars mark perfect IVs. The total measures inherited potential, independent of level and training. Every family can reach 186, even on an ordinary encounter.

Keep six creatures on your team. Additional catches go to the same collection at all five clinics. Stand to the right of the violet portal in the left corner, face left and press Space, Cross or A. Choose a stored creature to inspect it, withdraw it or swap it into a full team. Deposits and swaps must leave one healthy teammate. Transfers save immediately and preserve HP and training.

## Amberbough and Prism Cave

Face each trainer and press Space, Cross or A to challenge them. Defeat Ranger Fern at the forest entrance, then follow the eastern road. Before facing Warden Ash, step onto the glowing cross just south of Ash to heal. The spring in Mirror Lake works the same way. You return to the last spring or clinic used after a blackout. Beat Caver Luma at the Mouth exit, Angler Brook at the Mirror Lake exit and Scout Opal just inside Sunvault. You can walk back freely after each win.

## New encounters in v1.10

Face a trainer and press Space, Cross or A to battle. On Sunset Ascent, defeat the trainer on each level to cross. The two treasure ladders remain optional. Each build has its own save, so v1.10 starts fresh.

| Habitat | New family | Evolves at | Types |
|---|---|---|---|
| Saltveil Strand | Saltip → Breakclaw | 28 | Water / Rock |
| Lantern Fen | Fenfawn → Lumenhart | 31 | Leaf / Electric |
| Sunset Ascent | Kiteray → Galefin | 34 | Wind / Water |
| Blackglass Reach | Scorling → Kilnsting | 37 | Fire / Rock |

## Island route

In Lantern Fen, walk onto the glowing spring to heal. Walk onto the eastern boat to reach Route 8. Walk left and right along ledges, use up and down on ladders and face chests to open them with the action button. The summit cave leads to Gloamspire. Walk west out of town to return.

## The Broken Light

After Gym 3, ring the bell and head south to Vesperfall Pier. The Silverwake sails to Dawnharbor. Walk west through Prism Cave and south through Amberbough Forest. Follow the red crack in Willowmere. Step on the glowing cross just northeast of the hall entrance to heal. Defeat the eight guards and bring the Dawnstone home.

For development, read [the instructions](AGENTS.md) and [code cleanliness rules](MASTER_PROMPT.md#code-cleanliness).

## Publishing

Build 100 is v1.0. Increment the minor number from 0 through 99, then increment the major number and reset the minor to 0. The order includes v1.9, v1.10 and later v1.99, v2.0. Use the integer build ID (100 × major + minor) for storage and the dotted label for releases, links and checkpoint branches.

Use GitHub Pages with the root of the main branch as the publishing source. The homepage is the complete game. To update it, replace `index.html` with the tested HTML build, update the changelog and push to main.

Progress is stored in the browser separately for each build. New builds normally start fresh. As a one-time exception, v1.9 copies an existing v1.8 campaign on the same browser and origin into an empty v1.9 slot and assigns its encounter seed. A hosted copy uses its own browser storage and will not automatically inherit progress from a downloaded copy.

## Continue development

[Play the current game](https://reduxmgmt-art.github.io/Glimmerwild/) · [Recover a previous build](CHANGELOG.md#release-checkpoints)

Read [AGENTS.md](AGENTS.md) and [HANDOFF.md](HANDOFF.md), then check [live issues](https://github.com/reduxmgmt-art/Glimmerwild/issues) for assignments and approvals. The latest numbered entry in [CHANGELOG.md](CHANGELOG.md) identifies the playable build. Documentation commits leave that number unchanged.

| Question | Reference |
| --- | --- |
| How did team rotation and encounter changes perform? | [Step 2B evidence](tests/evidence/v125/README.md) |
| What game are we building? | [Master prompt](MASTER_PROMPT.md) |
| Which decisions should a change preserve? | [Design rules](DESIGN_RULES.md) |
| Where does a feature live in the code? | [Architecture](ARCHITECTURE.md) |
| What is missing or needs verification? | [Roadmap](ROADMAP.md) |

## Developer reference

[Browse the Creature Atlas](https://reduxmgmt-art.github.io/Glimmerwild/atlas.html) · **Full roster spoilers**. Search by family, form, number, move, habitat or rarity. Search also includes compatible Move Sigils, listed separately from the 16 level moves. Filter by type, follow evolution links and slide through levels to compare stats. Adjust each IV from 0 to 31 or use the presets. Reset to 0 shows base stats. The simulator ignores training and never reads a save. Copy a form URL to share it. The player’s discovery-based Field Guide is tracked separately in [#1](https://github.com/reduxmgmt-art/Glimmerwild/issues/1).
