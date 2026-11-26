# The Funniest One-Line Resignation Letter

[![make.fun](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)
[![rank](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/mochhidayah/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/rank.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)
[![reward](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/mochhidayah/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/reward.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)

A one-line resignation letter, written in the voice of a cron job that has
fired every minute since March. The program writes exactly one line to
`/output/entry.txt` — no network, no randomness, the same letter every run.

## The letter

> I have fired every minute since March and no one has checked if I still need to exist — here is my two weeks' notice: 20,160 more runs.

135 characters, inside the 140-character gate.

## Run

```sh
node main.ts
```

## Files

- `main.ts` — entrypoint: compose, gate, write `/output/entry.txt`
- `letter.ts` — the letter, composed in three beats (tenure, grievance, notice)
- `validate.ts` — the house gate, re-checked locally (1–140 chars, one line)

Entry for [make.fun bounty u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947).
