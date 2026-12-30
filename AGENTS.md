# Continuing Glimmerwild

Start with the latest numbered entry in [CHANGELOG.md](CHANGELOG.md). Compare it with `buildVersion` in [index.html](index.html) and the current GitHub main branch. Read [ROADMAP.md](ROADMAP.md) and the relevant sections of [MASTER_PROMPT.md](MASTER_PROMPT.md), [DESIGN_RULES.md](DESIGN_RULES.md) and [ARCHITECTURE.md](ARCHITECTURE.md) before editing.

## Coding instructions

Apply the five [code cleanliness rules](MASTER_PROMPT.md#code-cleanliness) to every coding response and change. Use data tables and palette grids with `drawSprite()`. Keep functions focused and under 40 lines. Separate logic, drawing and sound. Remove dead code and show only the changed sections with placement instructions when sharing code.

## Decide what to change

- The owner's latest request sets scope. The master prompt records the intended game. Verify shipped behavior in the playable source. Document discrepancies in the roadmap before treating a feature as delivered.
- Work from the newest verified game. Do not run old one-off HTML patchers or copy an older editor export over it. Compare incoming map edits area by area.
- Preserve existing work. Check the working tree and remote head. If they differ, compare the affected files and reconcile changes before publishing. Local and remote commit IDs can differ even when game files match.
- When asked for a test first, use a separate preview with isolated saves. Leave the live game untouched until the owner requests integration.
- Keep access limited to the owner and authorized tools operating on their behalf. Do not invite contributors, grant write access, publish credentials or include private workspace links.

## Roster changes

Only when adding creatures, review the entire roster against the existing tier budgets, rarity weights, level curves and 5–8 species per wilderness area. Adjust stats and nonlegendary habitats as needed during development. Preserve Vesperyn in Blackglass Reach with its Dawnstone restoration requirement and one-capture limit. Keep the resulting tables fixed during play and unrelated updates. Run `node tests/roster.cjs` before release.

## Release numbering

Build 100 is v1.0. Increment the minor number from 0 through 99, then increment the major number and reset the minor to 0. The order includes v1.9, v1.10 and later v1.99, v2.0. Use the integer build ID (100 × major + minor) for storage and the dotted label for releases, links and checkpoint branches.

## Complete a change

1. Keep the offline game self-contained. Run the relevant playtests in the roadmap. Record what was inspected, simulated or actually played, including anything still unverified.
2. For a new playable build, increment `buildVersion` once. Check first launch, save and reload, and preservation of the previous build’s data. Keep documentation-only changes on the current version.
3. Update the changelog for gameplay releases and review the roadmap on every change. Revise existing sections of the prompt and rules when decisions change. Update architecture when code moves. Keep the separate editor, map and encounter data aligned for affected changes. Record any outstanding synchronization work.
4. Publish approved updates to main with a normal fast-forward. Never force-push over other work. Check the Pages deployment for that commit. For a game update verify the standalone Glimmerwild.html and published index.html are the same build.
5. Keep exactly the six newest recovery checkpoints once six exist. After the game commit is live, update the table in CHANGELOG.md in a separate commit. Insert its numbered commit and ZIP links at the top and remove the oldest row. Keep the historical release notes. The checkpoint workflow uses this change to create the new release branch and retire the oldest together. Verify the six remote tips and the new game file after it runs. Do not create a seventh branch manually.
6. If rotation fails, compare the six prior commit IDs with the remote release branches. Resolve discrepancies first. Retry the workflow or run `.github/checkpoints.py` from a full checkout of the manifest commit with the authorized GitHub origin. Never delete unrelated branches, rewrite main or prune player saves.

Start a future session by stating the current build, requested change and relevant known gaps. Finish with the playable link when the game changes and a brief account of the checks performed.
