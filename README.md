# CollabBoard

CollabBoard is a minimal MERN monorepo foundation for a collaborative board application. It uses npm workspaces to keep the React client and Express server in one clean repository without adding placeholder business logic.

## Structure

```text
collabboard/
  client/    React application powered by Vite
  server/    Express application using ES modules
```

## Prerequisites

- Node.js 20+
- npm 10+

## Setup

```bash
npm install
npm run dev
```

Run individual applications when needed:

```bash
npm run dev:client
npm run dev:server
```

## Scripts

- `npm run dev` starts all workspace development servers that define a `dev` script.
- `npm run build` builds all workspaces that define a `build` script.
- `npm run lint` lints all workspaces that define a `lint` script.

## Repository

Remote repository: [Smaran1202/CollabBoard](https://github.com/Smaran1202/CollabBoard.git)

## Architectural Decisions

- npm workspaces keep dependency management centralized while preserving separate client and server package boundaries.
- `client` and `server` are top-level workspaces to make ownership obvious and avoid unnecessary nesting.
- Vite is used for the React client because it provides a fast, modern ESM-first development and build workflow.
- Express is used for the server because it is a lightweight Node.js foundation that fits a MERN stack without imposing application structure early.
- JavaScript ES modules are used across the repository for consistent syntax in both browser and Node.js code.
- Root scripts delegate to workspace scripts so common commands remain simple while each app owns its own implementation details.
- No authentication, API modules, database models, or feature folders are included yet so the repository starts clean and grows only from real product requirements.
