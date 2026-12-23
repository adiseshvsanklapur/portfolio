const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const out = path.join(root, "build");

const files = ["index.html", "styles.css", "main.js", "favicon.svg", "_redirects"];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(out, file));
}
fs.cpSync(path.join(root, "media"), path.join(out, "media"), { recursive: true });

console.log(`Built static site → ${out}`);
