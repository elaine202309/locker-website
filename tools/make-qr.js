/* Generate the App Store QR code used on the home page.
   Run: node tools/make-qr.js */
const path = require("path");
const fs = require("fs");
const QRCode = require("C:/Users/elain/imgtool/node_modules/qrcode");

const url = "https://apps.apple.com/us/app/locker-pro-password-manager/id1378182799";
const out = path.resolve(__dirname, "..", "images", "qr-appstore.svg");

QRCode.toString(url, {
  type: "svg",
  errorCorrectionLevel: "M",
  margin: 0,
  color: { dark: "#04101f", light: "#ffffff" }
}).then((svg) => {
  fs.writeFileSync(out, svg);
  console.log("wrote", out);
});
