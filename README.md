# Amer Karim - Ion Tests

The qualitative tests from the Thanawiya chemistry practical as a working page: the flame colours of the
cations, what sodium hydroxide gives with each cation (and which precipitates dissolve in excess), and the
tests for the common gases, plus a quiz built from the same tables.

Every observation and the quiz logic come from `lib.js`, the same file the test suite runs, so the page and
the tests cannot drift apart.

## What it does

- **The three tables** on the page, with the Arabic and English wording side by side.
- **Look up one ion or gas**: its flame colour, its hydroxide precipitate and the gas test, each refused
  with a clear message when the ion is not in the table rather than guessed.
- **A quiz** of a chosen length, with a seed number so the same seed asks the same questions (which is what
  makes the quiz testable) and never more questions than the table holds.
- **Marking** that ignores case and stray spaces, with the right answer shown next to each wrong one.
- Refusals: an ion or gas that is not in the table, a quiz kind that does not exist, a question count below
  one and an answer sheet of the wrong length all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the tables, the seeded shuffle, the quiz and the marking, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/iontests.test.mjs` - the suite.

## License

MIT, Amer Karim.