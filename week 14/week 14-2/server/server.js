// Week 14-2 · Task 01: a Node.js server on the built-in http module.
// Run: npm install && npm start  ->  http://localhost:3000
const http = require("http");
const fs = require("fs");
const path = require("path");

// dotenv loads PORT from a local .env file (copy .env.example to .env).
// The try/catch keeps the server working even before `npm install`.
try {
  require("dotenv").config({ path: path.join(__dirname, ".env") });
} catch {
  console.log("dotenv is not installed yet, using the default port");
}

const PORT = Number(process.env.PORT) || 3000;

// one helper for every response
function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "Access-Control-Allow-Origin": "*", // lets the React page (Task 04) call the API
  });
  res.end(typeof body === "string" ? body : JSON.stringify(body, null, 2));
}

// read a JSON file next to this script, asynchronously
async function readJson(file) {
  const text = await fs.promises.readFile(path.join(__dirname, file), "utf8");
  return JSON.parse(text);
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  console.log(`${new Date().toLocaleTimeString("en-GB")}  ${req.method} ${pathname}`);

  if (req.method !== "GET") {
    return send(res, 405, { error: "Only GET is supported" });
  }

  try {
    if (pathname === "/") {
      return send(res, 200, "Welcome to Asadbek's Week 14-2 Node.js server!", "text/plain; charset=utf-8");
    }
    if (pathname === "/time") {
      const now = new Date();
      return send(res, 200, { iso: now.toISOString(), local: now.toLocaleString("en-GB") });
    }
    if (pathname === "/data") {
      return send(res, 200, await readJson("students.json"));
    }
    if (pathname === "/api/projects") {
      return send(res, 200, await readJson("projects.json"));
    }
    // every other path: a JSON 404 instead of a crash
    return send(res, 404, { error: "Route not found", path: pathname });
  } catch (error) {
    return send(res, 500, { error: "Server error", message: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
