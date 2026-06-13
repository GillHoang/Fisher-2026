# Fisher Selfbot

A Discord selfbot built with discord.js-selfbot-v13, TypeScript, and an event-driven architecture.

## Setup

1. Clone the repository
2. Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

3. Install dependencies:

```bash
npm install
```

4. Build and run:

```bash
npm run dev
```

## Environment Variables

| Variable    | Description                                        |
| ----------- | -------------------------------------------------- |
| `TOKEN`     | Your Discord account token                         |
| `OWNER_ID`  | Your Discord user ID                               |
| `LOG_LEVEL` | Log level: `debug`, `info`, `warn`, `error`, `fatal` |

## Scripts

| Command          | Description                      |
| ---------------- | -------------------------------- |
| `npm run dev`    | Build and start the bot          |
| `npm run build`  | Compile TypeScript to JavaScript |
| `npm run start`  | Start the compiled bot           |
| `npm run format` | Format code with Prettier        |

## Project Structure

```
src/
  Bot.ts           # Core bot class
  index.ts         # Entry point
  config/          # Configuration loading
  events/          # Discord event handlers
  handlers/        # Business logic handlers
  logging/         # Structured logging
  services/        # Storage and config services
  types/           # Shared type definitions
  utils/           # Utility functions
```
