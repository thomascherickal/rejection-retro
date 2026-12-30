# Rejection Retro

Log each rejection, find the pattern and fix one thing this week. Free, private and offline.

**Use it:** https://thomascherickal.github.io/rejection-retro/

![Rejection Retro on a desktop screen](./docs/screenshots/desktop.webp)

## What it does

Rejection Retro is a companion to Chapter 10 of [RECRUITED](https://thomascherickal.com/recruited), for the weeks when the inbox goes quiet. It records each rejection by stage and cause, finds a pattern with fixed, visible rules (no AI), and suggests one fix at a time.

## Features

- Log a rejection in under a minute, marking whether they told you the cause or you are guessing.
- A pattern needs at least three entries and 30 percent of your recent ones. Mostly guessed causes are only called possible.
- At most three fixes at once, each with an action, a finish line and the chapter to read, plus before and after counts.
- A stage by cause grid and a feedback request to copy or open in your email app.
- Tabs: Log, Pattern, Whole picture, Ask for feedback, Sample Data, Your data, AI settings.

## Privacy and offline

Everything stays in your browser, in IndexedDB. No sign-in, analytics or cookies. Export your data as JSON and import it back from Your data. After the first visit it works offline through a service worker.

## Themes and sample data

Six themes: Dark, Light, Playful, Professional (the default), Artistic and Techno. The Sample Data tab shows example rejections and fixes and lets you add all or one group, or remove them again.

## Optional AI assistant

Works only with your own OpenRouter API key, never a subscription. Once used, it talks only to openrouter.ai. The key stays on your device and is not exported. Without it, nothing changes.

## Install

- Chrome or Edge: choose Install app.
- Android browser: menu, then Install app.
- iPhone or iPad: Share, then Add to Home Screen.

## Tech stack, run and test

Plain JavaScript modules, no build step, IndexedDB and a service worker.

```bash
npm start      # serve locally
npm test       # file length check, unit tests at 100% coverage, browser tests
npm run mutate # plant faults in the rules and check tests catch them
```

## Licence

MIT, copyright Thomas Cherickal.

The heading fonts in `styles/fonts/` are bundled with the app and keep their own open licences, listed in `styles/fonts/OFL.txt`.
