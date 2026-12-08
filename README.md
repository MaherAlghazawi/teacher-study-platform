# Teacher Study Platform

[العربية](README.ar.md) · [Portfolio case study](https://maheralghazawi.github.io/#telegram)

An Arabic study platform with a Telegram bot, a companion Android app and a teacher web dashboard. Students can access lessons, take automatically graded quizzes and submit payment receipts. Teachers review receipts, manage access and answer support requests from the dashboard.

## My contribution

I built the bot, the versioned REST API for the Android app and the teacher dashboard. I shared quiz, registration and support logic between the bot and the app so both channels apply the same rules.

```mermaid
flowchart LR
    Bot["Telegram bot"] --> Worker["TypeScript · Cloudflare Workers"]
    Android["Android app · React Native / Expo"] --> API["REST API · /api/v1"]
    Web["Teacher web dashboard"] --> API
    API --> Worker
    Worker --> Core["Shared study and support logic"]
    Core --> D1["Cloudflare D1"]
```

## Run the code sample

With Node.js 24 or later, run this from the directory containing this README:

```sh
npm test
```

[Study metrics](src/study-metrics.ts) contains routines extracted from the project. It counts current and longest streaks by calendar day in Damascus and summarizes quiz grades separately from pending answers. The [tests](tests/study-metrics.test.mjs) come from the project test suite and cover duplicate days, gaps, month boundaries and pending grades. This sample runs without dependencies or accounts.

## Teacher sign-in

These screenshots were captured from the project's original teacher web UI, served locally with empty sign-in fields.

| Desktop · dark mode | Mobile · light mode |
| --- | --- |
| [![Teacher sign-in on desktop](images/teacher-sign-in-desktop.png)](images/teacher-sign-in-desktop.png) | [![Teacher sign-in on mobile](images/teacher-sign-in-mobile.png)](images/teacher-sign-in-mobile.png) |
