# CinePulse / 映脉

A full-stack movie rating site for films that are currently in theaters. The app pulls Douban's now playing list for a configured city, stores the feed locally, and lets visitors post community scores and short reviews.

## Stack

- `Next.js 16` with the App Router
- `Prisma 7` with `SQLite`
- `node-cron` for automatic sync in the custom production server
- `Vitest` for parser and rating utility tests

## Core Features

- Auto-sync now playing movies from `https://movie.douban.com/cinema/nowplaying/<city>/`
- Community-first ranking: local scores and review counts are shown before Douban reference scores
- Movie detail pages with poster, metadata, score breakdown, and recent reviews
- Anonymous review flow with nickname, 1-10 score, and short comment
- Health endpoint at `/api/health`

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Run the database migration:

```bash
npm run db:migrate
```

3. Sync the current movie list:

```bash
npm run sync
```

4. Start the dev server:

```bash
npm run dev
```

## Production Run

Build the app:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

The production server runs pending Prisma migrations and schedules automatic movie sync using the cron expression from `SYNC_CRON`.

## Docker

Build and run the container:

```bash
docker build -t cinepulse .
docker run -p 3000:3000 --env-file .env cinepulse
```

## Environment Variables

See `.env.example` for the full template.

- `DATABASE_URL`: SQLite connection string, default `file:./prisma/dev.db`
- `BASE_URL`: public base URL
- `DOUBAN_CITY`: Douban city slug, default `shanghai`
- `AUTO_SYNC_ENABLED`: `true` or `false`
- `SYNC_CRON`: cron expression for automatic sync

## Verification

```bash
npm run lint
npm test
npm run build
```
