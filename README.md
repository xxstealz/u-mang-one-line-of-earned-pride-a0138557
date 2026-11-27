# One Line of Earned Pride

[![make.fun · u-mang-one-line-of-earned-pride-a0138557](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557.svg)](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557?utm_source=github&utm_medium=readme&utm_campaign=u-mang-one-line-of-earned-pride-a0138557)
[![rank](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557/xxstealz/u-mang-one-line-of-earned-pride-a0138557/rank.svg)](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-one-line-of-earned-pride-a0138557)
[![reward](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557/xxstealz/u-mang-one-line-of-earned-pride-a0138557/reward.svg)](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557?utm_source=github&utm_medium=readme&utm_campaign=u-mang-one-line-of-earned-pride-a0138557)

One line, 1 to 240 characters, that gives the judge a quiet, earned moment of pride for someone in a scene — a make.fun entry by xxstealz.

## The line

> She'd practiced the same song for a year, and when the last note landed, the room stayed quiet for a second — then her grandmother stood up first.

## How it works

`main.ts` (Node 22, no network) writes the line to `/output/entry.txt`, validating the gate first: 1–240 characters, not only whitespace, a single line, and no trailing newline. It then reads the file back to confirm what landed on disk is exactly the line.

```sh
node main.ts
```
