# Wedding invitation · Lim Sochanith & Touch Nak

A static website. Host it free on **GitHub Pages**.

## 1. Put it on GitHub (about 5 minutes)
1. Sign in at github.com → **New repository** → name it `wedding` → **Public** → Create.
2. Click **uploading an existing file**. Unzip this folder and drag **everything inside it** (index.html, generator.html, config.js, the `assets` folder, .nojekyll …) into the page. Click **Commit changes**.
   - Tip: if the `assets` folder will not upload by drag-and-drop, upload files folder by folder, or use GitHub Desktop.
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save.**
4. After about a minute your invitation is live at `https://YOUR-USERNAME.github.io/wedding/`.
5. Your guest link tool is at `https://YOUR-USERNAME.github.io/wedding/generator.html` (keep this address private).

## 2. Change the settings (config.js)
Open `config.js` on GitHub and click the ✏️ pencil icon:
- `WEDDING_DATE` – the real date (weekday + countdown update automatically)
- `MAP_URL` – your venue's Google Maps link (used by the QR code)
- `RSVP_URL` – your Google Apps Script URL (step 3)
- `GALLERY` – the list of gallery photos

Then **Commit changes**. The site updates in about a minute.

## 3. Connect RSVP to your Google Sheet
1. Open your Google Sheet → **Extensions → Apps Script**. Delete the old code and paste everything from `apps-script.gs`. Save.
2. **Deploy → New deployment → Web app** → Execute as: **Me** → Who has access: **Anyone** → Deploy → Authorize.
3. Copy the **Web app URL** (ends with `/exec`) into `RSVP_URL` in `config.js`.
4. Guests' answers appear as new rows (ឈ្មោះ, ចំនួនភ្ញៀវ, ការចូលរួម, សារជូនពរ, ពេលវេលា). Their wishes also appear in "ពាក្យជូនពរពីភ្ញៀវ" on the invitation. **To hide a wish, delete that cell or row in the sheet.**
5. If you edit the Apps Script later: Deploy → **Manage deployments → ✏️ → New version → Deploy** (the URL stays the same).

## 4. Guest names (generator.html)
1. Open `generator.html`, type the guest names (one per line, exactly as they should appear after ជូនចំពោះ).
2. Press **Generate links**. Each guest gets a personal link like `https://YOUR-USERNAME.github.io/wedding/?to=Name`.
3. Use **Telegram / WhatsApp / Copy message** to send it, or **Copy all** to paste into your Google Sheet. The list is saved in your browser so you can add guests later.

## 5. Replace the placeholder photos
Upload your own photos with the **same file names** (GitHub: open the folder → Add file → Upload files → Commit; same name replaces the old one):
| File | Where it shows |
|---|---|
| `assets/hero.jpg` | big photo at the top (portrait, about 900 × 1125) |
| `assets/story-1.jpg`, `story-2.jpg`, `story-3.jpg` | the three love-story photos (square) |
| `assets/gallery/01.jpg … 30.jpg` | photo gallery; add more files and list them in `config.js` |
| `assets/preview.jpg` | picture shown when the link is shared (1200 × 630) |
| `assets/music.mp3` | background music |

Keep each photo under about 400 KB (long side 1400 px or less) so the page loads fast on phones. Free tools: squoosh.app.

In `index.html`, change `YOUR-USERNAME` in the `og:image` line to your GitHub username so the link preview shows your photo.

## Notes
- The site is public. It asks search engines not to list it, but anyone with the link can open it.
- Keep the music file only if you have the right to use it.
