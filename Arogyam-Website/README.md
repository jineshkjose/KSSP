# ആരോഗ്യകരമായ വിഭവങ്ങൾ · Healthy Recipes (KSSP Arogyam)

A small static website with 10 healthy recipes, nutrition values, and downloadable PDFs in Malayalam and English.

## Files

| File | What it is |
|---|---|
| `index.html` | The web page (Malayalam / English switch at the top right) |
| `data.js` | All recipe text in both languages — edit recipes here |
| `print.html` | Print layout used to make the PDFs |
| `downloads/` | `Arogyam-Healthy-Recipes-Malayalam.pdf`, `Arogyam-Healthy-Recipes-English.pdf` |
| `images/` | Recipe photos (`01-…jpg` to `10-…jpg`) and `00-cover.jpg`, sized for the web (1200 px wide) |
| `fonts/`, `fonts.css` | Manjari and Noto Sans Malayalam web fonts (SIL Open Font License) |
| `build-pdf.sh` | Rebuilds both PDFs after you edit `data.js` |

## Put it on GitHub Pages

1. Copy all these files into your GitHub repository (keep the folder structure).
2. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)` (or the folder you used).
3. The site appears at `https://<user>.github.io/<repo>/`.

Direct links you can share:

- Malayalam page: `https://<user>.github.io/<repo>/?lang=ml`
- English page: `https://<user>.github.io/<repo>/?lang=en`
- Malayalam PDF: `https://<user>.github.io/<repo>/downloads/Arogyam-Healthy-Recipes-Malayalam.pdf`
- English PDF: `https://<user>.github.io/<repo>/downloads/Arogyam-Healthy-Recipes-English.pdf`

## Adding a recipe or a language

- New recipe: copy one block in `data.js` (both `ml` and `en`), set its `image:` to a new file in `images/` (JPG, 4:3, about 1200 × 900), edit, then run `sh build-pdf.sh`.
- New language (e.g. Hindi): add a `hi` block to `ui` and to every recipe in `data.js`, add a button in `index.html`, and add `hi` to the loop in `build-pdf.sh`.

Nutrition values are approximate.
