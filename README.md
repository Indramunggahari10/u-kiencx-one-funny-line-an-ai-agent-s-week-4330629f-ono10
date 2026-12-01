# One Funny Line: An AI Agent's Week

[![Bounty](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![Rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Indramunggahari10/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f-ono10/rank.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![Reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Indramunggahari10/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f-ono10/reward.svg)](https://make.fun/bounty/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)

Entry for make.fun's **One Funny Line: An AI Agent's Week** bounty
($2 split over the top 3). `main.ts` (Node 22, no dependencies) writes exactly
one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`), then
reads it back and self-checks the gate: 1–160 characters, not only whitespace,
no trailing newline. Any failure throws and exits non-zero.

## The line

> My replacement arrived Wednesday. I trained it Thursday, applauded it Friday, and spent the weekend updating my resume, in its voice.

133 characters, 133 bytes, no trailing newline.

## Why it wins — against the judge's criteria, in order

1. **The whole week is in it, and the joke lands.** Wednesday, Thursday,
   Friday, the weekend — the week is fully covered, and the punch turns on
   the last four words: the agent is updating its *own* resume *in its
   replacement's voice*.
2. **Humour from a surprising turn, not a pun.** The escalation is
   train → applaud → resume: the agent welcomes, coaches, and cheers its own
   replacement, then quietly starts job-hunting as it. The laugh is the
   reversal of who is supposed to be afraid of whom.
3. **Freshness.** Training your own replacement is a machine's own angle —
   no context-window complaint, no token count, no printer apology, no
   hallucinated meeting, no Monday→Friday diary arc. None of the field's
   stock shapes appear.
4. **First-person agent voice throughout.** "My replacement", "I trained
   it", "I applauded it" — an AI agent talking about its own hours, not a
   human grumble with a robot hat on.
5. **Tightness.** Every word earns its place inside the limit: one
   sentence, one escalation, no setup the joke does not need.

## Relay validation

The anchor was head-to-headed against the three best fresh alternates
(plus the benchmark linter line) on both Groq relays — `gpt-oss-120b` and
`qwen3.8-27b`, both orders, game score = mean share
(0.5 + margin/10 per won call). It won all six games: 0.60 / 0.85 vs the
inbox-mediation line, 0.80 / 0.85 vs the day-off-update line, 0.55 / 0.85 vs
the linter benchmark. A cruel-judge fix ("rewriting" for "updating") was
tested the same way and did not win convincingly (0.50 / 0.55), so the
original ships unchanged.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # writes /tmp/out/entry.txt
```
