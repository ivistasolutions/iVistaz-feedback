# AI Creative Cup – Feedback (pages on DigitalOcean, results in Google Doc)

| File | Where it goes |
|---|---|
| `survey.html`, `dashboard.html`, `questions.js`, `iVistaz_Logo.jpeg` | DigitalOcean (same folder) |
| `Code.gs` | Google Apps Script, attached to the "iVistaz Feedback" Google Doc |

Flow: participant fills `survey.html` → it posts to the Apps Script URL → the script adds a row
to the table in the Google Doc. `dashboard.html` reads the same rows back.

## 1. Apps Script (backend, 5 min)

1. Open the Google Doc **iVistaz Feedback** → **Extensions → Apps Script**.
2. Delete everything, paste in `Code.gs`. Change `DASHBOARD_KEY` to your own password. Save.
   (Delete any old `Survey`, `Dashboard`, `Config`, `Logo` HTML files from the earlier version.)
3. Select **setup** in the toolbar → **Run** → allow access. A "Feedback responses" table appears in the Doc.
4. **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**
   (or **New deployment → Web app** if you have none). Execute as **Me**, Who has access **Anyone**.
5. Copy the **Web app URL** (ends in `/exec`).

## 2. Connect the pages

Open `questions.js` and paste the URL:

```js
ENDPOINT_URL: "https://script.google.com/macros/s/XXXX/exec",
```

## 3. DigitalOcean

Upload the 4 web files to the same folder. Either:
- **App Platform → Create App → Static Site** (from a GitHub repo containing the files), or
- a **Droplet** with Nginx: copy the files to `/var/www/html/feedback/`.

## Your links

- Survey: `https://your-domain/feedback/survey.html`
- Dashboard (organisers only): `https://your-domain/feedback/dashboard.html?key=YOUR_DASHBOARD_KEY`
- Raw results: open the Google Doc.

## Notes

- Don't edit the table's header row in the Doc (the row starting "Submitted at"); the script finds the table by it.
- Any change to `Code.gs` needs **Manage deployments → Edit → New version** to go live (URL stays the same).
- Changing question wording: edit `questions.js` (and `HEADINGS` in `Code.gs` if you want the Doc headings to match).
- A Google Doc gets slow past a few hundred responses; a Google Sheet scales better.
