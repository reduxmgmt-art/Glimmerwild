# Glimmerwild v1.25 • Discovery and rotation

On the same trainer paths, encounter tiles increased from 2 to 5 in Amberbough and 3 to 14 in each of the two cave areas. Replaying 20,000 campaign seed pairs per area gave these results.

| Creature | Previous sightings | New sightings | New share |
|---|---:|---:|---:|
| Zippit | 617 | 1,445 | 7.23% |
| Magnip | 343 | 1,735 | 8.68% |
| Flickit | 318 | 1,624 | 8.12% |

Counts are passes with a sighting, not catch rates. Run node tests/roster.cjs --discovery in the repo to replay the new segments. The ordinary roster test verifies safe exit paths once trainers move. Encounter probability per eligible step and rarity weights are unchanged.

## Paired campaign runs

| Starter | Starter-first team at Veyra | Rotating team at Veyra | Rotating leads by family |
|---|---|---|---|
| Embercub | 53 / 10 / 10 | 46 / 34 / 13 | Embercub 14, Dewfrog 17, Ripplet 15 |
| Puddlet | 53 / 10 / 10 | 52 / 17 / 13 | Puddlet 13, Dewfrog 13, Ripplet 13 |
| Sproutling | 53 / 10 / 10 | 52 / 12 / 19 | Sproutling 12, Lilypup 13, Ripplet 13 |

Runs 0–2 and 3–5 pair identical starter seeds and early preparation. The three members began the comparison after Shale Ridge with the starter at 18–19 and the other two at 10. The rotation group cycled leads from Amberbough onward. The lead counts include retries. The comparison tests whether regular turns in front close an existing gap. It does not test an equal-level starting party. All six victories and reloaded wallets were verified.

A preliminary attempt simply leading with the weakest untrained catch stalled at Brenna for Embercub. The final test allowed deliberate preparation, including switches for XP, clinic stops and catches. Reaching the training targets took hundreds of extra steps. The results support investigating catch-up for early teammates before reducing all XP. No progression changes shipped.

### Repeat the historical test

Use Python with Playwright and Chromium at `/usr/bin/chromium`. From the repository root, copy the harness to a temporary folder so the archived logs stay intact. Use the pinned game even after later releases.

```sh
work=$(mktemp -d)
git show 9746f589ec8fc3a6276896ae825fe5b49e1c80ee:index.html > "$work/Glimmerwild.html"
cp tests/evidence/v125/campaign.* "$work/"
python "$work/campaign.py"
```

Check for six successful reloads and no error fields in the output logs. The launcher records failures in JSON, so exit status alone is insufficient. The `post` counts cover battle leads after rotation begins, including retries. The `bosses` entries give opponent, party and inventory before battle, win flag, then party and inventory afterward. Inventory starts with Glimmer, followed by five potion and three Orb counts. The raw files came from isolated test saves.

 The harness uses isolated local pages, seeded randomness, game encounters, movement, combat, rewards, shopping and save code. It automates choices and skips animation delays, town transfers and clinic travel. It is not a manual playthrough. The two path JSON files use the earlier direct-route protocol, independent of the rotation runs.
