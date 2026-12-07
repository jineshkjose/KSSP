# ആരോഗ്യഗ്രാമം · Arogya Gramam (KSSP)

Health-awareness website for the **Arogya Gramam – courtyard gatherings** of Kerala Sasthra Sahithya Parishad (Thrissur District Conference, Wadakkanchery Region, April 2027), in Malayalam and English.

Developed by **Kerala Sasthra Sahithya Parishad, Aryampadam Unit**.

## Pages (menu)

| File | Menu | What's on it |
|---|---|---|
| `index.html` | ഹോം / Home | What is health (WHO), Kerala's health achievements and challenges, why the Parishad is doing this, real health |
| `lifestyle.html` | ജീവിതശൈലി രോഗങ്ങൾ | Lifestyle diseases, diabetes, BP, cholesterol, obesity, BMI chart + BMI calculator, prevention |
| `food.html` | ഭക്ഷണവും പോഷണവും | Food and calories, nutrients, calories and sugar, Kerala meal plates (men/women), energy balance, healthy food |
| `recipes.html` | ആരോഗ്യകരമായ വിഭവങ്ങൾ | The 10 healthy recipes (from `data.js`) with PDF downloads |
| `videos.html` | വീഡിയോ ക്ലാസുകൾ | The 11 YouTube video classes (Part 6 coming soon); topic pages also show the matching video |
| `apps.html` | ആപ്പുകൾ & ഡൗൺലോഡ് | KSSP Arogyam Android app (APK link + QR) and all downloads |

The മലയാളം / English switch is at the top right of every page. Links can open a language directly: `?lang=ml` or `?lang=en`.

## Other files

| File / folder | What it is |
|---|---|
| `site.css`, `site.js` | Shared design, menu, language switch, BMI calculator, plate tabs |
| `recipes.css`, `recipes.js`, `data.js` | Recipe page; all recipe text is in `data.js` |
| `print.html`, `build-pdf.sh` | Rebuild the recipe PDFs after editing `data.js` (`sh build-pdf.sh`, needs Chrome) |
| `images/` | Recipe photos; `images/ag/` slide photos; `images/plates/` Kerala plate photos; `images/logo/` logos; `app-qr.svg` |
| `downloads/` | Recipe PDFs (ML/EN), Arogya Gramam presentation, BMI record sheet, QR poster |
| `fonts/`, `fonts.css` | Manjari and Noto Sans Malayalam web fonts (SIL Open Font License) |

## Adding a video

In `gen.py`, add the part to `VIDEOS` (YouTube id, titles, length) and run `python3 gen.py`. Without `gen.py`, copy one `vcard` block in `videos.html` and change the YouTube id (the part after `youtu.be/`).

## Adding another app

In `apps.html`, copy the app card (the block with the QR code), change the name, link and QR image, and remove the "More apps coming soon" box if you like. A QR image can be made at any free QR generator, saved in `images/`.

## Publishing

Upload everything in this folder to the `Arogyam-Website` folder of the GitHub repo. GitHub Pages updates in 1–2 minutes.
Live: https://jineshkjose.github.io/KSSP/Arogyam-Website/
