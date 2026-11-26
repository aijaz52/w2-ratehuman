const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const entry = readFileSync(
  join(__dirname, "text.txt"),
  "utf8",
).trimEnd();

console.log(entry);
