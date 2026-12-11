# Project rules

These rules apply to every change in this repository. Read them before starting any work.

## Branches

- Never commit or push to `main` or `pre`.
- Always start from the latest `pre`.
- Branch names: `feature/short-name` or `fix/short-name`, in English and kebab-case.
- Open every pull request into `pre`. Never merge it: the repository owner reviews and merges.
- `pre` goes to `main` only after the E2E tests pass.

## Picking work

- Tasks live in `docs/ROADMAP.md`. Take the first unchecked task that is not already in an open pull request.
- Skip a task that needs a decision, an account or a key the repository does not have yet.
- Mark the task as done in `docs/ROADMAP.md` in the same pull request.
- If there are 3 or more open pull requests waiting for review, do not open a new one.
- One task per session. Keep it small enough to review in a few minutes.

## Commits

- One commit per feature. Split only when the change is very large.
- English, with a prefix: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`.
- Plain words that anyone understands. No jargon.
- Lowercase after the prefix, no full stop at the end.
- Good examples:
  - `feat: add readme for shared component`
  - `fix: prevent users without permission from accessing view x`
- No `Co-Authored-By` lines, no signatures, no "Generated with" lines.

## Pull requests

- Short title in the same style as the commits.
- Body: 2 to 4 plain lines that say what was done. Nothing else.
- No testing steps, no headings, no checklists, no signatures.

## Writing style everywhere

- No emojis anywhere: code, comments, commits, pull requests, docs and UI text.
- Write like a person, not like a tool. Avoid words like enhance, leverage, comprehensive, robust, seamless, streamline, utilize, delve.

## Naming

- Components in PascalCase, one per file, file named like the component: `DeckCard.tsx`.
- Hooks: `useDeck.ts`.
- Functions and utilities in camelCase: `formatDueDate.ts`.
- Types in PascalCase, no `I` prefix.
- Folders in kebab-case, grouped by feature: `features/study-mode/`.
- Tests next to the file they test: `formatDueDate.test.ts`.
- Constants in UPPER_SNAKE_CASE: `MAX_CARDS_PER_DECK`.
- Code and names in English. UI text lives in the translation files, never hardcoded.

## Code

- TypeScript in strict mode. No `any`.
- Comments only to explain why, never what.
- Unit tests for logic with Vitest.
- Keep files and components small.

## This project

A study app for any language with your own notes: flashcards, games and handwriting practice for Asian characters.

- The user picks a language, and inside each language there are lessons. Chinese and French come first.
- Features depend on the language: pinyin only for Chinese, drawing games only for languages with characters, and the speech voice of each language.

- Monorepo with pnpm workspaces:
  - `apps/web`: Next.js (App Router), React, TypeScript, Tailwind, TanStack Query for data from the API, Redux Toolkit for the state of a study session and the games, Storybook for the shared UI components.
  - `apps/api`: NestJS, TypeScript, PostgreSQL with Prisma, Redis with BullMQ for background jobs.
  - `apps/mobile`: later, with Expo.
- Tests: Vitest on the web, Jest on the API (the NestJS default), Playwright for E2E.
- Local database and Redis with Docker Compose.
- Deploy: AWS, with the infrastructure written in Terraform.
- Character drawing is checked with Hanzi Writer. No own model for strokes.
- LLM features call the API from the backend only. The key never reaches the browser.
- Only add a tool when a task needs it. No Kafka, Kubernetes or microservices.
- It starts as a React rebuild of the Hanzi notebook prototype. Read `docs/PROTOTYPE.md` before working on any feature.
- Never commit study content from the prototype, from textbooks or from personal notes. Only made-up examples.
- Each user owns their decks. Never show one user's data to another.
- The UI is translated. Spanish and English first.
- Keep the UI calm and easy to read: short text, clear buttons, no clutter.
