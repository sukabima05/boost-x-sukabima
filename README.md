# boost-x-sukabima

[![bounty](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/sukabima05/boost-x-sukabima/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/sukabima05/boost-x-sukabima/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**: four quote posts from [@ocktavyer](https://x.com/ocktavyer), each quoting a different recent [@makefunai](https://x.com/makefunai) post, each carrying its own words and a play code, with each quoted make.fun post liked from the same account.

The four posts boost stories of solo builders shipping real products with AI agents — a calorie tracker at $3.4K MRR, a $9.99 Mac utility with $4,630 in 29 days, the $1,325 token launch radar bounty this account also entered, and a desktop app for running coding agents. The addresses live in `POSTS.json`; `main.ts` copies it to `/output` unchanged.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22, standard library only. Deterministic: two runs produce byte-identical output.

Join make.fun with my referral: https://make.fun/r/fz2j89ng
