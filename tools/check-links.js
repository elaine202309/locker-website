/* Basic local link + asset + duplicate-id checker.
   Run: node tools/check-links.js */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const htmlFiles = [
  ...fs.readdirSync(root).filter((f) => f.endsWith(".html")),
  ...(fs.existsSync(path.join(root, "blog"))
    ? fs.readdirSync(path.join(root, "blog")).filter((f) => f.endsWith(".html")).map((f) => "blog/" + f)
    : [])
];
const ids = new Map();
const problems = [];

htmlFiles.forEach((file) => {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  const seen = new Set();
  const idRe = /\sid="([^"]+)"/g;
  let m;
  while ((m = idRe.exec(html))) {
    if (seen.has(m[1])) problems.push(`${file}: duplicate id #${m[1]}`);
    seen.add(m[1]);
  }
  ids.set(file, seen);
});

function checkAnchor(file, hash) {
  if (!hash) return;
  const target = hash.slice(1);
  if (!target) return;
  const set = ids.get(file);
  if (set && !set.has(target)) {
    problems.push(`${file}: missing anchor #${target}`);
  }
}

htmlFiles.forEach((file) => {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  const attrRe = /\s(?:href|src)="([^"]+)"/g;
  let m;
  while ((m = attrRe.exec(html))) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    if (url.startsWith("#")) {
      checkAnchor(file, url);
      continue;
    }
    const [rawTarget, hash] = url.split("#");
    const target = (rawTarget || "").split("?")[0];
    if (!target) continue;
    const resolved = path.resolve(path.dirname(path.join(root, file)), target);
    if (!fs.existsSync(resolved)) {
      problems.push(`${file}: missing file ${target}`);
      continue;
    }
    if (hash && target.endsWith(".html")) {
      const rel = path.relative(root, resolved).replace(/\\/g, "/");
      checkAnchor(rel, "#" + hash);
    }
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (canonical && !/^https:\/\//.test(canonical[1])) {
    problems.push(`${file}: canonical is not absolute`);
  }
  if (!/<title>[^<]+<\/title>/.test(html)) {
    problems.push(`${file}: missing title`);
  }
  if (!/<meta name="description" content="[^"]+"/.test(html)) {
    problems.push(`${file}: missing meta description`);
  }
});

if (problems.length) {
  console.log("Problems found:\n - " + problems.join("\n - "));
  process.exitCode = 1;
} else {
  console.log(`OK: ${htmlFiles.length} HTML files, all local links, assets, anchors and ids check out.`);
}
