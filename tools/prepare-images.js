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

  // Product screenshots for the how-to guide (white-background device shots from mxcode.com -> WebP).
  const shots = [
    ["raw-gesture.png", "guide-gesture.webp"],
    ["raw-faceid.png", "guide-faceid.webp"],
    ["raw-folders.png", "guide-folders.webp"],
    ["raw-record.png", "guide-record.webp"],
    ["raw-attach.png", "guide-attach.webp"],
    ["raw-icons.png", "guide-icons.webp"],
    ["raw-backup.png", "guide-backup.webp"],
    ["raw-merge.png", "guide-merge.webp"],
    ["raw-import.png", "guide-import.webp"]
  ];
  for (const [srcName, outName] of shots) {
    await sharp(path.join(root, "images", "source", srcName))
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(out(outName));
  }
  console.log("wrote guide-*.webp (" + shots.length + " files)");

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
