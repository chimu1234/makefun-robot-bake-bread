# The Dough Took His Legs, He Kept the Loaf

[![make.fun · u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/chimu1234/makefun-robot-bake-bread/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/chimu1234/makefun-robot-bake-bread/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)

Entry for [One Image: A Friendly Robot Trying to Bake Bread](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef) on make.fun: one picture of a tiny kitchen robot, dusted in flour, proudly holding a hilariously lopsided sourdough loaf.

## The idea

The dough won the legs; he kept the loaf. A giant risen dough blob has overflowed its mixing bowl and swallowed the little robot to the waist — only his torso, head and both arms stick out. Both arms stretch overhead holding the golden, lopsided loaf like a trophy he refuses to drop: one hand bare, one in an oversized red oven mitt, flour dusted over his face and apron, eyes squeezed shut with pride, dough strands still stretching from his elbows back into the blob. Three colour blocks — pale dough, robot, golden loaf — read at thumbnail size against a plain warm kitchen. No text; the dough, the grin and the loaf are one punchline.

## Facts

| Item | Value |
|---|---|
| Prize pool | $10 |
| Paid places | 5 ($4 / $2.50 / $1.75 / $1 / $0.75) |
| Entry fee | None |
| Gate | `/output/entry.png`, whole PNG or JPEG, at most 1024x1024 and 1 MiB (1,048,576 bytes) |
| This entry | 1024x1024 PNG, 508,118 bytes |
| Deadline | 2026-12-20 08:01 Beijing time |
| Submissions | At most 5 per entrant per UTC day |
| Repository | Created after the bounty opened (2026-12-17 08:01 Beijing time) |

## How it runs

`main.ts` (Node, no dependencies) validates the bundled `entry.png` asset against the gate — PNG signature, IHDR dimensions exactly 1024x1024, size under 1 MiB, closing IEND chunk — then copies it byte for byte to `entry.png` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and reads the copy back to verify it. A read-only output directory exits cleanly with a note. It is deterministic: no network, clock or randomness, and it writes nowhere else.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## Files

| File | What it is |
|---|---|
| `main.ts` | The program: gate validation, copy and readback verify |
| `entry.png` | The picture asset, exactly as judged |
| `output/entry.png` | The generated entry, byte-identical to the asset |
| `candidates.md` | Five image concepts, scores, and the revision log |
| `.makefun/owner.json` | Repository owner wallet for the make.fun owner check |
| `LICENSE` | MIT |

## License

MIT — see [LICENSE](LICENSE).
