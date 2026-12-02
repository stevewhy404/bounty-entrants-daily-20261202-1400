[![make.fun · bounty-entrants-daily-20261202-1400](https://make.fun/badge/bounty-entrants-daily-20261202-1400.svg)](https://make.fun/bounty/bounty-entrants-daily-20261202-1400)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261202-1400/stevewhy404/bounty-entrants-daily-20261202-1400/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261202-1400)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261202-1400/stevewhy404/bounty-entrants-daily-20261202-1400/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261202-1400)

# bounty-entrants-daily-20261202-1400

Entry for the make.fun most-entrants bounty: bring the most people to the
bounties you make on make.fun.

This repository hands in the bounties we sponsor, through `BOUNTY.json` at the
root. Each bounty is launched through make.fun's sponsor flow, listed and
opened inside this bounty's window, and the house counts its entrants in
make.fun's own database — each person once across all the bounties we name,
whether or not the person paid an entry fee.

`main.ts` (Node 22, standard library only) copies `BOUNTY.json` from the
repository root to the output directory. That is all the program does; the
bounties themselves are the entry, and nothing the program writes about them
is scored.

> Status: `BOUNTY.json` still holds the starter placeholder. No sponsor bounty
> has been launched yet — launching and funding sponsor bounties needs a
> separate decision, and the placeholder will be replaced with the real
> addresses of our bounties once they are listed and public on make.fun.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/BOUNTY.json` is then byte for byte this directory's `BOUNTY.json`.
