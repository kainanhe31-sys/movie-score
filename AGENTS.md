# Repository Guidelines

## Project Structure & Module Organization
This repository is currently empty, so keep the layout predictable as code is added. Place application code in `src/`, automated tests in `tests/`, static assets in `assets/`, and project docs in `docs/`. Keep environment samples at the root, such as `.env.example`. If the site is split into frontend and backend, use `src/frontend/` and `src/backend/` rather than separate ad hoc top-level folders.

## Build, Test, and Development Commands
No build system is committed yet. When adding one, expose stable entry points through `package.json`, `Makefile`, or an equivalent task runner and document them in `README.md`. Recommended baseline commands:

- `npm install`: install dependencies.
- `npm run dev`: start the local development server.
- `npm test`: run the automated test suite.
- `npm run lint`: run formatting and lint checks.

Do not introduce one-off local scripts that only exist on a contributor machine.

## Coding Style & Naming Conventions
Use UTF-8 and spaces instead of tabs. Prefer 2 spaces in JSON, YAML, and Markdown; use the formatter default for the main application language and commit the formatter config with the code. Use clear names: `PascalCase` for UI components, `camelCase` for variables and functions, and `kebab-case` for file names such as `movie-card.tsx` or `rating-service.js`. Keep modules focused and avoid mixing UI, data access, and test helpers in the same file.

## Testing Guidelines
Store tests under `tests/` or next to the source file if the chosen framework strongly prefers co-location. Name files consistently, for example `movie-card.test.js` or `rating_service_test.py`. Add at least one automated test for every bug fix or user-visible feature. If coverage tooling is introduced, keep it wired into `npm test` or the equivalent single command.

## Commit & Pull Request Guidelines
Git history is not available in this workspace, so use a simple convention: imperative, scoped commit messages such as `feat: add movie detail page` or `fix: validate empty ratings`. Keep commits focused. Pull requests should include a short summary, testing notes, linked issues, and screenshots for UI changes.

## Security & Configuration Tips
Never commit secrets, production credentials, or real user data. Keep local settings in untracked `.env` files and update `.env.example` whenever configuration changes.
