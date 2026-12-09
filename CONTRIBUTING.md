# Contributing

## Before making changes

1. Read the root [README](README.md) and relevant architecture notes in `documentation/`.
2. Keep changes scoped, preserve existing behavior and do not claim integrations that are not configured.
3. Never commit `.env` files, API credentials, private user data, database dumps or uploaded private files.

## Development setup

Install frontend and backend dependencies independently with `npm install` in each folder. Follow the root README for environment setup and run commands.

## Checks

Run the frontend lint and production build and the backend TypeScript build for code changes. Run `npx prisma validate` with `DATABASE_URL` set for schema changes. The project currently has no automated test script; add focused tests with behavior changes as testing infrastructure is introduced.

## Pull requests

- Explain the user-visible change and implementation scope.
- List commands run and their actual results.
- Identify any unavailable service, migration, or manual test.
- Include screenshots for visual changes when practical.
- Do not include generated build output or dependency directories.
