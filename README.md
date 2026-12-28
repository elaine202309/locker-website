# Locker Pro — website

Static marketing and support site for **Locker Pro – Password Manager** (App Store ID `1378182799`), an iPhone/iPad password manager and private vault by MXCode.

- **Live URL:** https://locker.mxcode.com/ (custom domain, Cloudflare-proxied; `CNAME` in the repo)
- **Repository:** https://github.com/elaine202309/locker-website (public, `main`, site served from the repo root)
- **GitHub Pages URL:** https://elaine202309.github.io/locker-website/ — now 301-redirects to the custom domain
- **App Store:** https://apps.apple.com/us/app/locker-pro-password-manager/id1378182799
- **Support:** support@mxcode.com
- **Stack:** plain HTML/CSS/JS, no build step. `tools/` scripts are for asset generation and QA only and are not needed to serve the site.
- **Language:** English. The app itself is localized in EN / FR / DE / JA / KO / ZH-Hans / ZH-Hant / ES; the site is not localized yet.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Hero, trust strip, features, unlock methods, attachments, security model, backup, FAQ, CTA |
| `how-to-use.html` | Six-step setup guide, CSV import, troubleshooting (HowTo JSON-LD) |
| `support.html` | Contact, common fixes, subscription/billing help |
| `privacy.html` | Site and app privacy policy |
| `terms.html` | Terms of use |
| `404.html` | Not-found page |
| `blog.html` | Blog index (featured post card) |
| `blog/how-to-store-passwords-on-iphone-without-an-account.html` | First article, with product screenshots and FAQ JSON-LD |
| `blog/how-to-import-passwords-from-excel-or-csv-into-your-iphone.html` | Second article: CSV/Excel import guide |
| `blog/how-to-back-up-passwords-to-icloud-and-restore-on-a-new-iphone.html` | Third article: iCloud backup, rules and restore on a new iPhone |

Every blog article carries an inline `.article-cta` card right after its lede paragraph; the CTA headline/description must be written specifically for that article.
| `sitemap.xml`, `robots.txt`, `llms.txt` | Crawler metadata |

## Local preview

No Python is installed on this machine. Use the bundled Node server:

```sh
cd /c/Users/elain/locker-website
node tools/serve.js 8123
# open http://localhost:8123/
```

Add `?static` to any page to disable scroll-reveal animations (useful for screenshots).

```sh
# full-page screenshot, animations settled
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu \
  --hide-scrollbars --virtual-time-budget=5000 --window-size=1440,8200 \
  --screenshot=home.png "http://localhost:8123/?static"
```

## Rebuild assets

```sh
node tools/prepare-images.js   # icon sizes + og-cover.png (headless Chrome)
node tools/make-qr.js          # App Store QR code
node tools/check-links.js      # local links, assets, anchors, ids, meta
node tools/make-sitemap.js     # regenerate sitemap.xml from root HTML pages (domain read from CNAME)
```

`prepare-images.js` and `make-qr.js` load `sharp` and `qrcode` from `C:/Users/elain/imgtool/node_modules`. The source icon lives in `images/source/` and is gitignored.

## Deploy

Deployed on 2026-12-14: public repo `elaine202309/locker-website`, GitHub Pages from `main` / `/ (root)`. Pushing to `main` triggers a rebuild in about a minute. The custom domain `locker.mxcode.com` was bound on 2026-12-15 via the Pages settings (GitHub wrote `CNAME`) and is proxied through Cloudflare — all canonical, OG and sitemap URLs now use `https://locker.mxcode.com/`.

If the domain changes again, replace the absolute URLs in every HTML file, `sitemap.xml`, `robots.txt`, `llms.txt`, and update `CNAME`. All in-site links are relative.

## Content sources and constraints

Facts were pulled from the iTunes Lookup API and the App Store listing on 2026-12-14:

- Version 2.2; released 2018-08-10; requires iOS/iPadOS 15.6+; iPhone + iPad universal.
- 4.8 average rating from 245 US ratings at the time of writing. These figures change — re-check before a big launch.
- Free download with an auto-renewing Locker Pro subscription (US tiers observed: $1.49/month, $2.99/quarter, $9.99/year). **The site intentionally does not publish prices**; it points to the App Store and in-app purchase screen.
- Advanced tools named as subscription features: iCloud backup and restore, CSV import and export, data self-destruct. Import/export and iCloud restore were confirmed as subscription-only by the developer on 2026-12-14. Face ID, Touch ID and the password generator are free for all users (also confirmed 2026-12-14). The backup cards carry a yellow `PRO` tag on all three cards.
- Face ID and Touch ID are both supported for free users. The App Store description names fingerprint; the developer confirmed Face ID support on 2026-12-14.
- The App Store description lists text, hand-drawn notes and photos. Voice recordings appear in the developer’s own product page and screenshots; the site includes them. Re-verify in the current build.
- Security copy deliberately avoids algorithm names, “military-grade”, “unhackable” and absolute guarantees. Keep it that way. The site does state, as the app description does, that the developer cannot decrypt the vault or reset the passcode.
- Marketing figures “100k+ downloads” and “since 2018” come from the developer’s mxcode.com product page and the App Store release date.

### Visual content

The how-to guide places product screenshots (`images/guide-*.webp`: gesture, Face ID, folders, record editor, attachments, icon picker, backup, merge rules, import) under the matching steps. They are white-background device renders from mxcode.com’s Locker page; `tools/prepare-images.js` builds them from `images/source/raw-*.png` (gitignored). The App Store marketing posters are not used on the site. The phone screens in the hero, unlock and records sections are **hand-built HTML/CSS mockups**, not App Store screenshots. The store screenshots are from an older iOS design and would look dated; the mockups follow the app’s blue-and-cyan visual language and real feature set. Do not present them as literal screenshots in alt text or captions.

## Design

- Deep navy `#04101f` (safe-like dark sections), electric blue `#1264e8`, cyan `#3ecbf2`, PRO yellow `#ffc21b`, ice background `#eef5ff`.
- Typography: system SF Pro stack, tight 800-weight headings; mono labels for security/technical details.
- Signature elements: the shield-L mark, the rotating vault dial in the security section, CSS iPhone mockups, grid-line textures.
- The app icon is the only raster brand asset; favicon and OG card are derived from it.

## Before launch checklist

- [x] Deployed to https://locker.mxcode.com/ (custom domain bound 2026-12-15).
- [ ] Cloudflare: keep `http://` → `https://` redirect on (Always Use HTTPS), since GitHub-side certificate stays unissued behind the orange cloud.
- [ ] Legal review of `privacy.html` and `terms.html` (governing law: PRC; Apple EULA linked).
- [x] Subscription gating confirmed 2026-12-14: Face ID, Touch ID and the password generator are free; iCloud backup/restore, CSV import/export and data self-destruct require Locker Pro.
- [ ] Verify voice recording in the shipping build.
- [ ] Re-check rating count and version before promotion.
- [ ] Confirm `support@mxcode.com` is monitored.
- [ ] Consider localization for the eight App Store languages; the site currently has no language switcher.
- [x] Google Analytics 4 (`G-VXXJZK74X7`) and Google Tag Manager (`GTM-NBJ283WS`) installed site-wide on 2026-12-15 (gtag.js + GTM head scripts + noscript iframe); the privacy page discloses both. If the GTM container later gets its own GA4 tag for the same ID, remove one of the two configs to avoid double counting.
- [ ] Add a cookie consent banner if visitors from the EEA/UK must opt in before Google Analytics loads.
