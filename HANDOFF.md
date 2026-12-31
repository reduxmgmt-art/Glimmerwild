# Glimmerwild handoff

Read [AGENTS.md](AGENTS.md) first. Check [current issues and assignments](https://github.com/reduxmgmt-art/Glimmerwild/issues) before claiming work.

## Last session

- **Build** — v1.20 (120). Step 2A [#12](https://github.com/reduxmgmt-art/Glimmerwild/issues/12) adds gym Sigils, bonus Glimmer, battle type symbols and Atlas compatibility.
- **Release** — [Game commit 97e95e9](https://github.com/reduxmgmt-art/Glimmerwild/commit/97e95e9) and checkpoint manifest `2ab2319`. Later documentation commits keep build 120. The save key is `glimmer-v120`. Earlier slots remain separate.
- **Checks** — See [verification history](ROADMAP.md#verification-history). The separate editor still needs review.
- **Next action** — Wait for owner approval of [Step 2B #13](https://github.com/reduxmgmt-art/Glimmerwild/issues/13) under [#7](https://github.com/reduxmgmt-art/Glimmerwild/issues/7). Add dedicated pure Electric and modestly expand Normal. Review Sigil access and specialist damage before 2C creature specialization. Keep chart experiments separate.
- **Open decisions** — [#3](https://github.com/reduxmgmt-art/Glimmerwild/issues/3) needs the owner's intended damage range before adjusting rolls. [#4](https://github.com/reduxmgmt-art/Glimmerwild/issues/4) requires the separate editor for comparison.

## Resume Step 2B

Read the [v1.19 audit](https://github.com/reduxmgmt-art/Glimmerwild/issues/11#issuecomment-8241864384) as historical evidence. Its proposed Static Cinder was superseded by Steam Burst. Review the [current rewards](ROADMAP.md#combat-roadmap--epic-7) and [Atlas](https://reduxmgmt-art.github.io/Glimmerwild/atlas.html) before proposing families. The roster is still 38 families and 90 forms. No target count, species names or encounter locations were approved.

Keep the five implementation rules in MASTER_PROMPT.md. Preserve existing IDs and gaps. Check roster assumptions in `tests/roster.cjs` and `tests/atlas.py`. The Atlas extracts source sections from `index.html`, so verify extraction after edits. No work on 2C or Steps 3–5 has started.

## Active work

None at this handoff. Add one row per active issue and remove completed rows after recording results on the issue.

| Issue and owner/session | Branch or commit and files | Checks and blockers | Exact next action |
| --- | --- | --- | --- |
