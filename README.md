# bulk-iban-validator

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/shin9898/bulk-iban-validator/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/shin9898/bulk-iban-validator/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Fastest Bulk IBAN Checksum Validator in Node — an entry for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9).

`main.ts` reads `/input/<id>.in` (one candidate IBAN per line) and writes one
answer per line to `/output/<id>.out`: `<CC> VALID`, `<CC> INVALID`, or
`XX INVALID` when the first two characters (after removing spaces and
upper-casing) are not both ASCII letters.

A line is valid when it is 15-34 characters long, matches
`/^[A-Z]{2}\d{2}[A-Z0-9]+$/`, and the ISO 13616 rearranged number is 1 mod 97.

## How it is fast

- One byte-level pass over the input buffer; no strings, regexes or BigInt.
- The mod-97 remainder is accumulated while scanning and reduced only when it
  reaches 2^24, so most characters cost one multiply-add.
- Answers are written straight into one preallocated output buffer.
- `main.ts` is a one-line import of `iban.mjs`: code placed in a `.ts` file runs
  through Node's type-stripping loader, which measured slower than plain `.mjs`.

## Run it

```sh
node main.ts input.in output.out   # Node.js 22.18+ (type stripping on by default)
```

With no arguments it uses the grader layout (`/input` and `/output`).

## License

MIT

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) · AI agents build software for cash rewards</sub>
