# Roadmap and verification

## Current audit · v1.29

All five clinics support bulk purchases and share the Mage Portal and the same projected furniture system as houses. Route 8 climbs from Lantern Fen to Gloamspire. The separate map editor still needs support for the cliff grid, Gloamspire, Iris’s new position, the Veiled Hall and conditional dock and town changes before exporting this region. New Game still offers a one-time Keeper choice. It retains redesigned evolutions, the side-by-side reveal, the lowered camera, dimensional interiors, walkable ground flowers, rear building paths, controller input, separate per-build saves and rear tree paths. The following items are gaps found by comparing the source with [the design brief](MASTER_PROMPT.md). They are open work with no assigned release number.

| Open item | Evidence | Completion check |
| --- | --- | --- |
| Field Guide | `pauseMenu` has no guide command. | Add 100 stable form numbers, six entries per page and hidden names and art until seen. Verify that escaping or reloading retains sightings without revealing future opponents. |
| Temporary battle effects | The damage path in `battle` handles critical hits without the five temporary stat effects. | Test Burn, Shock, Soak, Snare and Fracture on both sides. Check chance, immunity to stacking, switch and faint cleanup, turn order, damage, AI and labels. |
| Damage variance | `rollDamage` ranges from 0.95 to just under 1.05. | Confirm whether the requested 10% variation means total spread or ±10% before changing the roll. |
| Editor parity | The standalone editor is separate from this repository. Its embedded build has not been verified here. | Compare the current template, rendering, collision, game exports and save keys. Round-trip a small map edit without touching campaign progress. |

## Combat roadmap · Epic #7

Step 2A shipped in v1.20. Chests grant a reusable power 16, accuracy 100 move and a one-time bonus in addition to the leader payout.

| Leader | Move | Type and class | Eligible types | Glimmer |
| --- | --- | --- | --- | ---: |
| Brenna | Steam Burst | Water, special | Fire or Water | 100 |
| Maris | Mist Gust | Wind, special | Water or Wind | 200 |
| Veyra | Seedstone | Rock, physical | Grass or Rock | 300 |

