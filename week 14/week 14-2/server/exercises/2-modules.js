// Exercise 2: module.exports vs exports
const student = require("./student");
const greet = require("./greet");

console.log(student.name, "-", student.major);
console.log(greet(student.name));
