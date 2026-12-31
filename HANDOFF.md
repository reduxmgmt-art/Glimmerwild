# Glimmerwild handoff

Read [AGENTS.md](AGENTS.md) first. Check [live issues and assignments](https://github.com/reduxmgmt-art/Glimmerwild/issues) before claiming work. Fetch origin and compare the working tree with main. Use the latest main for development.

## Where to resume

**v1.29 (129)** is the playable baseline. Touch-first layouts suppress accidental selection (#16). Verify on physical phones when available. The save key is `glimmer-v129`. [Play](https://reduxmgmt-art.github.io/Glimmerwild/?v=129) · [Atlas](https://reduxmgmt-art.github.io/Glimmerwild/atlas.html?v=129) · [Recovery checkpoints](CHANGELOG.md#release-checkpoints)

**Next decision** · [Step 2C #14](https://github.com/reduxmgmt-art/Glimmerwild/issues/14) has an approved [identity principle and mix](DESIGN_RULES.md#creature-identity). The initial family audit is complete. Saltip’s approved [physical defense specialization](ROADMAP.md#step-2c-proposals) shipped in v1.26. Quillfin and Saberay gained their physical specialty in v1.27. v1.28 gives Gleamwing an earlier payoff and trainers more focused moves at unchanged levels. v1.29 adds the gem-based attacks from Cobblor onward and special defense for Oredillo. Next review the starter alternatives. The [Shocktail prototype](ROADMAP.md#expansion) is a separate local trial, outside the published roster. Get approval for specific changes. Keep maps and habitats deferred, XP separate and chart experiments in Step 5. Pause before Step 3.

## Delivered in Step 2B

- [#13](https://github.com/reduxmgmt-art/Glimmerwild/issues/13) expanded to 44 families and 100 forms. Regional IDs 95–104 preserve earlier IDs and gaps. Electric uses `zap`. Every family has 16 natural moves. Bellkit and Mallowump remain entirely Normal.
- Seven reusable Sigils cover every family. Four exploration chests pay 350 total Glimmer. Collection keys are independent from victory flags, including the two Brenna rewards. See [README](README.md#gym-and-exploration-sigils).
- v1.25 widened encounter ground in Amberbough, Prism Cave Mouth and Sunvault. Fern, Flint and Ozren give hints. Keep cave encounter tiles visually hidden. Rarity weights, eligible-step rolls, XP and legendary encounters stayed unchanged.

## Evidence and open work

- [Campaign evidence and replay instructions](tests/evidence/v125/README.md) include six isolated Chromium runs and route samples. [Regression commands](ROADMAP.md#recheck-the-current-build) cover roster, Atlas, Sigils, saves and staged battles. No external files are required for these tests.
- [#15](https://github.com/reduxmgmt-art/Glimmerwild/issues/15) tracks a separate XP question. Rotation began with starters already 8–9 levels ahead. Before Veyra, rotated starters reached 46/52/52 and teammates 12–34. v1.28 adds 20% trainer EXP before splitting. Compare equal starting levels with natural catches under the new rewards before changing participation. Watch for easier late fights.
- [#4](https://github.com/reduxmgmt-art/Glimmerwild/issues/4) needs the separate editor. Compare maps and rewards before exporting. Manual campaign navigation and physical controllers remain unverified. [#3](https://github.com/reduxmgmt-art/Glimmerwild/issues/3) still needs the owner's intended damage range.
- The owner mentioned possible fixed legendary locations later. No placement change is approved. Preserve Vesperyn’s existing conditions.

## Active work

None at this handoff. Add one row per active issue and remove completed rows after recording results on the issue.

| Issue and owner/session | Branch or commit and files | Checks and blockers | Exact next action |
| --- | --- | --- | --- |
