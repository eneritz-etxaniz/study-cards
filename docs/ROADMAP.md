# Roadmap

Tasks in order. Each one should fit in one pull request.
The first goal is to rebuild the Hanzi notebook prototype as a React web app. `docs/PROTOTYPE.md` says what it does.

## Phase 1: setup

- [ ] Set up the monorepo with pnpm workspaces, ESLint and Prettier
- [ ] Create the web app in `apps/web` with Vite, React, TypeScript and Vitest
- [ ] Run lint and tests on every pull request with GitHub Actions
- [ ] Write the README: what it is and how to run it

## Phase 2: the notebook in React (no accounts yet, saved on the device)

- [ ] Data model for topics, words, examples and progress, saved in local storage
- [ ] Turn pinyin with tone numbers into tone marks, with unit tests
- [ ] Read a pasted topic text into words and examples, with unit tests
- [ ] Home page with the list of topics
- [ ] Create and edit a topic by pasting text
- [ ] Topic page with its words and their status
- [ ] Word levels and picking the words for a round, with unit tests
- [ ] Game: Cards
- [ ] Game: Test
- [ ] Game: Listen, with the browser speech voice
- [ ] Game: Type
- [ ] Game: Match
- [ ] Game: Draw, with Hanzi Writer and hanzi-writer-data
- [ ] Game: Strokes
- [ ] Grammar points with the two exercise types
- [ ] Settings page
- [ ] A short made-up example topic for new users
- [ ] Translate the UI, Spanish and English

## Phase 3: accounts and sync

- [ ] Create the API in `apps/api` with NestJS
- [ ] Add PostgreSQL with Docker Compose for local development
- [ ] Add the database models with Prisma
- [ ] Sign up and log in
- [ ] Save topics and progress in the account, the newest copy wins
- [ ] Each user only sees their own data

## Phase 4: mobile app

- [ ] Create the mobile app in `apps/mobile` with Expo
- [ ] Share the study logic between web and mobile in a package

## Quality

- [ ] Set up Playwright with a first E2E test
- [ ] Run E2E tests in GitHub Actions before merging `pre` into `main`
