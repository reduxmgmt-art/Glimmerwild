# Glimmerwild handoff

Read [AGENTS.md](AGENTS.md) first. Check [live issues and assignments](https://github.com/reduxmgmt-art/Glimmerwild/issues) before claiming work. Fetch origin and compare the working tree with main. Use the latest main for development.

## Where to resume

**v1.25 (125)** is the playable baseline. [Game commit 9746f58](https://github.com/reduxmgmt-art/Glimmerwild/commit/9746f589ec8fc3a6276896ae825fe5b49e1c80ee) and checkpoint manifest `870b3e7` precede the session documentation. The save key is `glimmer-v125`. [Play](https://reduxmgmt-art.github.io/Glimmerwild/?v=125) · [Atlas](https://reduxmgmt-art.github.io/Glimmerwild/atlas.html?v=125) · [Recovery checkpoints](CHANGELOG.md#release-checkpoints)

**Next decision** · [Step 2C #14](https://github.com/reduxmgmt-art/Glimmerwild/issues/14) has an approved [identity principle and mix](DESIGN_RULES.md#creature-identity). The initial family audit is complete. Review the [Saltip candidate](ROADMAP.md#step-2c-proposals) before touching gameplay, then consider Quillfin and Glowfly. Only the Saltip growth and damage calculations have been tried for the proposed change. No playable changes or battle tests yet. Keep maps and habitats deferred, XP separate and chart experiments in Step 5. Pause before Step 3.

## Delivered in Step 2B

- [#13](https://github.com/reduxmgmt-art/Glimmerwild/issues/13) expanded to 44 families and 100 forms. Regional IDs 95–104 preserve earlier IDs and gaps. Electric uses `zap`. Every family has 16 natural moves. Bellkit and Mallowump remain entirely Normal.
- Seven reusable Sigils cover every family. Four exploration chests pay 350 total Glimmer. Collection keys are independent from victory flags, including the two Brenna rewards. See [README](README.md#gym-and-exploration-sigils).
- v1.25 widened encounter ground in Amberbough, Prism Cave Mouth and Sunvault. Fern, Flint and Ozren give hints. Keep cave encounter tiles visually hidden. Rarity weights, eligible-step rolls, XP and legendary encounters stayed unchanged.

## Evidence and open work

- [Campaign evidence and replay instructions](tests/evidence/v125/README.md) include six isolated Chromium runs and route samples. [Regression commands](ROADMAP.md#recheck-the-current-build) cover roster, Atlas, Sigils, saves and staged battles. No external files are required for these tests.
- [#15](https://github.com/reduxmgmt-art/Glimmerwild/issues/15) tracks a separate XP question. Rotation began with starters already 8–9 levels ahead. Before Veyra, rotated starters reached 46/52/52 and teammates 12–34. Compare equal starting levels before proposing a change. No XP adjustment approved.
- [#4](https://github.com/reduxmgmt-art/Glimmerwild/issues/4) needs the separate editor. Compare maps and rewards before exporting. Manual campaign navigation and physical controllers remain unverified. [#3](https://github.com/reduxmgmt-art/Glimmerwild/issues/3) still needs the owner's intended damage range.
- The owner mentioned possible fixed legendary locations later. No placement change is approved. Preserve Vesperyn’s existing conditions.

## Active work

None at this handoff. Add one row per active issue and remove completed rows after recording results on the issue.

| Issue and owner/session | Branch or commit and files | Checks and blockers | Exact next action |
| --- | --- | --- | --- |
