# Marlowby: Project Context (BPA 365 Website Design and Development Team)

Last updated: Sunday, Dec 13, 2026, 11:30 AM Central. Upload this file to any AI assistant so it knows the project.

---

## 1. Who I am and how I want help

- High school student, Panther Creek High School (Frisco ISD, Texas), Panther Creek BPA.
- I'm the **team captain** and **code lead** (Anagh, Member ID 00272414).
- **Minimize my reliance on AI.** For code, act as a **tutor**: give me one step at a time, explain which tags/properties/methods to use, check my code, let me fix mistakes. Do not edit my files or write whole pages unless I explicitly say I'm out of time.
- Don't create new things I didn't ask for. Base decisions on our existing documents.
- Give step-by-step instructions I can paste into a doc or follow.
- Every AI use must be disclosed on the AI Usage and Documentation Form (event is AI Level 2: allowed with citation). So far: Claude (chat) and Claude Code (Anthropic). Add any new AI tool you are.
- Check weekdays carefully. Dec 13 = Sunday, Dec 14 = Monday, Dec 15 = Tuesday, Dec 16 = Wednesday.

## 2. The event

- **Topic:** *Marlowby: Explore Your City, One Box at a Time.* A monthly subscription box of local products, small businesses and culture from a different U.S. city. Build its official website.
- **Required features:** homepage introducing Marlowby; subscription plans/pricing; featured cities or example boxes; info about local businesses/products; sign-up or call to action; About with mission of supporting local communities.
- **Automatic zero** for: not following the topic, breaking copyright/fair use rules, or not citing AI use. Every image, font, graphic element and fact must be cited (including our own work).
- **Scoring (400):** Technical 300 = submission/formatting 10 (all-or-nothing), page layout 60, graphic media 60 (original graphics, not generic stock), content 60, technical 60 (cross-browser, validated code, JavaScript, flawless spelling), navigation 50. Presentation 100 = content knowledge 45, delivery 15, organization 15, judges' questions 10, timing 10, team members 5.
- **Presentation:** live format is 3 min setup, 10 min presentation (stopped at 10), 5 min questions. Recorded presubmission video: assume a **10-minute cap, aim for 8–9 min** (still confirm on WSAP 2026–27 pages 201–205). Professional dress (blazer, dress shirt, dress pants). Every member speaks and names their role.

