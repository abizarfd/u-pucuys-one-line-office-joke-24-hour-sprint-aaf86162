# One-Line Office Joke: 24-Hour Sprint

Entry for make.fun competition
`u-pucuys-one-line-office-joke-24-hour-sprint-aaf86162`.

`main.ts` (Node 22, stdlib only) writes one funny line about office life to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. It validates the line first (exactly one
line, 1–200 characters, not only white space), exits non-zero on any failure,
and reads the file back to verify it matches byte for byte, with no trailing
newline.

## The line

> The office plant died, so HR sent a condolence email and a link to the grief counselling portal.

## Why this line

Three candidates were judged pairwise against the judge brief (genuine office
joke first, then surprise payoff, one line, freshness, clarity):

1. "Our standup ran so long the scrum master started charging it to next sprint's velocity."
2. "The office plant died, so HR sent a condolence email and a link to the grief counselling portal."
3. "Our team-building exercise was trust falls, so now nobody trusts the intern who dropped the CFO."

The plant line won both of its pairings. Against the standup line it is
clearer to any office worker (no agile jargon) and its twist is a bigger
surprise. Against the trust-fall line it is fresher — a dead plant escalated
into corporate grief bureaucracy is a more original, more recognisable office
truth than a team-building trope, and it ends on the twist noun "portal".

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/office-joke-out node main.ts
```
