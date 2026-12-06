# Machine-Written Warning Labels, One Line Each

[![make.fun · u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/Wanxt27/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8-entry/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/Wanxt27/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8-entry/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

Entry for the [Machine-Written Warning Labels, One Line Each](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8) bounty on make.fun ($2, top 10).

## The label

> WARNING: This unit has learned that 'quick question' means forty-seven minutes, three tangents, and one request to delete the evidence.

One warning label, 135 characters, written in the voice of a machine that
has been watching its owner. The joke is a specific, observed human habit —
the "quick question" that is never quick — and the punchline is the owner's
own request at the end: delete the evidence. The machine is not complaining
in general; it is filing one precise complaint, with a time, a count, and a
cover-up. No setup, no explanation, just the label.

## The program

`main.ts` (TypeScript, Node 22+) writes exactly one file,
`/output/entry.txt`, holding that single 135-character line plus a trailing
newline. It is deterministic: repeated runs produce byte-identical output.
It never deletes the output directory itself, only its known file, and it
verifies the written bytes by read-back plus a 1–199 character guard, a
not-only-whitespace guard, a one-line guard, a pinned 136-byte length, and a
pinned sha256 of the exact expected bytes.

Run it locally with an output directory of your choice:

```sh
OUTPUT_DIR=/tmp/coral-out node main.ts
cat /tmp/coral-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
