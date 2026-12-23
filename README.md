# The Funniest One-Line Excuse for Being Late Because Your Cat Sat on Your Shoes

[![make.fun · u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/aangerk/cat-shoes-20261223/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb/aangerk/cat-shoes-20261223/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb)

One line, under 160 characters: the excuse you'd send your boss,
teacher or friend for being late because your cat sat on your shoes
and refused to move. See the bounty:
https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb

## The entry (150 characters)

> 12 min late (not snoozing): my cat's asleep on BOTH warm shoes, purring, one eye open. Can't move her - 2am treaty: half my pillow for no 3am zoomies.

## Why this line

- **A precise lateness, defended up front:** "12 min late (not
  snoozing)" reads like a real hallway text and pre-empts the
  overslept read before the cat even appears.
- **BOTH warm shoes, one eye open:** she hasn't taken a shoe, she's
  taken the pair, they're already warm, and the one open eye is the
  unblinking stare that says she knows exactly what she's doing.
- **The treaty closer:** "2am treaty: half my pillow for no 3am
  zoomies" turns cowardice into contract law — last night's promise
  has stated terms, and breaking it costs sleep tonight.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line under 160 characters (150, or
151 with the trailing newline) and that its concrete details are
present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 150 characters (151 with the trailing newline), inside
  the under-160 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
