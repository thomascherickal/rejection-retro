# Rejection Retro

Log each rejection, find the pattern and fix one thing this week. Free, private and offline.

**Use it:** https://thomascherickal.github.io/rejection-retro/

![Rejection Retro on a desktop screen](./docs/screenshots/desktop.webp)

## What it does

Records rejections by stage and cause, finds a pattern by fixed, visible rules and suggests one fix at a time. Its pattern finding uses no AI; an optional AI assistant, with your own OpenRouter key, can answer questions about it.

## Run it

```bash
npm start
```

## Test it

```bash
npm install
```

```bash
npm test
```

`npm test` checks file length, runs unit and integration tests with 100% coverage, then browser tests on desktop, phone and tablet sizes. `npm run mutate` plants faults in the rules and checks a test fails for each.

## Privacy

Everything stays in your browser. No accounts, analytics, cookies or AI, and no network requests except for the app's own files.

## Licence

MIT, copyright Thomas Cherickal.

The heading fonts in `styles/fonts/` are bundled with the app and keep their own open licences, listed in `styles/fonts/OFL.txt`.
