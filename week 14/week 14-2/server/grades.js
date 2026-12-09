// Week 14-2 · Task 02: Student Grade Calculator
// Run: node grades.js  ->  prints a table and writes grades.json
const fs = require("fs");
const path = require("path");

function letterGrade(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

const students = JSON.parse(fs.readFileSync(path.join(__dirname, "students.json"), "utf8"));

const results = students.map((student) => {
  const total = student.scores.reduce((sum, score) => sum + score, 0);
  const average = Math.round((total / student.scores.length) * 10) / 10;
  return { name: student.name, average, grade: letterGrade(average) };
});

fs.writeFileSync(path.join(__dirname, "grades.json"), JSON.stringify(results, null, 2));
console.table(results);
console.log(`Saved ${results.length} results to grades.json`);
