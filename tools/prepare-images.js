/* Build site images from the App Store icon.
   Run: node tools/prepare-images.js
   Uses sharp from C:/Users/elain/imgtool/node_modules/sharp */
const path = require("path");
const sharp = require("C:/Users/elain/imgtool/node_modules/sharp");

const root = path.resolve(__dirname, "..");
const src = path.join(root, "images", "source", "locker-icon-1024.png");
const out = (name) => path.join(root, "images", name);

(async () => {
  await sharp(src).resize(192, 192).png({ compressionLevel: 9 }).toFile(out("app-icon.png"));
  await sharp(src).resize(72, 72).png({ compressionLevel: 9 }).toFile(out("logo-mark.png"));
  await sharp(src).resize(32, 32).png({ compressionLevel: 9 }).toFile(out("favicon-32.png"));
  await sharp(src).resize(180, 180).png({ compressionLevel: 9 }).toFile(out("apple-touch-icon.png"));
  console.log("wrote app-icon.png, logo-mark.png, favicon-32.png, apple-touch-icon.png");

  // App Store screenshots for the how-to guide (1242x2208 posters -> 520px WebP).
  const shots = ["shot-unlock", "shot-customize", "shot-record", "shot-import", "shot-backup"];
  for (const name of shots) {
    await sharp(path.join(root, "images", "source", name + ".jpg"))
      .resize({ width: 520 })
      .webp({ quality: 82, effort: 5 })
      .toFile(out(name + ".webp"));
  }
  console.log("wrote shot-*.webp (" + shots.length + " files)");

  // 1200x630 social card rendered from tools/og-card.html with headless Chrome.
  const { execFileSync } = require("child_process");
  const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--screenshot=" + out("og-cover.png"),
    "file:///" + path.join(root, "tools", "og-card.html").replace(/\\/g, "/")
  ], { stdio: "ignore" });
  console.log("wrote og-cover.png");
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