### Presubmission (regional, RLC)
- Window **Dec 7 – Wed Dec 16, 6:00 PM**. No late submissions. One try each.
- Portal: BPA Student Competition Submission Site (upload.bpa.org). Team **365-S-0217331** has two rows:
  - **Technical:** one combined PDF: (1) clickable site URL, (2) Works Cited, (3) BPA Release Form for every member (WSAP p.18; parent signature if under 18), (4) AI Usage and Documentation Form for every member (WSAP p.19). File name **WDT-TeamID.pdf** (a summary table says WDDT; confirm in the portal's Instructions).
  - **Presentation:** URL link to the recorded video (YouTube Unlisted or Drive "anyone with the link").
- Finalists announced **Jan 8**. Finals (live) **Jan 16 at Reedy HS**. Site must also run offline on the presentation laptop for finals (save fonts locally then).
- FISD Parent Permission Form (+ Alt Transportation Form if not using district transport) due to the chapter.

## 3. Team

| Member | ID | Role |
|---|---|---|
| Anagh Tanniru | 00272414 | Captain, code lead |
| Abhiram Sappa | 00272406 | Team member (design: colors page, wireframes) |
| Ayansh Singh | 00272417 | Team member |
| Parth Singh | 00272438 | Content (copy, Works Cited, script) |

One member is graphics (logo, icons, city illustrations, photos). Design and content can build simpler pages (Local Makers, About) by copying the Home page structure.

## 4. Schedule (revised, current)

| Day | Plan |
|---|---|
| Sun Dec 13 | Build Featured Cities, Home sections; teammates build Local Makers + About; Credits page; swap in graphics; W3C validator, Lighthouse, phone + browser testing. **Freeze Sunday night.** Write the script. |
| Mon Dec 14 | Rehearse (timer), record in professional dress, upload video; build the PDF. |
| Tue Dec 15 | Team reviews video; test every PDF link in a private window; **submit**. |
| Wed Dec 16 | Backup only, until 6:00 PM. |

Backup plan: freeze Monday after school, record Monday night, submit Tuesday.

Shared checklist: Marlowby Countdown page https://claude.ai/artifact/QjtN8mWNbHYaCw6Y8RPuY9 (public; teammates tick tasks there). Plans/instructions also live in the Google Doc "BPA Districts Plan Website Design and Development Team" (tabs: Overview, Instructions per teammate, Code checklist, Website Content).

## 5. Technical setup

- **Repo:** https://github.com/anaghtanniru-max/marlowby (public). **Live site:** https://anaghtanniru-max.github.io/marlowby/ (GitHub Pages; wait 1–2 min after pushing).
- Hand-coded HTML, CSS, vanilla JavaScript. No libraries. Must pass the W3C validator.
- Files: `index.html`, `how-it-works.html`, `plans.html`, `cities.html`, `makers.html`, `about.html`, `subscribe.html`, `css/styles.css`, `js/main.js`, `js/animations.js`, `images/logo/`, `images/favicon/`, `images/icons/`, (planned) `images/photos/`, `images/city-art/`.
- Every page: skip link, shared header (logo image + "Marlowby" text link, nav with `id="nav-list"`, phone Menu button), `class="active"` + `aria-current="page"` on the current link, shared footer (link columns incl. Credits, tagline, copyright, fictional-company disclaimer), Google Fonts links, favicon links, `js/main.js` before `</body>`.
- New JavaScript goes at the bottom of `main.js`, wrapped in `if (element) { }` so other pages don't break. Controls that need JS are `hidden` in HTML and shown by JS (progressive enhancement).
- **CSS variables (`:root`)**: `--color-primary #16115E` (navy), `--color-accent #FF653F` (orange-red), `--color-secondary #3730AA` (blue), `--color-highlight #FFC85C` (yellow), `--color-bg #F7F5F0`, `--color-text #16115E`, `--color-light #ffffff`, `--color-error #B42318`, `--color-paper #FFFBF2`, `--color-line #E8E1D3`; fonts `--font-heading` Bricolage Grotesque, `--font-body` Space Grotesk, `--font-accent` Staatliches, `--font-script` Caveat; `--max-width 1140px`, `--radius 8px`. No raw hex codes outside `:root`.
- Contrast rules: white text never on orange-red or yellow. Orange buttons use navy text. Navy on white/yellow is fine.
- Image placeholders while graphics are unfinished: `<div class="img-slot ..." role="img" aria-label="[alt]"></div>` plus a comment with the future `<img>` line (same size), so swapping needs no CSS change.

## 6. Site status (from the repo, last push Sat Dec 12, 11:05 PM)

| Page | Status |
|---|---|
| Header/footer/phone menu (all pages) | Done: menu toggles open/close, label Menu/Close, Escape closes it |
| Subscribe | Done: validated form, plan radio cards, start month (shows city), gift yes/no reveals gift note, live order summary with shipping, personalized thank-you |
| Plans | Done: 3 cards, per-box/total price toggle, comparison table, gift section, policy line. Plan icons are placeholders |
| How It Works | Done: 5 steps with icons, what's in a box, FAQ with `<details>` |
| Home | Only the hero. Still needs: steps preview, this month's box, summary cards for other pages, sample reviews, closing call to action |
| Featured Cities | Not started ("Content coming soon") |
| Local Makers | Not started |
| About | Not started |
| Credits page | Missing, but footer links to `credits.html` (broken link until built) |
| Favicon, logo, step icons | Done |

**Known fixes:** stray `</section>` at line 55 in `about.html`, `cities.html`, `makers.html` (validator error). How It Works has **5** steps, but Home text says 4 steps; make them match. Savings labels: The Explorer shows +$6 shipping, but "Save $6 / Save $60" count box price only; either label "on box price" or change to "$24 / $132 including shipping" (ask Parth). Same numbers on Plans cards, table and Subscribe.

## 7. Content decisions (full copy is in the Google Doc, Website Content tab)

**Plans**
| Plan | Price | Items | Extras |
|---|---|---|---|
| The Explorer | $35/box monthly, +$6 shipping | 4–5 | City guide + maker story cards, skip a month, cancel anytime |
| The Season | $99 per 3 months ($33/box) | 4–5 | Free shipping, cards, skip a month |
| The Full Year ("Best value") | $360 per year ($30/box) | 5–6 | Free shipping, bonus maker gift, city poster set |
Any plan can be a gift with a printed card. Policy: skip or cancel before the 15th; boxes ship on the 1st and arrive in 3–5 business days.

**Cities** (one per month)
- Featured: January **Albuquerque, NM** (this month; "Red or green?"), February **Lafayette, LA** (Festival International, 1987), March **Boise, ID** (Basque Block, ~16,000 Basque community, Jaialdi every 5 years), April **Modesto, CA** (motto "Water, Wealth, Contentment, Health"; almonds the county's top crop, ~$824M in 2024).
- Coming soon: May Tucson, June Columbus, July Savannah, August Providence, September Pittsburgh, October Birmingham, November Milwaukee, December Richmond.
- Subscribe start-month dropdown shows each month's city (January–May).
- Featured Cities filter regions: Southwest (Albuquerque, Tucson), West (Boise, Modesto), South (Lafayette, Savannah, Birmingham, Richmond), Midwest (Columbus, Milwaukee), Northeast (Providence, Pittsburgh). Plus a name search.

**Makers (fictional, labeled as such):** Mesa Verde Chile Co. and Cottonwood Clay Studio (Albuquerque), Bayou Bell Kitchen (Lafayette), Lauburu Kitchen and Foothill Jar Co. (Boise), Blossom Row Orchards (Modesto). Impact numbers are labeled "sample figures." Sample reviews are labeled as written for the project.

**Contact (fictional):** hello@marlowbybox.com, @marlowbybox on Instagram and Facebook.

**Writing voice:** plain, warm, a little funny, specific. Avoid AI-sounding patterns: repeated "Subscribe and…" endings, too many "every", lists of three everywhere, slogan-like maker quotes, stacked adjectives.

## 8. Graphics

- Logo: our team's sketch (open box with three buildings, sun, ribbon, star) redrawn as SVG in the palette, rounded corners, no words. `marlowby-logo.svg` (stamp frame on paper background, for presentation/PDF) and `marlowby-logo-transparent.svg` (site header). Disclose on AI form: Claude converted our sketch to SVG.
- Still coming from the graphics teammate: plan icons (`icon-plan-small/medium/large.svg`), 4 featured city illustrations (1200×800, `city-[name].png`), 8 coming-soon tiles (600×400, `tile-[city].png`), box photos (`photo-hero-box.jpg`, `photo-flat-lay.jpg`, product photos). File names lowercase with hyphens. Photos compressed (squoosh.app, under 300 KB). Alt text in an `alt-text` doc.
- Canva elements are allowed if licensed, cited and transformed into original designs (no templates, recolor to palette, combine elements, consistent style). Keep a list of every element for the Works Cited.

## 9. Works Cited sources (content teammate formats in BPA Style & Reference Manual style)

New Mexico Secretary of State "Red or Green?"; Festival International de Louisiane; 64 Parishes; Visit Idaho (Jaialdi); Wikipedia "Modesto, California"; 2024 Stanislaus County Agriculture Report (stanag.org); Visit Tucson "Food With a Past"; Experience Columbus (Somali community); Livability, Tasting Table, Trip.com (city research); BPA WSAP 2026–27; Google Fonts (Bricolage Grotesque, Space Grotesk, Staatliches, Caveat); Canva + every element used; original photos and illustrations by our graphics teammate; GitHub Pages; Claude and Claude Code (Anthropic). Coming-soon one-liners for Savannah, Providence, Pittsburgh, Birmingham, Milwaukee, Richmond still need sources checked.

## 10. Extras that put us ahead (only if required pages are done)

Lighthouse (Accessibility and SEO 90+, screenshot scores); custom `404.html`; unique title + meta description per page; page text still shows with JavaScript disabled. Presentation talking points: hand-coded, works without JavaScript, U.S. cities that fit the topic, original graphics, real JavaScript features, Lighthouse scores.
