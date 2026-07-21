# CodeVault

CodeVault is a developer snippet library and code snippet management application.

## Directory Structure

- `src/views/`: Vue 3 pages (Snippet Vault, Categories, Tag Filter).
- `src/stores/`: Pinia state modules for snippet management.
- `src/router/`: Client-side route configuration.
- `api/`: Node.js Express backend and SQLite database schema.

## Features

- Snippet categorization by programming language
- Markdown content rendering with copy-to-clipboard support
- Pinia state management for instant local search
- Responsive interface for desktop and mobile viewports

## Tech Stack

- Frontend: Vue 3, Pinia, Vue Router
- Backend: Node.js, Express.js
- Database: SQLite (better-sqlite3)

## Quick Start

```bash
npm install
npm run seed
npm run dev
```

Access application at http://localhost:5173.

## License

MIT License

<!-- Setup steps -->

<!-- API endpoints -->
