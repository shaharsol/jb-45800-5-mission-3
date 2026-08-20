# jb-45800-5-mission-3

Meeting management app — React frontend, Node.js/Express backend, MySQL database.

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (for MySQL)

## Quick start (one command)

```bash
git clone https://github.com/maorsef/jb-45800-5-mission-3.git
cd jb-45800-5-mission-3
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

The `npm start` command will:
1. Install backend & frontend dependencies (via `postinstall`)
2. Create `Backend/.env` from `.env.example` if missing
3. Start MySQL in Docker with schema + seed data
4. Start the backend on port **4000**
5. Start the React dev server on port **3000**

## Services

| Service  | URL                      |
|----------|--------------------------|
| Frontend | http://localhost:3000    |
| Backend  | http://localhost:4000    |
| MySQL    | localhost:3306           |

## Other commands

```bash
npm run db:down    # Stop MySQL container
npm run db:reset   # Reset database (deletes all data and re-seeds)
```

## Project structure

```
├── Backend/          # Express + TypeScript API
├── frontend/         # React + TypeScript UI
├── Database/         # SQL reference script
├── docker-compose.yml
└── package.json      # Root orchestration scripts
```

## Troubleshooting

**Port 3306 already in use** — Stop any local MySQL service or change the port mapping in `docker-compose.yml`.

**Docker not running** — Start Docker Desktop and run `npm start` again.

**Empty database on existing Docker volume** — Run `npm run db:reset` to recreate the database with seed data.

**Backend connection error** — Wait a few seconds for MySQL to finish starting, then restart with `npm start`.
