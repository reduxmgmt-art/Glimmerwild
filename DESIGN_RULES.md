# Design rules

These decisions explain the player experience. [MASTER_PROMPT.md](MASTER_PROMPT.md) contains the complete design targets. [ROADMAP.md](ROADMAP.md) separates open requirements from shipped behavior.

## The Broken Light

After Gym 3, ring the Moon Chime in Vesperfall. The light breaks. Use the original dark lighting everywhere except ruined Willowmere. Preserve earlier victories, open gates and ferry access. Open Vesperfall Pier south of the bell at that moment and keep it open after restoration. Use the original Silverwake crossing to Dawnharbor. Walk home through Prism Cave and Amberbough. Keep the longer Saltveil route available.

Open the hidden southern passage in ruined Willowmere. Place the healing spring one square up and right of the Veiled Hall entrance. Eight uniformed Veil guards alternate left and right. Require each victory before crossing its row. Give the Dawnstone after the eighth victory. Walk back and set it in Willowmere’s original lantern to restore the world. Seal the passage and move any hall recovery point to the lantern.

Keep the routes’ current levels and EXP rules. A Veil guard challenges the player automatically across the aisle. Other trainers retain their usual interaction.

## Wilderness

Give each new route one or two new creature families and bring back familiar species where appropriate. Keep five to eight available wild families in each wilderness pool, including unlocked legendary creatures. Offer extra trainer battles beside paths. On narrow ledges, move defeated trainers clear of ladders, exits and treasure.

## World and depth

Use original gothic pixel art. Keep the Keeper’s silver hair, crimson cape and turquoise clasp distinct in the dark. Use warm windows and lanterns against cool dusk colors. Maintain sharp pixel edges, dimensional furnishings and readable roofs, doors, encounter grass and paths.

Keep the lowered, scrolling outdoor camera, its wider framing and the 0.75 pitch factor. Keep interiors dimensional. A collision fix should leave the camera, sprites and map art alone.

| Situation | Expected result |
| --- | --- |
| Healing spring | Walk onto the glowing cross to heal and set the return point without pausing. |
| Flower clump or decoration at grass level | Walk over it. Keep encounter behavior tied to the terrain. |
| Planter, barrel, crate, lantern or furniture | Keep its footprint solid. Its upper portion may cover the player passing behind. |
| Accessible building rear | Allow one extra row under the roof. Keep enclosed yards closed. Enter from below only. |
| Interior tree with a natural rear path | Allow passage behind the crown. Block crossing the trunk from either direction. No fading or shrinking near the player. |
| Tree on the outermost row or column | Keep the perimeter solid. Test adjacent trees independently for walkable ground behind them. Keep Scout Pim’s checkpoint closed until defeated. Keep Fern, Ash, Luma, Brook and Opal on mandatory crossings with a visible approach. Protect the south edge and keep roads and trainers visible. |
| Low garden wall | Block its occupied strip from both sides. Keep the rest of the tile usable. |

Check the opening route around Scout Pim after scenery changes. Preserve visibility of NPCs and the intended possibility of the player disappearing behind tall scenery.

## Opening menu

Show Continue, New Game and Settings over the moonlit village. Disable Continue until this build has a readable save. Go to Keeper selection without a reset warning if the slot is empty. For an existing save, reuse the confirmation with Keep playing selected first. Cancel returns to the title. Keep Settings within the title screen and preserve the selected sound and screen mode into play. Fade only when entering the campaign. Respect reduced motion.

## Keeper selection

Offer Boy and Girl only on New Game. Keep the Girl’s swept silver ponytail, crimson ribbon, star hairpin, turquoise clasp and gold-edged tunic. Use the same footprint, camera and progression for both. The choice is fixed upon confirmation. Never add a mid-campaign toggle.

## Controls and accessibility

| Action | Keyboard | PlayStation | Xbox |
| --- | --- | --- | --- |
| Move or navigate | Arrows or WASD | Stick or D-pad | Stick or D-pad |
| Action or confirm | Space | Cross | A |
| Back when available | Escape | Circle | B |
| Pause or resume | Enter | Options | Menu |

Keep touch and mouse controls usable. A tap moves one tile. Holding continues along the grid at 170 ms per step. Allow immediate reversal and clean turns. Stop repeated movement on blur or disconnect. Preserve reduced motion, muted startup, legible menus and keyboard focus.

## Creature identity

**Rarity determines how unusual a creature is to encounter, while identity determines why a player wants to keep it.**

Give each family a reason to stay on the team when a rarer alternative appears. Compare choices at acquisition, evolution and late game. Preserve useful common options, starter asymmetry and existing tier budgets.

Use this approximate mix across evolution families. Count each line once by its main role. Treat the percentages as long-term guidance and leave room for future additions.

