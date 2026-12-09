# Week 14-2 · Node.js

Run the tasks with Node.js 18 or newer:

```bash
cd "week 14/week 14-2/server"
npm install          # installs dotenv
cp .env.example .env # optional, sets PORT
npm start            # Task 01 -> http://localhost:3000
npm run grades       # Task 02 -> prints a table, writes grades.json
node exercises/1-read-sync-async.js   # Task 03 exercises 1-4
```

Routes: `/`, `/time`, `/data`, `/api/projects`, anything else -> JSON 404.
Task 04 (the React page) calls `http://localhost:3000/api/projects` and falls back to bundled data when the server is not running.
