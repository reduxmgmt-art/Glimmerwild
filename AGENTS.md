# Continuing Glimmerwild

Start with the latest numbered entry in [CHANGELOG.md](CHANGELOG.md). Compare it with `buildVersion` in [index.html](index.html) and the current GitHub main branch. Read [ROADMAP.md](ROADMAP.md) and the relevant sections of [MASTER_PROMPT.md](MASTER_PROMPT.md), [DESIGN_RULES.md](DESIGN_RULES.md) and [ARCHITECTURE.md](ARCHITECTURE.md) before editing.

## Kanban and playtest feedback

Use the board columns Backlog → Ready → In progress → Testing → Done. Pull one approved, independently testable change at a time per agent. Count work awaiting your own tests toward that limit. If blocked, record the dependency and next check on the issue before switching tasks. Prioritize clearing Testing when it starts to fill up.

After each playable change, compare playtest feedback with the acceptance checks. Return failed work to In progress, record new ideas separately in Backlog, and review priorities with the owner before choosing the next change. This is a working agreement. GitHub does not enforce the limit.

## Coordinate work across sessions

Read [HANDOFF.md](HANDOFF.md) and check [live issues](https://github.com/reduxmgmt-art/Glimmerwild/issues) for owners, recent comments and pending tests. Live issues take precedence over an older snapshot. If access is unavailable, report what you could not verify.

1. Follow the owner's request. When choosing from approved work, take unassigned Ready issues in priority order. Use one priority label per issue. P0 covers release blockers or save loss, P1 high impact or blocked dependencies, P2 normal work and P3 optional polish. New reports start at P2 pending review.
2. Before editing, check for overlapping work. Assign the responsible GitHub account and leave a claim comment naming the agent, a short session nickname, scope and files. Recheck for competing claims, especially when agents share a login. Coordinate with an existing owner before taking over. Never post credentials, private links or chat history.
3. Keep exactly one Status label. Replace Backlog with Ready when approved, In progress when claimed and Testing when awaiting verification. Preserve category and priority labels. Reference the issue in commits. Record build, platform, results and remaining gaps. After verification and delivery, set Done and close the issue. On reopening, replace Done with the appropriate open stage.
4. The [sync workflow](.github/workflows/project-sync.yml) copies issue state and labels to the board. Closing sets Done. Open issues without an active stage fall back to Backlog. Board edits can be overwritten. Check Actions after changes.
5. At a pause or transfer, comment with the latest commit or branch, unfinished changes, blockers and next check. Release the assignment for pickup or arrange an explicit transfer. Return available implementation work to Ready and keep pending tests in Testing. Refresh HANDOFF.md with recoverable work and the next action. Preserve other sessions' notes. Flag any local-only work that another account cannot retrieve.

## Coding instructions

Apply the five [code cleanliness rules](MASTER_PROMPT.md#code-cleanliness) to every coding response and change. Use data tables and palette grids with `drawSprite()`. Keep functions focused and under 40 lines. Separate logic, drawing and sound. Remove dead code and show only the changed sections with placement instructions when sharing code.

## Decide what to change

- The owner's latest request sets scope. The master prompt records the intended game. Verify shipped behavior in the playable source. Document discrepancies in the roadmap before treating a feature as delivered.
- Work from the newest verified game. Do not run old one-off HTML patchers or copy an older editor export over it. Compare incoming map edits area by area.
- Preserve existing work. Check the working tree and remote head. If they differ, compare the affected files and reconcile changes before publishing. Local and remote commit IDs can differ even when game files match.
- When asked for a test first, use a separate preview with isolated saves. Leave the live game untouched until the owner requests integration.
- Keep access limited to the owner and authorized tools operating on their behalf. Do not invite contributors, grant write access, publish credentials or include private workspace links.

## Roster changes

Check [the developer atlas](atlas.html) over HTTP after roster or renderer edits. Preserve regional IDs in atlas.js and run the browser checks in tests/atlas.py.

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
