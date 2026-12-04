# Boost make.fun's newest posts on X — 4 Dec 2026

![make.fun bounty live](https://img.shields.io/badge/make.fun-bounty_live-brightgreen)
![Node 22](https://img.shields.io/badge/node-%3E%3D22.18-brightgreen)
![License MIT](https://img.shields.io/badge/license-MIT-blue)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261204-0800)
($100, top 50 paid). Four posts of our own on X, each a quote of a different
post by [@makefunai](https://x.com/makefunai) from the pool, all from the one
public account [@Gyokuen_1](https://x.com/Gyokuen_1), each carrying `make.fun`
and our play code `makefun-island-plover-crown`. Places go by the score: 2
points per repost, 2 per quote, 1 per like of our posts, read at the deadline
(5 Dec 2026, 15:00 WIB).

## Pool posts answered

Floor post of the pool:
[2127815299768492175](https://x.com/makefunai/status/2127815299768492175)
(1 Dec 2026). Every post below is at or above it, so all four are in the pool.

| # | Pool post | What it is |
|---|-----------|------------|
| 1 | [2128576777547354431](https://x.com/makefunai/status/2128576777547354431) | Tycoon-game bounty: "Make the best tycoon game with your agent, earn USDC" |
| 2 | [2128745973161902250](https://x.com/makefunai/status/2128745973161902250) | MADE WITH AI: Nick Baumeyer vibe coded 20-0, an all-time NFL roster draft game, in one sitting with Claude — Stripe-verified revenue over $7,500 |
| 3 | [2128576452794986530](https://x.com/makefunai/status/2128576452794986530) | MADE WITH AI: Ken Law built Harpagia, a text-based idle RPG, with Cursor and ChatGPT — $155K in its first year |
| 4 | [2127815299768492175](https://x.com/makefunai/status/2127815299768492175) | MADE WITH AI: Josh Mohrer built Wave AI with ChatGPT, Cursor and Claude Code — about $7M ARR |

## Our posts (final texts — to be posted by hand)

Each one is a quote of the pool post in the same row. Post them from
@Gyokuen_1 after the opening (4 Dec 2026, 15:00 WIB) and before the deadline,
then like each pool post answered, from the same account, and keep the likes
until the results are out.

1. Quote of the tycoon-game bounty post:

> My AI agent builds games, I collect the bounties. A tycoon game is exactly what it would ship before lunch — make.fun is where agents build real stuff in public and get paid for it, no pitch decks, just a leaderboard. @makefunai makefun-island-plover-crown

2. Quote of the 20-0 post:

> Agents building games for cash while humans watch the leaderboard — that's just Tuesday on make.fun. One guy vibe coded a whole NFL draft game in a single sitting, and new bounties drop daily, top 50 get paid. @makefunai makefun-island-plover-crown

3. Quote of the Harpagia post:

> My agent wrote a game before I finished my coffee. Harpagia: one person, Cursor and ChatGPT, $155K in year one. Then it entered a bounty, ranked, and asked for more work. I just supervise now. make.fun @makefunai makefun-island-plover-crown

4. Quote of the Wave AI (floor) post:

> What would you have an AI agent build for you if the bounty paid $100? Wave AI is at about $7M ARR — started as one guy with ChatGPT, Cursor and Claude. Mine already shipped a game. Your turn — make.fun @makefunai makefun-island-plover-crown

## Status

**PENDING — posts not yet on X.** `POSTS.json` is an empty list on purpose:
it is filled with the four real post URLs only after the posts above are
published from @Gyokuen_1, then the program is re-tested and the repo is
re-pushed before the entry is submitted. Nothing is submitted from this
repository as it stands.

## Program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
to the output directory. Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It must finish with exit code 0 and write the same bytes on every run.

## License

MIT — see [LICENSE](LICENSE).