| Identity | Share | Reason to keep it |
|---|---:|---|
| Versatile | 25% | Can fill several roles as the team changes. |
| Moderate specialist | 55% | Has a clear strength and a manageable weakness. |
| Extreme specialist | 15% | Excels at one job and needs teammates to cover a pronounced weakness. |
| Unique | 5% | Enables an unusual tactic that changes how the player builds a team. |

Ground special attacks in a visible feature or a specific behavior. For example, Cobblor and Monolith can focus sunlight through their forehead gem. Pebblit gains that ability only on evolution.

Prefer moderate specialization. Use extremes selectively when a distinct tactical choice justifies the tradeoff. Never force a change solely to hit a percentage.

## Creature evolution

Keep base forms recognizable. Make growth visible in the outline, proportions and colors. Check the back view and small battle sizes. Examples include Bogbaron’s flowering lily pad, Windheron’s spread wings and Pyroskink’s flame sail. Reward each evolution with a side-by-side reveal. Keep progression and stat balance independent of art changes.

## Combat and saves

- Keep route trainer levels within the local wild range. Trainers use the same family growth and moves as wild creatures. Give them an advantage through team composition and more consistent attack choices.
- Compare Attack with Defense for physical moves and Special Attack with Special Defense for special moves. Multiply both defending type factors. Speed resolves turn order and the player wins ties.
- Apply 0.6× damage when the attack type matches a defensive type, including Normal. Multiply both matches for dual types. Pounce stays at power 15 and deals 1× against elemental types.
- Show the current form’s face, name and level in every occupied Team row without slot numbers. Keep empty rows free of portraits and levels. Retain reordering, battle HP, Active, Fainted and Send out.
- Only when adding creatures, review the entire roster against the existing tier budgets, rarity weights, level curves and 5–8 species per wilderness area. Adjust stats and nonlegendary habitats as needed during development. Preserve Vesperyn in Blackglass Reach with its Dawnstone restoration requirement and one-capture limit. Keep the resulting tables fixed during play and unrelated updates. Run `node tests/roster.cjs` before release.
- Award one EXP pool per knockout. Multiply the defeated level by five for wild creatures and six for trainer creatures, including gym leaders and bosses. Only eligible participants against that opponent share it. An eligible solo fighter gets all of it. The finisher gets the first remainder point. Skip level 100 and anyone who fainted in the battle, including revived members. No EXP for fleeing or capturing.
- New builds normally start fresh. As a one-time exception, v1.9 copies an existing v1.8 campaign on the same browser and origin into an empty v1.9 slot and assigns its encounter seed. Resume it on later visits. Never erase earlier build keys to simulate a new game. Keep test and campaign progress separate. Browser saves belong to the browser and origin.

## Hidden wild encounters

Roll independently of species rarity. Standard (94%), Gifted (5%), Elite (0.9%) and Exceptional (0.1%) guarantee zero, one, two and three perfect stats respectively. Legendary wild opponents always receive three guaranteed slots. Choose distinct slots without inspecting their values. Each other slot can still roll 0–31, so Common creatures can reach six perfect stats. Leave starters, trainers and existing individuals alone.

Never signal the roll with visuals, sound, text, capture feedback or preview markers. The player discovers actual IVs by inspecting a team member or stored creature. The appraisal grade measures the total, independent of the hidden guarantee.

## IV appraisal

Approved design for [#9](https://github.com/reduxmgmt-art/Glimmerwild/issues/9). In Team and Mage Portal creature details, show the sum of the six original IVs out of 186, the grade and the number and names of stats at 31. Show all six IVs out of 31 only on the Appraisal page. Keep EVs and training calculations hidden. Use readable text alongside any icons.

| IV sum | Grade | Appraisal |
| --- | --- | --- |
| 0–74 | D | Ordinary |
| 75–109 | C | Average |
| 110–139 | B | Promising |
| 140–164 | A | Exceptional |
| 165–179 | S | Extraordinary |
| 180–185 | S+ | Near Perfect |
| 186 | ★ | Perfect |

Calculate from saved IVs on demand. Level, evolution, training, species rarity and family stat totals never change the appraisal. Keep the perfect count separate from the grade. A Common Pebblit with 31, 31, 31, 10, 24 and 25 reads “A · Exceptional · 152/186” and “3 perfect · HP, Attack, Defense”. A creature with six 30s scores S+ with zero perfect stats.

Keep the full 0–31 range available to Common creatures. Encounter bonuses are applied when wild opponents are generated. Appraisal alone never changes wild rolls, combat stats, capture rates or saves.

## Elemental coverage

Normal families may learn zero to two elemental attacks grounded in their art or lore. Reserve a third for an exceptional fit. Keep 16 natural moves.

Give each off-type move a physical explanation rooted in the creature’s biology or habitat. A Fire creature can turn moisture into steam to hit Rock while Water still resists it. Preserve a reason to field a specialist. Compare actual damage from the coverage move with a specialist’s natural attacks at the same progression point. Review both types when adding a family. Leave matchup reasoning to the player.
