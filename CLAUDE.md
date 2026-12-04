# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Dio Bank" — a DIO bootcamp challenge: a small React + TypeScript banking UI (login page and account pages). UI text, test descriptions and the README are in Portuguese (pt-BR); keep new user-facing text in Portuguese.

## Commands

Create React App (`react-scripts`), no separate lint script (ESLint runs through CRA with `react-app` / `react-app/jest` configs).

- `npm install`: install dependencies
- `npm start`: dev server
- `npm run build`: production build (also does the type check)
- `npm test`: Jest in interactive watch mode
- Run once, without watch: `npm test -- --watchAll=false`
- Single test file: `npm test -- --watchAll=false src/services/login.test.tsx`
- Single test by name: `npm test -- --watchAll=false -t "senha seja inválida"`

## Architecture

- **Entry / providers**: `src/index.tsx` wraps `App` in `components/ui/provider.tsx` (Chakra UI **v3** `ChakraProvider` with `defaultSystem`, plus a `next-themes` color-mode provider). The `components/ui/*` files are Chakra v3 CLI snippets. Use Chakra v3 APIs (e.g. `gap`, `SimpleGrid columns`, `Spinner`); v2 patterns like `extendTheme` or `useToast` do not apply. `styled-components` is installed but the UI is built with Chakra.
- **Routing** (`src/App.tsx`, react-router-dom v7): `BrowserRouter` > `Layout` (Header + page) > `Routes`. Routes: `/` (Home → `LoginForm`), `/conta/:id` (Account), `/infoconta` (InfoAccount), `*` (not found).
- **Mock backend**: `src/api.ts` exports `api()`, a Promise that resolves after 3 s with one hard-coded account (`cpf`, `password`, `name`, `balance`, `id`). Nothing calls a real server; both login and the account page use this.
- **Login flow**: `LoginForm` keeps `cpf`/`password` state, masks CPF with `utils/CpfFormat.ts` (`000.000.000-00`), and on submit calls `services/login.ts(x)`. That function compares against `api()` and reports success or failure via `window.alert`. It does not navigate or store a session yet.
- **Account page**: `pages/Account.tsx` fetches `api()` in `useEffect`, shows a Spinner while loading, redirects to `/` if the `:id` URL param doesn't match the account id, then renders two `CardInfo` cards (welcome + date, balance).
- **Static assets** (icons, `loading.gif`, `background-login.svg`) live in `public/` and are referenced by absolute paths like `/icons/cpf.svg`.

## Project agents and skills

- Agents (`.claude/agents/`): `test-writer` (Jest/Testing Library tests), `code-reviewer` (read-only review of the pending diff), `code-fixer` (applies fixes and validates).
- Workflow: the main session only orchestrates. It delegates all code changes, reviews and test writing to these agents instead of editing files itself.
- Skills (`.claude/skills/`): `/new-component`, `/new-page`, `/verify` (type check + tests + optional build).

## Testing notes

- Tests live next to their code (`*.test.tsx`), using Jest + Testing Library (`src/setupTests.ts` loads `jest-dom`).
- `login.test.tsx` mocks `window.alert` and calls the real `api()`, so each case waits the 3 s delay (close to Jest's 5 s default timeout).
- The success test expects `Bem vindo(a), ${cpf}!`, but `login` alerts with the account **name**. This test currently fails until the test and the implementation agree.
