# The Worst Pizza Topping

[![competition](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893.svg)](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893)
[![rank](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893/jehan771/worst-pizza-topping/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893)
[![reward](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893/jehan771/worst-pizza-topping/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893)

One funny line, under 200 characters, pitching the worst pizza topping:
a deadpan sales pitch for a Captcha Pizza — topped with nine blurry traffic
lights, one bicycle you'll never find, and a checkbox that says you're
definitely not hungry.

## How it works

`main.ts` holds the single line, asserts the kit gate (1–200 characters,
single line, not only whitespace) before writing anything, writes it to
`/output/entry.txt` with no trailing newline, then reads the file back and
fails unless the content is byte-for-byte the line.

Run with Node 22+:

```sh
node entry/main.ts
```

Deterministic: the same 148-character line every run.
