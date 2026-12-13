const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");
const files = ["index.html", "style.css", "script.js", "ancient-trees.jpg"];

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const name of files) {
  const from = path.join(root, name);
  if (!fs.existsSync(from)) {
    console.error("Missing " + name);
    process.exit(1);
  }
  fs.copyFileSync(from, path.join(dist, name));
}

if (!fs.readFileSync(path.join(dist, "index.html"), "utf8").includes("Родословная")) {
  console.error("Built index.html does not look like the family tree page");
  process.exit(1);
}

console.log("Built " + files.length + " files into website/dist");
