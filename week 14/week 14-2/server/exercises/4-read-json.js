// Exercise 4: reading JSON safely
const fs = require("fs/promises");
const path = require("path");

async function readJson(file) {
  try {
    const text = await fs.readFile(file, "utf8");
    return JSON.parse(text);
  } catch (error) {
    // missing file (ENOENT) or broken JSON (SyntaxError) end up here
    throw new Error(`Could not read ${path.basename(file)}: ${error.message}`);
  }
}

readJson(path.join(__dirname, "..", "students.json"))
  .then((students) => console.log(students.length, "students loaded"))
  .catch((error) => console.error(error.message));

readJson(path.join(__dirname, "missing.json"))
  .catch((error) => console.error(error.message));
