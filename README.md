# SPR GROUP LLC — Public Website v1

Static public website for **SPR GROUP LLC** (staffing and recruiting: we find, screen and deliver workers for client companies). Copy is generic and national on purpose: no state or city is named as territory, because SPR will sell across the United States and the U.S. Virgin Islands. Public copy never names specific trades (insurance rule); it says "laborers and general construction personnel".

## Template used

- **ScrewFast** — github.com/mearashadowfax/ScrewFast (MIT license, verified in the bank's catalog at `~/workspace/web-template-bank/CATALOGO.md`; local copy at `~/workspace/web-template-bank/ScrewFast/`).
- Why this one: it is the bank's construction/industrial template — sober industrial visual language, firm blocks, heavy headlines, site photography. Suited to a serious staffing company; no startup-toy look.
- How it was used: the site follows ScrewFast's section architecture (split hero, clients/features bands, feature grid, testimonials/CTA rhythm) and its design-token approach (CSS custom properties in the style of its `global.css` theme), rethemed with SPR tokens:
  - Palette: deep steel navy `#0d1b26` + slate grays, one restrained signal-amber accent `#e8a33d`. Explicitly NOT the orange-and-white default.
  - Corners: sharp, 3px radius maximum everywhere.
  - Type: Archivo (headings, heavy weights) + Inter (body).
  - Hero: clean split (copy left, photo right), no floating promo cards over the photo.
- Photos: free stock photos from Unsplash (workers of different types on job sites), referenced by URL in `index.html`. They are generic stock, not SPR's own crews.

## Pages

| File | What it is | Status |
|---|---|---|
| `index.html` | Home: hero, how it works for employers (4 steps), why SPR, for workers, contact CTA | Real content, v1 |
| `apply.html` | Worker application form: name, phone, email, city, type of work experience, availability, SMS consent checkbox with opt-in language | **Front-end only.** Not wired to anything yet; it wires to GoHighLevel in a later phase |
| `privacy.html` | Privacy Policy, incl. text-messaging section and the no-sharing-of-mobile-info clause | Real content; needed for the A2P messaging registration |
| `terms.html` | Terms & Conditions, incl. text messaging terms (STOP/HELP, rates, consent not a condition) | Real content; needed for the A2P messaging registration |
| `login.html` | Supervisor login screen (Jairo) | **Placeholder mock.** Fields are disabled on purpose |
| `assets/css/style.css` | All styling, SPR design tokens | Real |

## Placeholders and what is NOT done

- **Supervisor dashboard (phase 2):** `login.html` is only a visual placeholder. The real dashboard (Jairo logging in to see his orders, candidates and conversations) is a later phase. **Meanwhile Jairo works directly inside GoHighLevel**, which is where the pipelines, conversations and workflows already live.
- **Apply form wiring:** the form does not submit anywhere yet. Next phase: connect it to GoHighLevel (form/webhook into the staffing subaccount) so applications land in the CRM and Rebeca can follow up.
- **Contact email:** the site shows `info@sprgroupllc.com` as the office email. Confirm or replace with the final domain/email once SPR's domain is set.
- **No deployment:** this folder is not published anywhere. It is a local v1 for review.

## How to preview

Open `index.html` in any browser (double-click the file, or serve the folder with any static server, e.g. `python3 -m http.server` inside this folder and visit `http://localhost:8000`). An internet connection is needed for the Google Fonts and the Unsplash photos to load.
