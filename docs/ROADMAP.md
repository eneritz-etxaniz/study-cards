# Roadmap

Tasks in order. Each one should fit in one pull request.
The first goal is to rebuild the Hanzi notebook prototype as a React web app that works for any language. `docs/PROTOTYPE.md` says what the prototype does.

How the app is organised: the user picks a language, and inside each language there are lessons. Chinese and French come first.

## Phase 1: setup

- [ ] Set up the monorepo with pnpm workspaces, ESLint and Prettier
- [ ] Create the web app in `apps/web` with Vite, React, TypeScript and Vitest
- [ ] Set up Storybook in the web app
- [ ] Run lint and tests on every pull request with GitHub Actions
- [ ] Write the README: what it is and how to run it

## Phase 2: the notebook in React for any language (saved on the device for now)

- [ ] Shared UI components (button, card, text field) with their Storybook stories
- [ ] Data model for languages, lessons, words, examples and progress, saved in local storage
- [ ] Language settings: which features each language has (pinyin, drawing characters, speech voice)
- [ ] Language picker page: choose the language to study and add a new one
- [ ] Lessons page for the chosen language
- [ ] Read a pasted lesson text into words and examples, with unit tests
- [ ] Turn Chinese pinyin with tone numbers into tone marks, with unit tests
- [ ] Create and edit a lesson by pasting text
- [ ] Lesson page with its words and their status
- [ ] Word levels and picking the words for a round, with unit tests
- [ ] Game: Cards
- [ ] Game: Test
- [ ] Game: Listen, with the browser speech voice of the lesson's language
- [ ] Game: Type
- [ ] Game: Match
- [ ] Game: Draw, only for languages with characters, with Hanzi Writer and hanzi-writer-data
- [ ] Game: Strokes, only for languages with characters
- [ ] Grammar points with the two exercise types
- [ ] Settings page
- [ ] Short made-up example lessons for Chinese and French
- [ ] Translate the UI, Spanish and English

## Phase 3: accounts and sync

- [ ] Create the API in `apps/api` with NestJS
- [ ] Add PostgreSQL with Docker Compose for local development
- [ ] Add the database models with Prisma
- [ ] Sign up and log in, then go to the language picker
- [ ] Save languages, lessons and progress in the account, the newest copy wins
- [ ] Each user only sees their own data
- [ ] Load and save data in the web app with TanStack Query
- [ ] Add Redis and BullMQ to the API, with Redis in Docker Compose
- [ ] Choose how reminders are sent, for example by email (needs Eneritz)
- [ ] Daily study reminder as a background job: find users with words due and send them a reminder
- [ ] Suggest example sentences for a word with an LLM, which the user can accept or edit (needs Eneritz: API key)

## Phase 3b: deploy

- [ ] Dockerfile for the API
- [ ] Deploy the web app, the API, PostgreSQL and Redis to AWS (needs Eneritz: AWS account)

## Phase 4: mobile app

- [ ] Create the mobile app in `apps/mobile` with Expo
- [ ] Share the study logic between web and mobile in a package

## Quality

- [ ] Set up Playwright with a first E2E test
- [ ] Run E2E tests in GitHub Actions before merging `pre` into `main`
