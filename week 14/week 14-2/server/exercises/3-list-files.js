// Exercise 3: list every file in a folder with its size
const fs = require("fs/promises");
const path = require("path");

async function listFiles(dir = path.join(__dirname, "..")) {
  const entries = await fs.readdir(dir);
  for (const entry of entries) {
    const fullPath = path.join(dir, entry);
    const stats = await fs.stat(fullPath);
    if (stats.isFile()) console.log(`${entry.padEnd(20)} ${stats.size} bytes`);
  }
}

listFiles().catch((error) => console.error(error.message));
