# Teacher Study Platform

[العربية](README.ar.md) · [Portfolio case study](https://maheralghazawi.github.io/projects/telegram-study-platform/)

An Arabic study platform with a Telegram bot, a companion Android app and a teacher web dashboard. Students can access lessons, take automatically graded quizzes and submit payment receipts. Teachers review receipts, manage access and answer support requests from the dashboard.

## My contribution

I built the Telegram bot, the versioned REST API for its companion Android app, and the teacher web dashboard. I shared the quiz, registration, and support logic between the bot and the app so both channels apply the same rules.

## Try the public TypeScript sample

With Node.js 24 or later and Git:

```sh
git clone https://github.com/MaherAlghazawi/teacher-study-platform.git
cd teacher-study-platform
npm test
```

The test command runs the public [study metrics sample](src/study-metrics.ts). It calculates study streaks by calendar day in Damascus and summarizes quiz grades while counting pending answers separately. The [tests](tests/study-metrics.test.mjs) cover duplicate days, gaps, month boundaries, and pending grades. The sample runs locally without installing dependencies or signing in.

## Architecture

```mermaid
flowchart LR
    Bot["Telegram bot"] --> Worker["TypeScript · Cloudflare Workers"]
    Android["Android app · React Native / Expo"] --> API["REST API · /api/v1"]
    Web["Teacher web dashboard"] --> API
    API --> Worker
    Worker --> Core["Shared study and support logic"]
    Core --> D1["Cloudflare D1"]
```

## Teacher sign-in

These screenshots were captured from the project's original teacher web UI, served locally with empty sign-in fields.

| Desktop · dark mode | Mobile · light mode |
| --- | --- |
| [![Teacher sign-in on desktop](images/teacher-sign-in-desktop.png)](images/teacher-sign-in-desktop.png) | [![Teacher sign-in on mobile](images/teacher-sign-in-mobile.png)](images/teacher-sign-in-mobile.png) |