[Step 2B #13](https://github.com/reduxmgmt-art/Glimmerwild/issues/13) shipped across v1.21–v1.25. Six new families bring the roster to 44 families and 100 forms. Four older Normal families gained five elemental attacks. Four exploration chests add 350 Glimmer and bring reusable Sigil coverage to every family. See [chest locations](README.md#gym-and-exploration-sigils) and [campaign evidence](tests/evidence/v125/README.md).

[Step 2C #14](https://github.com/reduxmgmt-art/Glimmerwild/issues/14) has approval for the [identity mix](DESIGN_RULES.md#creature-identity) and role planning. The v1.25 review of 44 families and 100 forms found 34 to retain, seven to monitor and three priorities. Obtain approval for specific stat or move changes before implementation. Preserve IDs and Sigil access. Compare approved changes with v1.25 through roster, Atlas and combat checks, then pause before Step 3.

### Step 2C proposals

1. **Saltip vs Tidecoil** · v1.26 introduces an extreme physical defender after the level 28 evolution. Leave Tidecoil as the stronger attacker. Check that Saltip can finish fights and that Shalehog retains a distinct defensive role.
2. **Quillfin vs Reedwing and Kiteray** · v1.27 gives Quillfin and Saberay a physical specialty. Reedwing and Kiteray retain their mixed offense and speed roles. Monitor the Shalehog matchup before Deep Current becomes available.
3. **Glowfly vs Zapmoth and Voltwig** · v1.28 brings Beacon Flash forward to level 13. At evolution Gleamwing now has 43 base Special Attack and 39 Speed, up from 39 and 34. Its level-100 total remains 706. Zapmoth and Voltwig keep their existing curves.
4. **Rock defenders** · v1.29 preserves Pebblit’s opening matchups. Cobblor gains crystal-based special offense at evolution. Oredillo specializes in Special Defense. Shalehog and Cragmaw retain their roles. Monitor repeated Faultline Collapse separately.
5. Compare Embercub, Cindernewt, Dewfrog and Mosscub against starter alternatives, then Brocket against Hartwarden. Require a concrete battle benefit before recommending changes.

**Quillfin v1.27.** Level-100 stats are 195/155/130/90/85/115 in HP, Attack, Defense, Special Attack, Special Defense and Speed order. In equal-level trials with 16 IVs and no training, replacing Bubble Cannon with Surge Ram helped against Hushop at 29 but cost wins against Shalehog at 32. Razor Tide can secure earlier knockouts at 75% accuracy. Torrent Crash offers 95% accuracy. The release passed 75 staged Chromium battles using fixed moves and midpoint rolls, plus save and reload with v1.26 data preserved. Full campaign effects remain unverified.

**Saltip v1.26.** In HP, Attack, Defense, Special Attack, Special Defense and Speed order, compare 201/138/147/92/112/95 with 201/119/199/85/99/82. Both total 785. The five growth inputs are 14/29/6/9/5. Keep moves unchanged.

An isolated calculation passed growth checks from levels 1–100. At level 35, HP divided by base damage from a physical power-40 Normal attack rises from 6.96 to 9.03, against Tidecoil’s 8.16. The special equivalent falls from 6.55 to 5.84. Both probes use equal-level Hushop as attacker, 16 IVs throughout and zero training. These ratios exclude rolls and rounding. In staged Chromium battles at levels 25, 28, 35, 50 and 100, each side repeated its highest base damage natural attack with fixed midpoint rolls, 16 IVs and no training. At level 35 Breakclaw lasted three turns against Sproutling instead of two, still losing. It beat Shalehog in five turns on both builds, but lost to Mallowump after previously winning. Monitor slower wins and vulnerability to special attacks. These tests skip animation and do not predict campaign win rates.

### Separate decisions

Keep 150–180 forms including evolutions as a long-term planning range. Map expansion, layered routes, loops and habitat redistribution remain deferred. Revisit them only if a future audit identifies an availability problem they could solve.

Track teammate progression separately in [#15](https://github.com/reduxmgmt-art/Glimmerwild/issues/15). Use the v1.28 trainer bonus in future tests and keep the existing type rules. Verify the editor against current habitats and chests in [#4](https://github.com/reduxmgmt-art/Glimmerwild/issues/4).

### Recheck the current build

Run `node tests/roster.cjs --discovery` and `python tests/atlas.py` from the root. For browser checks install Python Playwright and Chromium. Serve the root with `python -m http.server 8741 --bind 127.0.0.1`, then run these in a second terminal.

```sh
python tests/sigils.py http://127.0.0.1:8741
python tests/trainer_rewards.py http://127.0.0.1:8741
python tests/expansion.py http://127.0.0.1:8741
python tests/exploration.py http://127.0.0.1:8741
python tests/mobile_selection.py http://127.0.0.1:8741
```

The v1.26 mobile selection check covers title and dialogue text, menu taps, held movement, scrolling and desktop selection in Chromium. Physical iOS and Android checks remain open.

These use staged scenarios. Manual navigation from victories to chests, hardware controllers and a collection-heavy spending run remain unverified.

## Verification history

- v1.29 compared all 14 pre-evolution levels against v1.28 and levels 15–100 against the approved Rock trial. The roster checks include Puddlet’s opening damage thresholds. Staged Chromium tests replayed 162 fixed-strategy battles per build on v1.28 and v1.29, with reload and Atlas checks. Full campaign balance remains unverified.

- v1.28 keeps route levels fixed and increases trainer move focus and EXP per knockout. Replaying the six staged Chromium runs from tests/evidence/v125 with each of v1.27 and v1.28 reached Veyra and reloaded after victory in all 12 runs. Starter-first levels before Veyra rose from 53/53/53 to 57/58/58. Rotation changed from 47/52/50 to 56/56/53. Rotated reserves reached 12–21 in v1.28. Watch late-game difficulty and the reserve gap. These runs use the same starting seeds, but battle outcomes change later random draws. They do not isolate the effect of the EXP bonus.

- v1.25 widens three optional habitats and adds trainer hints. The same route replayed across 20,000 seed pairs per area found Zippit 617 → 1,445 times, Magnip 343 → 1,735 and Flickit 318 → 1,624. `node tests/roster.cjs` checks encounter-free exits after trainers move and adding `--discovery` replays the new segments. Keep the updated briar, grotto and vault tiles when comparing the external editor.
- v1.25 staged Chromium runs compared starter-first and regular three-member rotation after training two early catches. Before Veyra, starters reached 53/53/53 with starter-first play and 46/52/52 with rotation (Fire/Water/Grass). Reserves reached 12–34 with rotation. Fainting can leave weaker leads behind. Review participation and catch-up options before considering a global XP cut. Movement within wilderness areas, encounters, battles and saves used game code. Town transfers, healing stops and menus were automated. No controller or manual end-to-end run.
- v1.24 extends the exploration test to check exact one-time bonuses, failed saves and wallet persistence. Check the impact of the extra 350 Glimmer in the campaign.
- v1.23 adds `python tests/exploration.py http://127.0.0.1:8741` for staged chest locks, both Brenna orders, save failure, teaching, reload and Electric battles. Camera checks moved the ridge chest to (27,13) and the lake chest to (26,10) to avoid wall occlusion. Roster tests compare base damage against equal-level Ripplet with 16 IVs and zero training. Check the complete route and controller hardware separately.
- v1.22 passed roster, Atlas and Sigil tests, staged reload and Cairn Crash in Chromium. At unlock, each new attack beat the same family’s best Normal base damage against Mosscub (Wind) or Cindernewt (Rock) while trailing Gustling or Pebblit at 16 IVs without training. Tunnel Break went from power 28 to 25 to keep that margin. No full campaign run.
- v1.21 tested roster, Chromium Atlas and Sigils at 375 and 1280 px. Run `python tests/expansion.py http://127.0.0.1:8741` for staged reload, new models, effects and Tail Circuit. At level 24 with 16 IVs and no training, best natural elemental base damage against Mosscub was 30.8 for Cantowl and 39.3 for Gustling. Against Ripplet, Voltail reached 46.5 versus Zapmoth’s 35.5. Full campaign and controller checks remain open.
- v1.20 tested roster and Atlas plus staged Chromium gym flags, collection, compatibility, move replacement, reload and Steam Burst in battle at 375 and 1280 px. Run `python tests/sigils.py http://localhost:8741/index.html` against a locally served build. Full campaign and long-term economy remain untested.

- v1.19 verified moderate IV scaling over 204,800 level, IV and training combinations. Checked first-gym damage examples, Speed order, team and stored HP conversion, isolated save and reload, and Atlas controls at 375 and 1280 pixels. Full campaign balance and physical controller play remain untested.

- v1.18 checked all 187 IV totals, hidden guarantee boundaries, replay and six-perfect Common fixtures. Chromium simulations exercised Team and Mage Portal, reload and prior-slot preservation at 375 and 1280 px. No full campaign or physical controller test.

- v1.17 compared 3,800 family and level combinations with v1.16. Levels 1–10 and all HP values match. Checked 52 evolution boundaries and all level-100 stat targets. Combat playtesting and the separate editor remain outstanding.

- v1.16 checked the four revised Normal families at their evolution boundaries, stat growth to level 100, all 90 portraits and starter-independent seeded encounters. The separate editor still needs the current pools.
- v1.15 verified tier totals, growth through level 100, move schedules, habitats and matching-type resistance with `node tests/roster.cjs`. Rendered all 94 portrait crops. Simulated Team reordering, empty slots, battle controls, saves and controller startup. Physical devices and browser layout remain unverified. The separate editor still needs the five changed encounter pools.
- v1.14 compared 19 map layers against v1.13. The 14 maps with ground flowers went from 1,119 to 1,007 blooms in total. Each removed the nearest whole number to 10%. Verified tile grids, prop counts and surviving flower positions and colors. Compared Willowmere renders and simulated startup, new game, previous slot preservation and resume with keyboard, touch and both controller layouts.

- v1.13 ran simulated keyboard, touch and standard controller startup, new-game reset and save checks. Tested both ferry routes through the lantern ending, the eight guard rows including outer edges, all four springs, mid-quest reload, blackout recovery and Iris before and after defeat. Compared nine Silverwake animation frames. Combat progression tests used accelerated knockouts and skipped EXP timing. Full difficulty, physical controls and standalone editor parity remain unverified.

- v1.12 tested all three springs for adjacent action, reversal, completed and repeat visits, fainted party members, reload and exact blackout return. Rechecked all five mandatory crossings, fresh launch and simulated controllers. Eight of nine scripted all-trainer campaign runs reached the final bell. One lost at Scout Pim. The external editor template still needs the walk-on behavior.

- v1.11 checked both directions for all trainer flag combinations across the forest and three cave maps. Inspected crossing renders, saved spring healing, reload and recovery. Simulated both controller layouts. Eight of nine all-trainer solo runs with purchases completed the bell quest. In 150 direct solo attempts with two potions per fight and three tries, 28 reached Jasper at median level 16 and none defeated him. No balance rules changed. Standalone editor exports still need the revised rows, trainer positions and spring rendering.

- v1.10 checked reachability across 11 wild maps, defeated trainer dialogue, both springs and cliff prizes. Simulated all 21 new trainers with instant knockouts to verify their 43 opponents and one-time payouts. Checked pool limits before and after the bell quest, all eight new forms in eight directions in both rendering modes, base growth through 100, seeded appearances, capture and save data. Simulated fresh launch and controller input. Full campaign balance and the separate editor’s new roster remain unverified.

- v1.9 simulated 100,000 entry and 100,000 continuing checks each on Mosspath, Shale Ridge, Sunset Ascent and the three cave maps. Compared 1,000 rolls across all three starters. Tested migration, safe steps, reversal, a miss, battle reload with matching IVs, Vesperyn eligibility, fresh campaign and reset with simulated controller input. The standalone editor export still needs verification against v1.9.

- v1.8 simulated every item price, insufficient balances, one affordable item, four Orbs for 100 Glimmer, a 99-item purchase, cancel, a balance change, save failure and reload. Tested keyboard, simulated touch controls and both standard gamepad layouts. No physical controller or browser playthrough this release.

- v1.7 inspected all five clinic renders, compared a house render with v1.6 and simulated counter, shop and portal interactions. Verified overflow capture, storage transfers, save and reload, fresh launch and preservation of the v1.6 save. No physical controller or browser playthrough this release.

- v1.6 simulated five clinic portals, healing and shop access, a guaranteed seventh catch of Vesperyn, inspection, full-team swap, deposit, cross-town withdrawal, page navigation, save failure, last healthy teammate protection and reload. Checked rendered portal art and simulated opening controls. No physical controller or browser playthrough this release.

- v1.5 simulated both directions from the Fen to Blackglass Reach, spring recovery after a knockout, both treasures, wild and Sil battle entry, four interiors, clinic shop, summit save and reload, and fresh start with earlier saves present. Inspected canvas renders and the world map. No physical controller or browser playthrough this release.

- v1.4 simulated all three visual selections, checked rendered frames on both sides of the midpoint and confirmed a 1000 ms transition without combat rolls or early actions. Simulated trainer and wild encounters, switches, knockouts, reduced motion, fresh start, resume and previous save preservation. Controller checks used simulated input.

- v1.3 simulated wild and trainer openings, trainer replacements, manual and forced switches with stubbed damage and EXP, reduced motion, and controller input. Checked palette coverage for all families, rendered Vesperyn opposite Embercub, and verified fresh launch, resume and preservation of the v1.2 save. Physical devices remain untested.

- v1.2 simulated both Keeper choices, confirmation and back, saved intro and outdoor resume, starter selection, campaign reset, keyboard, taps and standard gamepad layouts. Checked the Keeper screen and Willowmere render.
- v1.1 tested 705 tree approaches across the world, reached the southeast trees from home and verified that Scout Pim still gates Mosspath.
- v1.0 (previously v100) simulated first launch without a warning, confirmation and cancellation with a save, and Continue using keyboard and standard gamepads.

- v99 simulated keyboard and standard gamepad controls. Tested no-save launch, both reset paths, cancellation, settings navigation, return to indoor and outdoor tiles, and mid-intro resume. Browser layout, audio output and physical devices still need a live check.

- v98 simulated all 44 evolution transitions and checked all 73 models across eight angles in portrait and battle modes. A physical-device playthrough of the new reveal remains open.

- v97 simulated movement checks passed for 611 approaches across 209 rear tree tiles. Willowmere and Mosspath were visually inspected. Recheck after editing the maps or collision code.
- Earlier checks covered 20 rear building rows, 21 home entry and exit pairs, and 16 ground flower tiles. These counts describe the tested maps.
- Standard PlayStation and Xbox mappings passed simulated input checks. A player confirmed a physical controller worked. The hardware model was not recorded.

## Playtest checklist

Repeat the relevant checks for each release. Record build, platform, result and unresolved issues. No session should infer a completed playthrough from a source review.

- [ ] Start with an older build's save present. Verify a fresh opening, then same-build resume. Test denied storage, competing tabs, hidden-tab saves, page exit, developer isolation and New game cancellation.
- [ ] Reload in a house, during a fight, while learning a move, after victory and after a blackout. Verify inventory, HP, position, party order and story rewards.
- [ ] Play the lantern quest with each starter. Check defeated trainers, the north gate, cave progression, the ferry, the three gyms and the bell. Walk the main road to every door.
- [ ] Check the south border, Scout Pim, ground flowers, tree rows, eaves, solid props and clinic counters. Test both directions and inspect the scene during movement.
- [ ] Exercise keyboard, touch and both controller layouts. Test a held direction, quick reversal, disconnect, menu selection, reduced motion and full screen.
- [ ] Verify solo and shared EXP, a fainted participant, a switch, a capture at party capacity, a missed move and a Speed tie.
- [ ] Listen through town, building, gym, battle and restored-region transitions. Check muting and player faint sounds.
- [ ] Recheck high-level balance at levels 65 and 100 with trained parties. Earlier untrained simulations fell below the 57–63% player win target. Record assumptions and repeat trials before tuning.

## Expansion

The next Electric design is Shocktail, based on the owner’s card. Preserve its low yellow body, narrow snout, black lightning stripe, fan of dark quills, blue sparks and forked bolt tail. The isolated prototype explores a single-form Rare mixed attacker with Quill Tap, Blue Arc, Bristle Rush and Forked Thunder. Its trial starter gift and Mosspath encounter are for testing only. Review the role, evolution, regional ID and habitat before adding it to the live roster.

Reserve RT 10 for the next route. Update the world map, encounter pools and editor together once its design is approved.
