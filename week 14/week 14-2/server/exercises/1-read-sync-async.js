// Exercise 1: synchronous vs asynchronous file reading
const fs = require("fs");
const path = require("path");
const file = path.join(__dirname, "..", "students.json");

// blocking: nothing else runs until the whole file is read
const data = fs.readFileSync(file, "utf8");
console.log("sync read:", JSON.parse(data).length, "students");

// non-blocking: the callback runs later
fs.readFile(file, "utf8", (err, text) => {
  if (err) return console.error(err.message);
  console.log("async read:", JSON.parse(text).length, "students");
});

console.log("this line runs before the async read finishes");
