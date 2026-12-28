/* Generate sitemap.xml from the HTML pages in the site root.
   Run: node tools/make-sitemap.js
   The domain comes from the CNAME file (custom domain), with a fallback
   to the GitHub Pages URL when no CNAME exists. */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const cnamePath = path.join(root, "CNAME");
const base = fs.existsSync(cnamePath)
  ? "https://" + fs.readFileSync(cnamePath, "utf8").trim().replace(/^https?:\/\//, "").replace(/\/+$/, "") + "/"
  : "https://elaine202309.github.io/locker-website/";

/* index first, then the main pages in reading order; anything else added later
   is appended alphabetically. 404 is never listed. */
const KNOWN = {
  "index.html": { changefreq: "monthly", priority: "1.0" },
  "how-to-use.html": { changefreq: "monthly", priority: "0.8" },
  "blog.html": { changefreq: "weekly", priority: "0.7" },
  "support.html": { changefreq: "monthly", priority: "0.7" },
  "blog/how-to-store-passwords-on-iphone-without-an-account.html": { changefreq: "monthly", priority: "0.6" },
  "blog/how-to-import-passwords-from-excel-or-csv-into-your-iphone.html": { changefreq: "monthly", priority: "0.6" },
  "blog/how-to-back-up-passwords-to-icloud-and-restore-on-a-new-iphone.html": { changefreq: "monthly", priority: "0.6" },
  "privacy.html": { changefreq: "yearly", priority: "0.3" },
  "terms.html": { changefreq: "yearly", priority: "0.3" }
};
const ORDER = Object.keys(KNOWN);

const today = new Date();
const lastmod = today.getFullYear() + "-" +
  String(today.getMonth() + 1).padStart(2, "0") + "-" +
  String(today.getDate()).padStart(2, "0");

const pageFiles = [
  ...fs.readdirSync(root).filter((f) => f.endsWith(".html") && f !== "404.html"),
  ...(fs.existsSync(path.join(root, "blog"))
    ? fs.readdirSync(path.join(root, "blog")).filter((f) => f.endsWith(".html")).map((f) => "blog/" + f)
    : [])
];
const pages = pageFiles
  .sort((a, b) => {
    const ai = ORDER.indexOf(a), bi = ORDER.indexOf(b);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    return a.localeCompare(b);
  });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const rows = pages.map((file) => {
  const meta = KNOWN[file] || { changefreq: "monthly", priority: "0.5" };
  const loc = base + (file === "index.html" ? "" : file);
  return [
    "  <url>",
    `    <loc>${esc(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${meta.changefreq}</changefreq>`,
    `    <priority>${meta.priority}</priority>`,
    "  </url>"
  ].join("\n");
});

const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  rows.join("\n") + "\n</urlset>\n";

const out = path.join(root, "sitemap.xml");
fs.writeFileSync(out, xml);
console.log("wrote sitemap.xml with " + pages.length + " URLs -> " + base);
