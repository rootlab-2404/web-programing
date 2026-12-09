// Exercise 2: adding properties to `exports` works…
exports.name = "Asadbek Nosirjonov";
exports.major = "Computer Engineering";

// …but `exports = { … }` would only repoint the local variable,
// and require() would still return the object above.
