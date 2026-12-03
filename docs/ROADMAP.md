# Roadmap

Tasks in order. Each one should fit in one pull request.

## Setup

- [ ] Set up the monorepo with pnpm workspaces, ESLint and Prettier
- [ ] Create the web app with Vite, React, TypeScript and Vitest
- [ ] Create the API with NestJS
- [ ] Add PostgreSQL with Docker Compose for local development
- [ ] Run lint and tests on every pull request with GitHub Actions
- [ ] Write the README: what it is and how to run it

## Decks and cards

- [ ] Add decks and cards to the database with Prisma
- [ ] API: create, list, edit and delete decks
- [ ] API: create, list, edit and delete cards in a deck
- [ ] Web: list of decks
- [ ] Web: deck page with its cards
- [ ] Web: create and edit cards
- [ ] Bring over the Chinese deck from the first prototype (needs Eneritz)

## Studying

- [ ] Web: study mode, flip a card and mark it as known or not
- [ ] Schedule reviews with spaced repetition (SM-2), with unit tests
- [ ] Show how many cards are due today
- [ ] Practise characters by drawing them on a canvas
- [ ] Research how to recognise drawn characters and write the plan in `docs/handwriting.md`

## Users

- [ ] Sign up and log in
- [ ] Each user only sees their own decks
- [ ] Import your own notes from a CSV file

## Quality and more

- [ ] Translate the UI, Spanish and English first
- [ ] Set up Playwright with a first E2E test
- [ ] Run E2E tests in GitHub Actions before merging `pre` into `main`
- [ ] Add French as a study language example
- [ ] Mobile app with Expo
