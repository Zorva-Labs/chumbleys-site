# Changelog — Chumbley's Detailing

Newest first. One entry per session that changed this repo: what changed, why, what the client asked for, what is still owed. Infrastructure changes also go in `site.json` and `CLAUDE.md`. Entries dated before 2026-09-17 are reconstructed from git history; the reasoning behind them is in `CLAUDE.md` and in `~/fleet/docs/archive`.

## 2026-12-29 — leads branch rebased onto the analytics fixes
- Rebased the leads/SEO/CRO work onto main after the 2026-12-28 phone-tap and 2026-12-29 once-per-quote changes. The shorter quote form still counts `generate_lead` once and still leaves the `quote_sent` note for `/thanks/`.

## 2026-12-29 — A quote request counts once
- **Asked (Michael):** "Fix the over counting on all sites."
- **Was:** the quote form sent `generate_lead` to Google Analytics, and /thanks/ sent it again on every load, so each quote was at least two leads and a reload another.
- **Now:** the form counts it, once, and /thanks/ sends nothing. `/traffic` counts the arrival on /thanks/ only when the form left its one-read note, so a reload, a typed address or a trapped bot isn't a sent form.
- **Expect** leads in Google Analytics to fall by half or more.
- The changed script carries `?v=20261229`: `/assets/js/` is cached for a year, so a returning browser would have kept the old copy. Bump it with the next edit.
- **Owed:** nothing.

## 2026-12-28 — phone taps in Google Analytics
- **Asked (Michael):** "patch the live sites and deploy them", the live half of rulebook 59–60.
- **The phone tap:** the site now sends Google Analytics `phone_click` (the number and the page) on every tap of a phone link. It is a new event; nothing that was counted before changed.
- **The privacy page** says the tap is counted. The quote form opens the visitor’s own email, so there is no saved lead to put a click id on, and the visit cookie is unchanged.
- **Checked:** the repo's check passes, and after the deploy the live site was read back for each piece.
- **Owed:** nothing.

## 2026-12-22 — leads, click-to-call, trust, schema

- **Asked:** audit follow-up for leads, SEO, AEO/GEO and CRO. Phone, reviews and keys stay sourced from the repo; nothing invented.
- **Click-to-call:** the header keeps the red `tel:+16156703379` button with the full `(615) 670-3379`. At 900px and below a sticky bar holds Call / Text and Get a Quote. The header now actually sticks: `overflow-x` moved off `body` so `position: sticky` can work. `(615) 670-3379` is the number already on the site and in `src/facts.md`.
- **Form:** seven fields became name, phone or email, service, and an optional note. Vehicle and date sit in the note. CTA is GET MY FREE QUOTE. The honeypot stays. Turnstile loads only when `/api/turnstile` returns a site key from `TURNSTILE_SITE_KEY`; Siteverify uses `TURNSTILE_SECRET`. No key is in the repo.
- **Trust:** hero and form quote Megan S. and Mike L. and repeat verified facts only (mobile, water and power on the truck, free quotes, Mon–Sat 8a–7p). The unsourced 500+ / 5★ / 100% stats stay off the home page.
- **Schema / llms.txt:** LocalBusiness + AutomotiveBusiness + AutoRepair, contactPoint, Service nodes, FAQPage still written from the visible FAQ. AggregateRating of 3 quoted reviews is gone (`src/facts.md`: the Business Profile count is still `[NEED]`). `llms.txt` adds FAQ, quoted reviews, service URLs and the phone number.
- **Owed:** bind Turnstile keys on the Pages project when a widget exists, then deploy. Maddox still owes the Business Profile rating and count.

## 2026-12-22 — easier package selection

- Linked the existing package comparison from the home hero. Booking an existing Sidekick, Hero or Legend package now prefills the matching current quote option; quote submission, contact fields and package prices are unchanged.

## 2026-11-18 — A page per service and a page per place within 30 miles of Gallatin

- **Asked:** the estate rule from Michael, 2026-11-07, that every site with a service area gets a page per city within 30 miles and a page per service (`~/fleet/docs/seo-standards.md` §19). The site already says "we come to you", so the business is mobile and the rule applies.
- **What:** 64 new pages, all live and submitted:
  - 5 service pages: `/mobile-detailing/`, `/interior-detailing/`, `/exterior-detailing/`, `/headlight-restoration/` and `/biweekly-detailing-plan/`.
  - 58 place pages at `/<city>-<st>/`. 47 are the Census places within 30 miles of Gallatin, from `site-kit cities` (`src/cities.json`), three of them in Kentucky (Franklin, Scottsville, Adairville). The other 11 are Metro Nashville communities, each taken by its ZIP area: Madison, Old Hickory, Hermitage, Donelson, Inglewood, East Nashville, Antioch, Whites Creek, Joelton, Bordeaux and Green Hills.
  - The hub `/service-areas/`, which names all 58.
- **How it is built:**
  - `src/pages.mjs` generates every new page into `dist/`; `build.mjs` calls it. It takes the structure from `src/data.mjs`, the words from `src/content/services.mjs` and `areas-1…4.mjs`, and the figures from `src/content/places.json` (`scripts/place-facts.mjs`, ACS 2020–2024 5-year).
  - The head, header and footer come from `about.html`.
  - Each page has a visible breadcrumb and a BreadcrumbList, a TL;DR, three question-headed sections, a fact card that cites the Census figures, the six nearest places, the service links, four FAQs (FAQPage written from the page) and the call to action.
  - The home page gained a "WHERE MADDOX DRIVES" section grouped by county; the build writes it between the `areas:` markers. The nav and footer gained an Areas link, and each service card gained a link to its page.
  - The build also adds the new pages to the sitemap and the place list to `llms.txt`. `site.json` gained `serviceArea` and `build.check`.
- **Words:** written on Opus, from `src/facts.md` and the place's own figures only. There are no named roads, landmarks, jobs or customers. The six towns the business itself lists are called "on the list". Every other place says it is off the list and that a call or text settles whether the drive works. Nothing promises travel.
- **Checked:**
  - `site-kit check` passes. Its four remaining warnings predate this work: the CSP's unsafe-inline, the 3-review aggregateRating, the unsourced Review, and the 13 `[NEED:]` facts.
  - The shared-sentence, TL;DR, chunk and title checks are clean, and `fleet audit` shows nothing new for this site.
  - In the browser at 375 and 1024: no horizontal overflow, and every link is at least 44 px tall.
  - Live: all 67 sitemap URLs answer 200.
  - IndexNow accepted 65 URLs, and the sitemap was resubmitted to Search Console and Bing.
  - `service-area.mjs` shows chumbleys with no gaps.
- **Doubts the writers flagged, worded carefully on the pages:**
  - Hartsville's population includes people not living in households.
  - White House reaches into Sumner County.
  - Goodlettsville straddles two counties, and its page says so.
  - Walterhill, Tuckers Crossroads, Norene, Greenvale, Mitchellville, New Deal and Graball rest on small samples, so their pages say "about" and "the estimate".
  - Bransford's census place records no residents, and its page says so.
- **Still owed:** from Maddox: whether he drives into Kentucky and how far he travels outside the six listed towns. Once he says, the off-list pages can say it, and `site.json → serviceArea` can name the states. The smallest places' pages are thin by nature and should gain a line of their own once he has done a job there.

## 2026-11-18 — The two check failures cleared, so the breadcrumbs went live

- **Asked:** Michael, 2026-11-18: "Yes, fix them". This clears the two older `site-kit check` failures that held back the breadcrumb deploy below.
- **paymentAccepted removed:** "Cash, Credit Card, Debit Card, Venmo, Cash App" is gone from the home page's schema and from `llms.txt`. It came from the 2026-05-01 SEO pass with no recorded source, and no page showed it. `src/facts.md` still holds the `[NEED:]` for how customers pay. Once Maddox confirms it, it can go back on a page and in the schema.
- **Contrast:** the blue moved from `html, body` to `html` alone, and `body` keeps `color: var(--ink)`. The page renders exactly as before. Checked in the browser that no text sits in ink on the blue: everything on the blue is white or yellow, and the ink text is on the paper panels. The old rule declared ink on blue, which is the pairing the check measured at 3.87:1.
- **Deployed** with `fleet deploy chumbleys`, and IndexNow accepted 3 URLs. The check passes with two warnings that predate today: a 3-review aggregateRating, and one Review with no source.
- **Still owed:** the payment facts, from Maddox.

## 2026-11-18 — Breadcrumbs rooted at "Gallatin Car Detailing" (deployed later the same day)

- **Asked:** Michael, 2026-11-18: "all sites present and future should use bread crumbs and never use Home for the homepage it should be a keyword that makes sense."
- **What:** `about.html` and `privacy.html` gained a visible breadcrumb (`nav.crumbs`, a small paper pill under the header in the comic-panel style, CSS appended to `styles.css`) and their BreadcrumbList root changed from "Home"; the home page's JSON-LD list also reads it at position 1. The root crumb reads **Gallatin Car Detailing** in both the visible crumb and the BreadcrumbList (position 1, item the home URL). The home page, 404 and noindex pages are untouched. `site-kit check` Breadcrumbs pass. **Not deployed.**
- **Still owed:** deploy. `site-kit check` still fails two older, unrelated items: schema `paymentAccepted` has no matching payment facts in `src/facts.md`, and `html, body` contrast is 3.87:1 (var(--ink) on var(--hero-blue)). Fix those, then build and deploy.

## 2026-11-16 — The client's own /traffic password

- **Michael:** "for every site with a traffic page that is for a client and live. generate a traffic page password and email it to them. Do not remove any existing passwords."
- **What:** `functions/_lib/auth.js` takes a fourth password, the Pages secret `TRAFFIC_CLIENT_PASSWORD` (the `// client-password:` blocks, from traffic-kit `bin/client-password.mjs`). Its value was generated today into `~/.env` as `CHUMBLEYS_TRAFFIC_CLIENT_PASSWORD`, named in `site.json → traffic.clientPasswordEnv`, and never goes in this repo. The site's own password (`CHUMBLEYS_TRAFFIC_PASSWORD`) and our two agency passwords are unchanged.
- **Deployed** with `fleet deploy` so the secret binds, and checked live on https://chumbleysdetailing.com/api/traffic/auth: the client password, the site's own and both agency passwords each sign in (200); a wrong one is refused (401).
- **Emailed** to chumbleysdetailing@gmail.com the same day, From michael@nashvilleswebdesign.com, on Michael's "send all except threestone" (`traffic-password-letter.mjs`, Gmail message 1a1e522c13f38e63): the link, the password and one line on what the page shows.
- **Still owed:** nothing.

## 2026-11-05 — Geo gate opened to Canada and the UK

- **What:** `GEO_ALLOW` went from `US` to `US,CA,GB` (GB is Cloudflare's code for the UK). The middleware and the lead endpoint read it, so both opened together. The privacy page's gate sentence and the /traffic country help follow it, and the block page's title now says "Not available in your region".
- **Why:** Michael, 2026-11-05: "open up all sites to USA, Canada and UK." It is the estate default now (rulebook rule 44).
- **Owed:** nothing.

## 2026-10-26 — /traffic sign-in: a Show button in the password box

- **What:** the password box on `/traffic` has a Show / Hide button inside its right edge, so a password typed on a phone can be read back before it is sent (traffic-kit `bin/add-show-password.mjs`, 7b52481).
- **Why:** Michael, 2026-10-26: "Show the password on all login screens". One agency password has `$` and `!` in it and is easy to mistype.
- **Owed:** nothing.

## 2026-10-26 — /traffic sign-in: stray spaces ignored, a blocked sign-in says so

- **Why:** Michael, 2026-10-26: Terry's password was not opening Noctis Aurora's `/traffic`, yet that live sign-in accepted both agency passwords and the site's own. Two ways a right password reads as wrong were closed on every site: a space or line break pasted in with it, and a request refused before the password was checked (the US-only gate, a Cloudflare block), which the form reported as "That password is not right."
- **What:** `functions/_lib/auth.js` → `checkPassword` trims the typed password before comparing (`login-trim` block); the sign-in form in `traffic.html` shows our endpoint's own error as a wrong password and, for anything else, names the HTTP status and says the password was not checked (`login-error` block). Both lifted from traffic-kit's template by `bin/add-login-hardening.mjs`. Sessions are still signed with the stored `TRAFFIC_PASSWORD`, so nobody was signed out.
- **Owed:** nothing.

## 2026-10-26 — site.json records the Cloudflare zone id

- **Why:** the estate zone sweep of 2026-10-26 (`~/fleet/reports/zones/2026-10-26.md`), run after a zone was found purged while its manifest went on naming it. This site's zone is healthy and active, but `site.json` never recorded its id — so `fleet monitor` was handed `zone_id: null` and could not check the zone's SSL, DNS or country rules at all.
- **What:** `site.json → cloudflare.zoneId` set to `b53ba70a35bd8a34bce106121a5497aa`, read from the Cloudflare account and verified against chumbleysdetailing.com the same day.
- **Owed:** nothing.

## 2026-10-24 — every inquiry says where it came from
- **What Michael asked:** "all forms are supposed to send the traffic info with the lead form info." Here the quote form opens a pre-filled email in the visitor's mail app (mailto:), so nothing about the visit reached the inbox.
- **What:** the edge already keeps the visit's entry in the HttpOnly `ts_src` cookie; a page cannot read it, so `functions/api/visit.js` (new, site-kit's copy, with `functions/_lib/visit.js`) reads it from a same-origin GET and answers with the rows, in the words `/traffic` uses (Direct reads Direct/ChatGPT). `assets/js/lead-source.js` (site-kit's copy, loaded by `index.html`) asks for it the first time someone starts on a form, and the quote form's mailto handler carries it at the end of the email body in its short form (Source, Campaign, Referred by, Landed on, Form on, Device — not the area or the network, since the visitor sees the body before they send it), with the channel at the end of the subject. Nothing waits on it: a form sent before the answer arrives goes as it was. Nothing is stored and `/api/visit` logs nothing.
- **Checked:** live: a visit landing from bing.com with a test `utm_source` gets the cookie and `/api/visit` answers with Source, Campaign, Referred by, Landed on and Form on. The form itself was not sent, so the owner got nothing.
- **Owed:** nothing.

## 2026-10-23 — Direct is called Direct/ChatGPT on /traffic

- **Why:** Michael, across the estate ("every site present and in the future"). A visit with no referrer is most often an AI assistant now — ChatGPT and the rest send none when a link is opened inside their app or pasted — so that traffic has always landed in Direct, while `/traffic` explained Direct as "someone who typed the address or used a bookmark". Wrong, and read as "they already knew us".
- **What (`traffic.html`), the four edits `~/traffic-kit/bin/add-direct-chatgpt.mjs` makes:** the legend and `chName` say **Direct/ChatGPT** wherever a channel is printed — the rows, the chips, the summary line; the channels card now says no referrer was sent at all, that most of that is an AI assistant, and that the **AI assistants** channel is therefore the floor and not the total; the leads card says what **Unknown** means — no visit cookie came back, so the edge never saw that visit begin (a page left open since the browser last closed, or a browser that keeps none).
- **Display only.** The classifier and the stored channel stay `Direct`, so the edge log, the rows and every figure already recorded still line up; nothing was backfilled (Michael's standing rule: leave the data alone, fix it for future).
- The wording and the patcher are the kit's (`~/traffic-kit/CHANGELOG.md`, 2026-10-23), so a new site gets it from the template.

## 2026-10-11 — billing recorded in site.json
- **What Michael asked:** "fix the stripe subscription issues that you keep reporting" — the estate monitor's "No Stripe subscription recorded" notice on this site.
- **What changed:** `site.json → billing` now records the existing $57/mo Stripe subscription sub_1TSlVtDmvNoGaAxPROuxbOWg (customer cus_URepvtB85w7Cw0, Maddox Chumbley, billed on the 2). Nothing on the site changed; no deploy. The monitor's billing check reads the subscription from here (`fleet index` pushes it) and watches it for past-due, canceled or cancel-at-period-end from now on.

## 2026-10-09 (estate scan Phase 4: titles, FAQs, taps, contrast, robots, US geo-gate)
- **Why:** the 2026-10-09 estate scan (plan row 4.17, review B.md section 1): 52 impressions and 0 clicks a week, all on `/`, with a brand-first home title; the header phone link under 44px and "VROOM!" under 4.5:1; robots without `/traffic`; `GEO_ALLOW` empty against the US-only rule; `google.gsc` null; site-kit's new checks. The client asked for nothing here.
- **Home (`index.html`):** title "Chumbley's Auto Detailing — Mobile Detailing Gallatin TN" → "Car Detailing in Gallatin & Hendersonville, TN | Chumbley's" (59); description → "Mobile car detailing at your driveway in Gallatin and Hendersonville, TN: hand wash from $109, wax and interior shampoo from $189. Call or text (615) 670-3379." (159). The review's suggested wording ran 66 and 178 and put wax in the $109 package, which has none. A line under the H1: "Mobile car detailing in Gallatin and Hendersonville, TN. Call or text (615) 670-3379." The interior panel opens with what is done and the $189 Hero price, linked to the pricing. Two FAQs (9 now): the cost of mobile detailing in Gallatin, and whether he needs your water or power, both from facts already on the page.
- **`/about`:** a four-question FAQ (who Maddox is, how he started, what he cleans that others skip, how to book), each from the origin story and the contact facts; the build writes its FAQPage. The first answer links the home page as "mobile car detailing service for Gallatin and Hendersonville" (one owner for the query).
- **Schema:** the home WebPage has an `@id`, name, `isPartOf`, `about` and `dateModified`; the AboutPage has `dateModified` (lastmod keeps both current); `founder` points at the `#maddox` Person, which gains its `/about` url (and an image on /about); `hasMap`; the breadcrumb's "Meet Maddox" is `/about`.
- **Taps and contrast (`styles.css`, `?v=20261009a`):** at 375px the header's four social icons pushed the phone link to 370–455px, off the screen; on phones the header now shows the logo and the phone link (44px), the icons stay in the footer. Social links, footer links, the footer phone and email, the hero phone and the credit all have 44px tap areas. A deeper red (`--hero-red-deep #a80f0c`) behind "VROOM!" and the POW!/ZAP! arrows and on the drop cap and emblem; `--hero-red` a shade darker (#e3140f → #df130e) so red on the paper panels holds 4.5:1. No wording changed.
- **Technical:** `robots.txt` repeats `/traffic`, `/api/` and the two image rules in the `*` group and in five named AI-crawler groups; `GEO_ALLOW = "US"` (crawlers exempt by user agent), recorded in `site.json → geo`; `site.json → google.gsc` = `sc-domain:chumbleysdetailing.com`; the CSP's script-src names googletagmanager.com; llms.txt says no "Closed Sundays" (no page does) and adds the package times, the truck rule and the /about link; `build.mjs` keeps 8 unreferenced originals (4.2 MB) out of `dist/` and ships a real `favicon.ico` (the /traffic page linked a missing one).
- **Checked:** `site-kit check` 9 problems and 10 warnings before → 2 and 4 after. In the browser pane at 375px: the home hero, strapline and header phone link, the /about FAQ; no page wider than the screen.
- **Deployed** `690cbec8`; submitted (IndexNow 2 URLs 200, Search Console, Bing). Live: the new title, the /about FAQ, `favicon.ico` 200, `logo-full.png` 404, the CSP names googletagmanager.com, www still 301s. `robots.txt` on the domain served the edge's cached copy for a while (`Cache-Control: max-age=86400`); the deployment and an uncached request serve the new one.
- **Left per Michael's instruction:** the aggregateRating (5 from 3) and its three Review nodes, "500+ Cars Detailed", "5★", "100% Satisfaction", `paymentAccepted` and the llms.txt payment and "5-star Google reviews" lines, "no pressure, no upsells", every other claim; the `mailto:` quote form; no phone change.
- **Still failing or warning, and why:** `paymentAccepted` (a claim, left); `html, body` 3.87:1 is the body's declared ink on the page blue, and no text renders there (every text block sits on a paper, pink or yellow panel; the blue carries only the stroked headings and buttons); the site-wide CSP keeps `'unsafe-inline'` because the gtag loader, the intro and the quote form's script are inline, and the form stays as it is; `rating-thin` and `review-source` wait on Maddox; the 13 `[NEED]` facts.
- **Owed (Maddox Chumbley):** a real photo of him and the truck; three to six lines in his words; the source for 500+, 5★ and 100% (or none); the payment methods; the year he started, license and insurance; his Google review count and rating, and the platform of each quoted review; one fact for each town before any Hendersonville or headlight page.

## 2026-10-09 (www -> apex 301)
- **Why:** the 2026-10-09 estate scan: `www.chumbleysdetailing.com` served a full duplicate of the site.
- **Changed:** `/migrate www chumbleys --dns`: a www -> apex 301 at the top of `functions/_middleware.js` (path and query kept, `/.well-known/` left alone) and a zone redirect rule www -> apex. The `*.pages.dev` noindex was already in `_headers` and the middleware. The home page canonical was already the apex.
- **Checked:** deployed; `curl -sI "https://www.chumbleysdetailing.com/x?y=1"` -> 301 to the apex with the query kept.
- **Left per Michael's instruction:** the quote form (still `mailto:`) and the aggregateRating were not touched.
- **Still owed:** nothing from this item.

## 2026-10-01 (the quote form's honeypot is display:none; an autofilled one is not a bot)
- **Why:** on 2026-10-01 cabinetmakerpro.com lost a real contact-form submission: Chrome autofilled its honeypot, which was only positioned off-screen, and the form treated the visitor as a bot. This form had the same shape: `_gotcha` sat at `left:-9999px`, and the page's script sends anyone with a filled `_gotcha` straight to `/thanks/` without opening the email. An autofilled real visitor would have seen the thank-you page and nothing would have reached the shop. Michael asked for the fix on every site with this pattern; the client asked for nothing here.
- **Changed (`index.html`):** `_gotcha` is `style="display:none"` (a browser doesn't autofill a field it can't focus; a bot reading the HTML still fills it). The submit handler now lets through a `_gotcha` value that copies the visitor's own name, email or phone (autofill), and still sends anything else to `/thanks/` unsent. The form stays a `mailto:`, so there is no server and nothing to log a drop to.
- **Checked:** `node build.mjs`; `site-kit check` the same 8 problems as before; the form script parses.
- **Deployed** `536bb4f5`. **Verified live:** on chumbleysdetailing.com the field computes to `display: none`, the new guard is served, and the console has no errors. **Submitted:** no sitemap URL changed, so nothing was sent.
- **Lost leads:** can't be measured. A dropped visitor reached `/thanks/` like a real one and fired no `generate_lead`, so no record tells them apart.

## 2026-09-29 (/traffic takes the agency passwords)
- **What:** `functions/_lib/auth.js` accepts our agency passwords beside this site's own `TRAFFIC_PASSWORD`, which is unchanged and still signs the session (`traffic-kit bin/add-agency-passwords.mjs`). The Pages secret `TRAFFIC_AGENCY_PASSWORDS` is stored on `chumbleys` and named in `site.json → cloudflare.secrets` (where the list exists) and `CLAUDE.md`.
- **Why:** Michael, 2026-09-29: keep every site's traffic password, and make the two agency passwords (`TRAFFIC_AGENCY_PASSWORD_1` and `_2` in `~/.env`) open every `/traffic`, this one and every future one.
- **Deployed** `d33d7bac`. The deployment binds `TRAFFIC_AGENCY_PASSWORDS` (secret_text) beside `TRAFFIC_PASSWORD`, `/api/traffic/auth` reports `configured: true` and a wrong password still gets a 401.

## 2026-09-28 (the preview hosts noindex every file: the `/migrate www` rule in `_headers`)
- **Why:** a live check on 2026-09-28 found `chumbleys.pages.dev` serving the site's files with no noindex: `chumbleys.pages.dev/assets/og-image.png` answered 200 with no `X-Robots-Tag`. The middleware noindexes everything on the preview host that reaches it, but `_routes.json` keeps `/assets/*` out of Functions, and the root `_headers` had no rule for the host. The estate standard is that `*.pages.dev` is never indexed, and `/migrate www` puts the rule in `_headers` so images are covered too. The check found the same on seven other sites, and Michael asked for that rule alone on all eight; the client asked for nothing here.
- **Changed:** the rule `/migrate www` writes, appended word for word to the root `_headers`, the one the build copies into `dist/`:
  - `https://:project.pages.dev/*` → `X-Robots-Tag: noindex, nofollow`, for `chumbleys.pages.dev`;
  - `https://:version.:project.pages.dev/*` → the same, for each deployment's own `<hash>.chumbleys.pages.dev`;
  - nothing else: the rest of `/migrate www` (its www → apex block and the domains) wasn't run.
- **Checked:**
  - `node build.mjs`: `dist/_headers` is the root `_headers` byte for byte, both rules in it. lastmod kept all 3 dates, since no page changed.
  - `site-kit check`: the same output as before the change, word for word (the 8 problems it already had).
- **Deployed** `6509383b`. **Submitted:** no page changed, so nothing was sent.
- **Verified live** (user agent `NashvillesWebDesignCheck`):
  - `chumbleys.pages.dev/assets/og-image.png` and `/styles.css`: 200 with `X-Robots-Tag: noindex, nofollow`. Before, the image carried none; `/styles.css` already had it, since it isn't under `/assets/` and so reaches the middleware.
  - `6509383b.chumbleys.pages.dev/assets/og-image.png`: the same.
  - `chumbleys.pages.dev/`: one `X-Robots-Tag: noindex, nofollow`, as before, not two. The middleware sets it with `headers.set`, which replaces a value already on the response.
  - `chumbleysdetailing.com/assets/og-image.png` and `/styles.css`: 200 with no `X-Robots-Tag`, as before.
- **Owed:** nothing for this.

## 2026-09-27 (Meet Maddox gets its own page; a privacy page; the facts file)
- **Why:** the estate's scanner (core 4.0, check `about-privacy`, rulebook rule 8) found neither an About page nor a privacy policy linked from the home page. The home page's "Meet Maddox" was an in-page anchor the scan doesn't count, and `/privacy` answered 404. Michael asked for both on every site that lacked them. The About page comes from the facts file and the owner's words, and when there are none, it waits for his word. **Michael (2026-09-27): "Build it from the site":** `/about` from what the home page, the schema and the reviews already say, the origin story moving there with the home page linking to it, nothing new added. Chumbley's form has a task of its own; it hadn't added these pages, so they were done here.
- **`/about` (`about.html`): the origin story, moved.** The `#hero-story` section went over word for word: the art, "BORN WITH THE GIFT OF SHINE", the five paragraphs, the stats. Its "MEET MADDOX!" is the page's h1, the picture loads first (`fetchpriority`, no lazy), and a GET A QUOTE ★ button to `/#quote` follows "Hand him your keys". The page carries the same header (its anchors now `/#…`, "Meet Maddox" current), footer, stylesheet and GA4 loader as the home page. Title "Meet Maddox Chumbley | Chumbley's Auto Detailing" (48), description 154, `AboutPage` with `mainEntity` → `#maddox`, and the `#maddox` Person with his town and the page's URL. In the sitemap the origin picture moved with it.
- **The home page** keeps the section's banner and "MEET MADDOX!" with one button, READ HIS ORIGIN STORY →, to `/about`. The nav's Meet Maddox goes there too. The home page loses the origin text, which is now on `/about`.
- **`/privacy` (`privacy.html`)**, the same header, footer and title treatment (a banner bubble over a `kapow` h1), in a paper panel. What it says, each from the code:
  - the quote form sends nothing: its script opens the visitor's mail app with the message to chumbleysdetailing@gmail.com written out (name, phone, email, vehicle, date, service, note), and GA4 gets `generate_lead` and `form_submit` with the service only;
  - our own log (`functions/_middleware.js`: the page, what sent the visitor, device, browser, town, state, country, provider; no IP) and the beacons (phone and email taps, seconds on the page);
  - `ts_src`, `_ga`, `_ga_EQVL6SGTES`; GA4 loads after the paint or the first tap;
  - Cloudflare; fonts, pictures and the intro video served from the site; the Facebook, Instagram, TikTok and Maps links;
  - questions to (615) 670-3379 or the Gmail.
  Title 42, description 156. **When the form moves to the Cloudflare method (its own task), the first section changes with it.**
- **The footer** on the home, About and privacy pages gains Meet Maddox and Privacy (`.foot-links`, 44px tap targets); `/thanks/` and `404.html` have no footer.
- **`styles.css`** (`?v=20260927a` on every page that links it): `.origin-more`, `.foot-links`, the privacy panel (`.legal`). The origin stats' grid is now `minmax(0, 1fr)` with smaller labels under 540px. The third stat ran 11px past the right edge at 375px, on the home page before too.
- **`src/facts.md`** (new; site-kit's intake format, by hand, since this site predates `site-kit intake`): the desk pass from the site's own home page and schema, with sources, and 13 required items still `[NEED]`. The main ones: a real photo of Maddox (the site's pictures of him are comic art), a source for the stats (500+ cars, 5★, 100%), the Business Profile's own count and rating (the schema's aggregateRating counts the three quoted reviews), and his own words. **It also surfaced one claim with no source:** the schema's `paymentAccepted` ("Cash, Credit Card, Debit Card, Venmo, Cash App", from the 2026-05-01 SEO pass, on no page). `site-kit check` now fails it until Maddox confirms it or it comes out. It's left as it is: that's his call.
- **Checked:** `node build.mjs` (lastmod: `/`, `/about`, `/privacy`). `site-kit check`: the earlier robots, favicon and contrast items, plus the `paymentAccepted` failure above; "one hero and title treatment on every interior page"; no repeated FAQ. In the browser pane at 375px on all three pages: nothing wider than the screen, the stats inside their panel, the About art loaded, the home teaser linking `/about`, 7 FAQ items still on the home page.
- **Deployed** `e9d8dc17`; submitted (IndexNow 3 URLs, 200; Search Console; Bing). For the first seconds the live `/privacy` answered 404 and the first scan read the old home page. A minute later `/`, `/about` and `/privacy` answered 200 with the new links, and the live `/src/facts.md` 404.
- **Scanner** (`--no-psi`, rerun after the propagation): 92, `about-privacy` **pass**: "The home page links an About page (/about) and a privacy policy (/privacy)." Also failing: `trust-signals`, and `form-wiring` (the mailto form, which is the form task's).
- **Owed:** Maddox's photo, story in his words, years and the stats' source (`src/facts.md`); the `paymentAccepted` answer; `/privacy`'s form section when the form changes.

## 2026-09-26 (page speed: 13.3 MB → 1.7 MB; LCP 10.4 s → 2.9 s)
- **The finding (Michael, from PageSpeed Insights, mobile):** performance 69–70, LCP 9.2–10.4 s, 13.3 MB on a phone, five images over 300 KB (the largest ~2.6 MB), 11 of 12 images without width/height. The stricter scanner caps a site at 79 when lab LCP is over 8 s. My runs before: 67 twice (one was PageSpeed's cache); LCP 10.4 s, FCP 2.9 s, TBT 31 ms, 13,296 KiB.
- **Why:**
  - The four comic-strip panels were 1024 px PNGs of 2.3–2.7 MB each, 9.9 MB together. They're lazy, but they sit inside Chrome's lazy-load distance, so a phone fetched them at once. The before/afters and the origin shot were 1.5–2.6 MB PNGs too.
  - A second preload fetched the hero as a 1.7 MB PNG (`type="image/png"`, which every browser takes) beside its AVIF.
  - The intro video (960 KB, `preload="auto"`), gtag.js, the 224 KB logo PNG and Google Fonts' render-blocking stylesheet all loaded before the first paint.
  - PageSpeed's LCP is simulated and counts everything that finished before the paint it saw. Its own first paint lands 1–2 s after load, a headless-Chrome quirk (Three Stone's entry of 2026-09-26), so all of that counted.
- **The fix (`index.html`, `styles.css`, `thanks/index.html`; `CLAUDE.md` → Page speed):**
  - Every picture is a `<picture>` of AVIF and WebP copies at the widths it's shown, with `sizes`, width and height, and the PNG as the fallback. `scripts/perf-images.py` cuts them: AVIF quality 50 (comic line work smears sooner than a photo), WebP 80. At a phone's size:
    - each panel 2.3–2.7 MB → 76–86 KB;
    - the hero 1.7 MB → 70 KB;
    - the origin shot 2.4 MB → 73–138 KB;
    - the before/afters 1.5–2.6 MB → 48–53 KB.
  - The PNG preload is gone. The hero's preload carries the AVIF `<source>`'s own srcset and sizes.
  - The logo mark is a 96/160 px WebP (4–7 KB) for a 38–76 px circle. The 600 px PNG stays for the favicon links and the schema.
  - The four faces (Bangers, Bowlby One, Fredoka, Permanent Marker; latin, SIL OFL) are self-hosted in `assets/fonts`, and the title's and the ticker's are preloaded. `styles.css?v=` is bumped.
  - gtag.js is requested once the page has loaded and painted (the first LCP entry; 3 s after load at the latest), or at the first tap. `/thanks/` still loads it at once for `generate_lead`.
  - The intro video: `preload="none"`, a 72 KB WebP poster, and playback starts after the first paint. The 8-second safety now counts from that start.
- **PageSpeed after (production, mobile, 22:53 CT): 92, 95. LCP 2.9 s both; TBT 53 and 8 ms; CLS 0–0.001; 1,729 KiB.**
- **Checked:**
  - `node build.mjs`: FAQPage written, 101 files. The two favicons `traffic.html` names are still missing, as before.
  - Browser pane at 375, on the preview: overlay, poster, hero, header, the comic strip (339 px panels on 768 AVIFs), the origin shot and the before/afters (forced to load, since a hidden pane never triggers lazy loading). No sideways scroll, no PNG and no Google request. Next to the live site at 375 the page looked the same, fonts included.
  - In a visible headless Chrome the intro still plays by itself: 1.0 s in at 1.5 s, 3.2 s in at 3.5 s, and it closes itself at the end.
- Deployed `94aa8e95` (production); submitted, nothing changed. The preview `perf-lcp` is left on the Pages project.
- **Found, not changed:** at 375 px the header's red button is cut off at the right edge, on the live site too.
- **Owed:** nothing for this.

## 2026-09-26 (the FAQ schema is the visible FAQ: one list, written by the build)
- **The finding** (Michael, confirmed on the live site): two of the home page's seven FAQPage answers were not the ones the page shows. Google's FAQ rules want the markup to describe what the page shows, and ours say the visible FAQ and the schema come from one source.
  - "Do you come to me, or do I bring my car to you?": the markup had lost the visible "anywhere in Gallatin or Hendersonville".
  - "How often should I get my car detailed?": the page shows a three-line list (the Sidekick once or twice a month, the Hero every 2–3 months, the Legend twice a year). The markup carried a paragraph of its own, with words the FAQ doesn't show (engine bay, headlight restoration, pet-hair removal, odor neutralization).
- **Where it came from.** `index.html` is hand-written, and its JSON-LD kept its own copy of the seven questions. The visible FAQ had since been edited, and the copy had not followed. The other five answers still matched word for word.
- **The fix: the FAQ on the page is the list** (the model is Harmony Tax's and Nittany Tax's fix of the same day).
  - `index.html` no longer carries a FAQPage. The node was cut by its text span; the other five nodes parse back unchanged.
  - `build.mjs` writes it into `dist/` from the page's `details.faq-item` list, word for word: the `<summary>` is the question, the rest of the item the answer. The `@id` is the one it had, canonical + `#faq`.
  - A page that carries its own FAQPage stops the build, and so does an item it cannot read.
  - No visible copy changed.
- **Checked:**
  - `node build.mjs`: FAQPage written on 1 page. Five of the seven answers are byte for byte the old ones; the other two are now the page's.
  - `site.json` names no `build.check`.
  - `site-kit check`: "every FAQPage question and answer is on its page (7 question(s) on 1 page(s))", down from 2 answers not the page's. Its other 8 problems were there before this change: a robots.txt group, the `/traffic` detection, the two favicons `traffic.html` names, and four contrast pairs.
  - In a throwaway copy, each of these stopped the build (exit 1, no dated sitemap): a FAQPage put back on the home page, an item without its `<summary>`, and a `<details>` nested inside an answer.
  - In the browser pane, on `dist/` served locally: all seven schema questions and answers equal the FAQ's rendered text. The two corrected answers open to the words the schema now carries.
- **Deployed** `b53eb50c` (production, confirmed through the Pages API).
- **Submitted:** IndexNow took the changed URL (202), the sitemap was resubmitted to Search Console, and Bing has it. The sitemap now dates `/` 2026-09-26, since its structured data changed.
- **Verified live:** 7 of 7 FAQPage questions and answers are in the page's visible text (head, scripts and tags stripped, case and punctuation ignored). The other five schema nodes and the page's body are unchanged from before the deploy.
- `CLAUDE.md` gains the rule, and loses the stale "no build step … deploy the repo root" line.
- **Owed:** nothing for this. To add or change a question, edit the FAQ section of `index.html`.

## 2026-09-26 (/traffic: Lead Gen Digital Marketing's scanner is logged as ours, never as a visit)
- leadgendigitalmarketing.com now runs a free scan. Its fetches carry `LeadGenDigitalScanner` in a Chrome user agent, and no rule here named it, so the middleware took the scanner for a person and a scan's first page for a visit. Michael asked for it on every site's own-checks list, beside our other two scanners.
- `functions/_middleware.js`: one line in the `// our-checks:` block (traffic-kit `bin/add-our-checks.mjs`, `ccf9c82`). The scanner is now logged as "Nashville's Web Design scanner", the label the agency's own scanner has here, and like any named bot it passes the geo gate.
- Built, checked (`traffic-kit check` Classification ✓), deployed (`945ce669`, production confirmed through the Pages API), submitted (nothing had changed). Live: a request with the scanner's user agent to the new deployment was logged as "Nashville's Web Design scanner" (`pageviews` 856).
- **Owed:** nothing.

## 2026-09-25 (/traffic: a thank-you page load counts as a sent form only with a saved lead behind it)
- Michael: "roll it out to all the sites", after Three Stone's `/traffic` listed a sent form that was only a load of its thank-you page (traffic-kit CHANGELOG, 2026-09-25).
- `functions/api/pv-event.js` (traffic-kit `bin/add-lead-proof.mjs`, the `// lead-proof:` block) keeps a thank-you page's `form_complete` only while a lead saved in the last two minutes has no `form_complete` yet. Any other load, such as a reload, a restored tab, the address typed or a crawler that runs scripts, is logged as `thankyou_view`, which no count reads.
- This site's D1 has no `leads` table, so nothing changes here yet: every `form_complete` stands, as before. The rule starts to count the day the site's form saves each submission to `leads`.
- Built, deployed (`d4d496b4`, production confirmed through the Pages API), submitted. A test beacon to `/api/pv-event` with no lead behind it was logged `form_complete`, as it should be without a `leads` table (events 8), and relabeled `test_form_complete`.
- Past rows are left as they are.
- **Owed:** nothing.

## 2026-09-25 (/traffic: scripts and hosting networks are labeled, never counted)
- Michael, on the traffic audit's options: "go with your recommendation for the hosting networks" (traffic-kit CHANGELOG, 2026-09-25).
- `functions/_middleware.js` (traffic-kit `bin/add-not-people.mjs`, `82b6a28`) now logs two kinds of request as bots, never as visits:
  - "Script": a user agent with no browser engine.
  - "Hosting network": a request from a data-center network (741 of them), less the ones people browse through (iCloud Private Relay, WARP, office security proxies, Google's own network, Meta's).
- It's a label on the logged row only. The geo gate and the source cookie treat these requests as people, so a VPN user's call or form keeps its source.
- Every page view now also keeps the network's number and the user agent (`pageviews.asn`, `pageviews.ua`). The columns were added to the live D1 first, then `migrations/0011_pageviews_asn_ua.sql` and the code.
- Built, checked (`traffic-kit check` Classification ✓), deployed (`8f23756b`, production confirmed through the Pages API), submitted. A request with no browser engine to the new deployment: HTTP 200, logged as "Script" with its network (AS13335) and user agent (pageviews 714).
- Past rows are left as they are.
- **Owed:** nothing.

## 2026-09-25 (/traffic: our own tools and Google's quiet fetchers are no longer visitors)
- Michael asked for an audit of what `/traffic` counts as people (the full audit is in traffic-kit's CHANGELOG, 2026-09-25). Here, 27 page views were ours, all from `fleet audit`'s preview-host fetch (Node's own user agent, a Direct visit per run since 19 Sept).
- `functions/_middleware.js` (traffic-kit `bin/add-our-checks.mjs`, `467fe81`) now logs these by name, never as visits:
  - our own tools, which have carried `NashvillesWebDesignCheck` in their user agent since today;
  - our scanners;
  - the desktop app's preview browser;
  - Google's fetchers that don't say "bot": AdWords-Express and AdWords-Instant, Read-Aloud, BusinessLinkVerification, NotebookLM, Apps Script, a bare "Google", and the rest of Google's list.
- Built, checked (`traffic-kit check` Classification ✓), deployed (`b34fda47`), submitted. Live: HTTP 200, logged as "Nashville's Web Design check" (pageviews 705).
- Past rows are left as they are (Michael: "leave the current data alone and just fix for future").
- **Owed:** nothing.

## 2026-09-25 (/traffic: the Bing tab draws again)
- Michael: "bing is working on the traffic page for sbcnashville, but not on nittanytax or harmonytax, check all sites and fix bing."
- **The cause:** since the tabbed page went on (24 Sept), its Bing tab threw whenever Bing had no search figures for the site. It counted the window back from Bing's latest day, which is null until Bing reports, and the date made from it threw, so the whole tab read "This part of the page couldn't be drawn". The sitemap, the pages Bing has found and the pages it couldn't read never showed, though the data was there.
- **Fixed** in traffic-kit (`182c67b`), with truer copy on how long Bing takes. Refreshed here with `upgrade.mjs --apply`, which changed the page only. Built, checked, deployed (`6b871753`) and submitted through `fleet deploy`. The live page carries the fix. Its Bing tab was drawn in a local harness with this site's own live data: no error.
- **What Bing shows today:** no search figures yet (Bing prepares a newly added site’s figures over about two days, then runs a few days behind); the sitemap read 23 Sept (1 page); 1 of 1 sitemap page found by Bing; no page Bing couldn’t read.
- **Owed:** nothing.

## 2026-09-24 (/traffic: a Chrome prefetch is not Google's ad review)
- Michael: roll out to every dashboard the fix first made on Blair Custom Interiors, where a lead from a Google ad came out "Unknown". Chrome fetches Google's results and ads before the click through Google's own proxy, so the fetch comes from Google's network with the ad's gclid on it. This morning's ad-review rule filed those fetches as "Google ad review", which gets no source cookie. An opened one was never counted as a visit, and its call or form lost where it came from.
- `node ~/traffic-kit/bin/add-ad-review.mjs . --apply` (traffic-kit): a request with `Sec-Purpose: prefetch` is never ad review. It is logged as "Chrome prefetch", not as a visit, and keeps its source cookie. `functions/api/pv-view.js` was added, and the `prefetched-view` block went into `assets/js/traffic-beacons.js`: when someone opens a prefetched page, it posts the visit there, once per page. The crawler card on /traffic names prefetches on their own line. Built, checked, deployed (`5bb852d0`), submitted.
- Cloudflare's edge kept serving the old `/assets/js/traffic-beacons.js` after the deploy (a fixed name cached `immutable` for a year). It was purged by URL through the zone API, and the served file now carries the block.
- No Google-network ad hits in this site's log, so there was nothing to correct.
- **Owed:** nothing.

## 2026-09-24 (/traffic: the sender's name on each form)
- Michael: show the name of the person who filled out the form in the Edge tab. This site's quote form opens the visitor's email app (a `mailto:`), so nothing is saved on the site and there is no record of the submission on the site to read a name from; where forms appear the card says so (traffic-kit `76050de`). Names come for free if the site moves to the Cloudflare lead form.
- `upgrade.mjs --apply`: `data.js` patched (`leadNames()`), `ads.js` and the page refreshed. Built, checked, deployed (`4b521b8e`); `/traffic` live with the new page.

## 2026-09-24 (/traffic: the tabbed dashboard)
- Michael: redesign the traffic page on every site — a tab for each source (Edge first, then Search Console, Analytics, Google Ads, Bing), colorful, with explanations, charts, and a Download PDF for each tab. We don't run this business's Google Ads, so its Google Ads tab is the offer: what ads would do for the business, built from its own numbers (visits from Google search, the searches ranking 4–20, visits from anyone else's ads), how we run them, and Book a call / Email Michael / the phone.
- `node ~/traffic-kit/bin/upgrade.mjs . --apply` (traffic-kit `491ce36`): `traffic.html` replaced with the tabbed page, the bar and the name carried over; `functions/api/traffic/ads.js` added (the Google Ads tab); `migrations/0010_ads.sql` added (the Ads tables, only ever applied where we run the ads).
- `functions/api/traffic/data.js` patched: day-of-week × hour and visits by source by day for the new charts, forms credited to the page their visit began on (a form is logged on the thank-you page), 53 weeks of Search Console (was 26).
- `functions/api/traffic/watch.js` added: the Search Console tab's "Edit the list" (the searches we are working to win) had no endpoint here — traffic-kit's installer never shipped it — so saving answered "Could not reach the server". It now saves to this site's `rank_watch`, which the weekly Search Console ingest mirrors.
- Built; `traffic-kit check` clean. Deployed (`6ff69810`), submitted. Live: `https://chumbleysdetailing.com/traffic` serves the tabbed page; `/api/traffic/ads` and `/api/traffic/watch` answer 401 signed out. Every column the new queries read was checked in the live D1 first.
- Refreshed the same evening with the kit's second print pass (traffic-kit `6dde5a5`: reports break between rows instead of leaving half-empty pages, the stacked cards print side by side, each switchable chart says what it shows); redeployed (`544266f1`).
- **Owed:** nothing.

## 2026-09-24 (/traffic section 4: what Bing holds now)
- Michael: add four things from Bing to the traffic page on every dashboard: which of the site's pages Bing has found and when it last read each, the pages it couldn't read, pages in its index over time, and the sitemap's status. `add-bing.mjs --apply` (traffic-kit `cf8ef48`) refreshed section 4 and `functions/api/traffic/bing.js`. The figures come from gsc-ingest's nightly Bing pull (`66f863c`). "What Bing has read" and the two new panels show even while Bing has no search figures.
- What Bing holds for chumbleysdetailing.com today: the sitemap `/sitemap.xml` read 24 Sept, 1 page, no errors; no problem pages; Bing has found 1 of the 1 pages asked about so far (1 in the sitemap).
- Built, deployed (`01e2fe98`), submitted (nothing new to send).
- **Owed:** nothing. The nightly pull keeps asking Bing about the site's pages: never asked first, then pages it hasn't found every three days, and the rest every ten.

## 2026-09-24 (GA4 moved to a Nashville's Web Design property; /traffic Analytics)
- **GA4 is now `G-EQVL6SGTES` (property 555748888, the Nashville's Web Design account)**, in place of `G-ZM8FXXENGY`. That property sits in the old Zorva daily-digest account, which michael@nashvilleswebdesign.com cannot see, so nothing could feed this site's `/traffic` from it. Michael's call, after an audit of every dashboard. The ID is swapped in `index.html` and `thanks/index.html` (its `generate_lead` follows). The new property starts its history today; the old one is simply no longer fed.
- The manual's server-side Measurement Protocol `generate_lead` had gone with the backend in `eea5f63` (the quote form went mailto-only); the manual now says so. `GA4_API_SECRET`/`GA4_MEASUREMENT_ID` in `~/.env` belonged to the old stream and nothing reads them.
- `/traffic` section 3: the site is in `~/nashvilles-network/scripts/ga4-ingest.mjs` (nightly, 06:00 CT). `functions/api/traffic/data.js` now returns `dims`, the breakdowns the six Analytics cards read (pages, channels, events, new users, countries, devices). GA4 needs a day or two before the first figures.
- Built, deployed, submitted. Confirmed on the live domain: the tag loads with the new ID and sends its page view, and the visit showed in the property's GA4 Realtime.

## 2026-09-24 (ad-review visits)
- **/traffic logs Google's own ad-review visits as bots.** Google loads ad landing pages from its own network with an ordinary browser user agent and a gclid, so the edge log counted each one as a person arriving from an ad. On Blair Custom Interiors, where it was found, that was 18 of the first 40 ad visits. `functions/_middleware.js` now carries traffic-kit's `adReviewBot()`, patched in by `~/traffic-kit/bin/add-ad-review.mjs`: a request from Google's networks (AS15169, AS396982) with a click id is the bot "Google ad review". It matches by network number, so Google Fiber customers still count as people. Committed, not deployed from here: another session's uncommitted work was in this working tree, so the change goes live with the next deploy.
- Backfill: 0 earlier row(s) matched (`isp = 'Google LLC' AND gclid = 1`) and are now `is_bot = 1, bot_name = 'Google ad review'` (re-run after the deploy for anything logged in between).

## 2026-09-23 (the /traffic edge panel's token)
- **The `/traffic` edge panel has credentials again.** It read Cloudflare's zone analytics with the global API key (`CF_ANALYTICS_EMAIL` + `CF_ANALYTICS_KEY`), which stopped authenticating when the account's email changed (22:09 UTC); those secrets were cleared, but the replacement was never put on this project, so the panel sat dark. `CF_ANALYTICS_TOKEN` — the read-only "Traffic-API" token (Zone Analytics: Read, `~/.env`), which the panel's code already reads first — is now a Pages secret on `chumbleys` (`wrangler pages secret put`), listed in `site.json → cloudflare.secrets`; redeployed the same night so it binds (0 pages changed). The token was checked against this estate's zone analytics before it went on.

## 2026-09-24
- Code only: the /traffic edge panel (Cloudflare zone analytics over GraphQL) now authenticates with `CF_ANALYTICS_TOKEN` — the read-only account token "Traffic-API" (Zone Analytics: Read), `CF_ANALYTICS_TOKEN` in `~/.env` — and falls back to the old `CF_ANALYTICS_EMAIL` + `CF_ANALYTICS_KEY` pair, which held the global API key that stopped authenticating estate-wide on 2026-09-23 (traffic-kit, same change in every copy). This site has no zone id and no analytics credentials, so its panel stays off; the fix is here for when it is connected.

## 2026-09-23 (chumbleys.pages.dev noindex — deploy pending)
- **`chumbleys.pages.dev` gets noindex.** Found in the estate sweep that followed a Search Console notice about harmonytax.pages.dev: this site's preview host answered 200 with `index, follow` and no header — an indexable copy of chumbleysdetailing.com, held back only by the canonical tag. `functions/_middleware.js` now sets `x-robots-tag: noindex, nofollow` on every response whose host ends in `.pages.dev` (deployment aliases included) — the same block as Nittany Tax's (the HTML path that may also set the source cookie, and everything else) — and never on chumbleysdetailing.com. Checked first that chumbleysdetailing.com (apex and www) serves the site itself and does not redirect to the pages.dev host, and that the pages.dev canonical points at chumbleysdetailing.com. Tested with a fake context (on pages.dev the page, a stylesheet, a 404 and a deployment alias carry the header; on chumbleysdetailing.com nothing does); built.
- **Not deployed yet.** The Cloudflare Global API Key in `~/.env` stopped authenticating at 22:10 UTC — a change of the Cloudflare account's email was requested at 22:09 — so `wrangler pages deploy` answered `Unknown X-Auth-Key or X-Auth-Email`. Owed: run `site.json → deploy.command` once `~/.env` works, then check `curl -sI https://chumbleys.pages.dev/` shows the header and `https://chumbleysdetailing.com/` does not. `fleet audit` fails this site until then.

## 2026-09-23 (build check, icons)
- `build.mjs`'s link check no longer reports an encoded fragment (`%23…`, from an inline SVG data URI) as a missing file, so a build that warns is a build with a real broken link.
- **`/traffic` linked icons this site never had** (`/favicon.svg`, `/favicon.ico` from the dashboard template — 404s the build now names); it links the site's own (/assets/logo-emblem.png). Deployed; checked live, every icon answers 200.

## 2026-09-23 (stop publishing the repo)
- **The site no longer publishes its internal files.** It was deployed from the repo root (`wrangler pages deploy .`), and Pages uploads everything there except `functions/`, `node_modules` and `.git` — the `.assetsignore` meant to prevent that is a Workers static-assets file Pages never reads. So `/CLAUDE.md`, `/CHANGELOG.md`, `/site.json` (client contact details), `/wrangler.toml`, `/.indexnow.json`, `/.gitignore`, `/.claude/launch.json` and every `/migrations/*.sql` answered 200. New `build.mjs` copies an allow-list into `dist/` — every root `.html` page (404 and `/traffic` included), the named files and folders, the IndexNow key; inside the folders nothing for the repo (`.md`, `.sql`, `.py`, `.sh`, `.log`, `.toml`, dotfiles, `migrations/`) — names any file a page links to that it did not copy, and ends with `site-kit lastmod` (the sitemap's real dates now go into `dist/sitemap.xml`; the root `sitemap.xml` carries none). `site.json → deploy.command` is `npx wrangler pages deploy dist …`; `site.json → build` is `node build.mjs` → `dist`; `wrangler.toml` `pages_build_output_dir = "dist"`; `.assetsignore` removed. Functions ship as before (wrangler reads `./functions` from the repo root).
- **The middleware refuses repo files** (`isRepoFile` → the site's own 404, `no-store`), whatever a deploy uploads. It was needed at once: after the first `dist/` deploy the domain still answered 200 for the exact URLs fetched during the before-check — copies held by Pages' edge (`s-maxage=604800`, a growing `age`, `cf-cache-status: DYNAMIC`; a zone purge did not reach them) while any other path, or the same one with a query string, was already 404. The middleware answers before that cache, so they went 404 on the next deploy.
- Checked: of the 50 files the root deploy published, the 34 in `dist/` are exactly the public ones, byte for byte — everything dropped is internal. A preview deployment (`--branch=allowlist-check`) served every `dist/` file and none of the internal ones, in the browser pane the pages rendered and the forms were intact (not submitted — a test would reach the client), and `/traffic` rendered its sign-in with the API answering as a function. After the production deploy the live domain serves every public file (200), `/CLAUDE.md`, `/CHANGELOG.md`, `/site.json`, `/wrangler.toml` and `/.indexnow.json` answer 404, `/traffic` shows its sign-in and `/api/traffic/data` answers 401 without a session.

## 2026-09-23 (real sitemap dates)
- **Every sitemap date is now the day that page last changed** (Michael: "Switch [sitemaps] to real change dates"). `site.json → deploy.command` and the manual's deploy block start with `node ~/site-kit/bin/site-kit.mjs lastmod`: each `<lastmod>` is the day the page's own content last changed (the words, links and structured data of the page itself — not the header or footer), read from `.indexnow.json`, where `submit` records the day a page's content changes. A changed page gets that day; an unchanged one keeps its date. Google trusts lastmod only from sites whose dates prove accurate, and Bing leans on it.
- Dates seeded once from git history (`site-kit lastmod --history`): 2026-09-17. The old sitemap said 2026-05-03, a hand-set date. Deployed; the sitemap resubmitted to Search Console (`submit --resubmit`). The step rewrites `sitemap.xml` — commit it with each deploy, as `.indexnow.json`.

## 2026-09-23 (submit on every deploy)
- **Every deploy now submits to IndexNow, Google Search Console and Bing** (Michael: "when a site is created or updated it needs to be submitted to indexnow, google search console and bing"). An IndexNow key file at the site root (a 32-hex `.txt`; not a secret — it can only submit this site's URLs), and `site.json → deploy.command` plus the manual's deploy block end with `node ~/site-kit/bin/site-kit.mjs submit`: IndexNow for the pages that changed, the sitemap resubmitted to Search Console when anything changed, the sitemap to Bing when Bing lacks it — only once the real domain serves the deploy; state in `.indexnow.json` (commit it with each deploy). It joined michael@'s Search Console today (`gsc-onboard.mjs`: a verification TXT beside the older zorvalabs@ owner's) and Bing Webmaster Tools (`~/fleet/bin/bing.mjs add`: a CNAME to verify.bing.com) — before today its Search Console sat where no token here could submit, and it was not in Bing. Deployed: IndexNow's first submission sent all 1 URL(s) (202), Search Console took the sitemap; Bing's daily sitemap cap was used up tonight, so its sitemap goes to Bing tomorrow (`node ~/fleet/bin/bing.mjs sitemaps --apply`); IndexNow already carries every change to Bing.
- Found while doing this, not changed here: this site is deployed from the repo root, so `/CLAUDE.md`, `/CHANGELOG.md`, `/site.json` and `/wrangler.toml` are served publicly (`.assetsignore` does nothing for Pages) — flagged as its own task (an allow-list build into `dist/`).

## 2026-09-22 (Bing on /traffic)
- **/traffic has a fourth section, Bing** (Michael: add Bing's report info to the traffic page on all sites). Added by `~/traffic-kit/bin/add-bing.mjs` — patched, not copied over, so this page's own changes stay: the nav link, the section (clicks and impressions from Bing against the window before, a day chart, the searches and pages Bing showed with position, a crawl table) and its self-contained script in `traffic.html`, and the endpoint `functions/api/traffic/bing.js`, behind the same password middleware as the rest of `/api/traffic`. The numbers come from gsc-ingest's daily Bing push (09:40 UTC) into this site's own D1 (`bing_*` tables). Not in Bing yet — this site's Search Console property is under the other Google account, so the import did not bring it; once it is added to Bing (`~/fleet/docs/reference/bing.md` → Not in Bing yet) and `gsc-ingest/scripts/map-bing.mjs --apply` is re-run, the section fills itself. Until then it says the site is not in Bing Webmaster Tools yet. Deployed; verified live without signing in — the page carries the section and `/api/traffic/bing` answers 401 to a request with no session.

## 2026-09-19
- Footer credit link to nashvilleswebdesign.com is now `rel="nofollow noopener"` (was followed). Michael's call, estate-wide: every credit on every site, ours and clients', is nofollow from today — a credit, not a link signal; the WebSite schema creator/provider is unchanged. No other change; redeployed.

## 2026-09-17
- `/traffic` dashboard installed with traffic-kit: D1 `chumbleys-analytics`, all nine migrations, edge page-view logging, conversion beacons on every page, password `CHUMBLEYS_TRAFFIC_PASSWORD` in `~/.env`. Verified live at https://chumbleysdetailing.com/traffic (one test page view was logged during the install). traffic-kit itself was fixed the same day to ship every migration — earlier scaffolds got only two.
- Operating manual added: `CLAUDE.md` (how it works), `site.json` (the manifest `fleet` reads) and this log. The old `CLAUDE.md`, where one existed, is replaced.
- Footer credit: Web Design, SEO and Hosting by Nashville's Web Design, followed link; creator/provider on the WebSite schema

## 2026-09-01
- Commit a portable dev-server config
- Standardise .gitignore

## 2026-06-08
- Quote form: mailto: only — no backend at all
- Switch quote form from Resend to Cloudflare MailChannels

## 2026-05-15
- Add llms.txt for AI-search citation
- SEO sweep + LCP perf pass: AVIF hero, lazy-load below-fold, trim meta

## 2026-05-03
- Intro badge: 'ISSUE #1' -> 'VROOM!'
- Bust styles.css cache so the intro overlay CSS actually reaches users
- Add intro overlay video — Maddox's silver 350Z driving by
- Move hero back above the 4-panel comic strip
- Fire generate_lead server-side via GA4 Measurement Protocol
- Fix generate_lead delivery on /thanks/
- Make 'Back to HQ' button red on /thanks/ page
- Fix /api/quote — drop onRequest wrapper that swallowed POSTs
- Replace FormSubmit with Cloudflare Pages Function + Resend
- Add /thanks/ confirmation page + GA4 conversion tracking

## 2026-05-02
- Make strip-1 / strip-2 use the same Z body as strip-3 / strip-4
- Route every BOOK IT / JOIN THE PATROL button to the quote form
- CTA phone button: yellow -> blue for contrast against the yellow panel
- Reword the 'how often' FAQ around the package tiers
- Point nav 'Contact' link at the quote form
- Add preferred-date picker to the quote form
- Add contact / quote form with service dropdown
- Add Google Maps link to social cluster
- Add Instagram + TikTok links alongside Facebook
- Add Patrol maintenance plan + Facebook link to header & footer
- Pricing tier tweaks
- Mobile audit: kill horizontal overflow at all viewport widths
- Lower /assets cache TTL so image updates propagate without manual purges
- Fix strip-3 overlap + center the gallery Z pair
- Use the original Chumbley's logo Z + restore teen Maddox
- Make the Z slammed/lowered consistently across strip + gallery
- Add opening 4-panel comic strip + Z before/after
- Use the two hand-picked hero images from Downloads
- Revert chest emblem back to original C logo
- Clean up logo + chest emblem placement
- Replace C-emblem on chest with comic-book car logo (just-detailed sparkle)
- Add comic-book version of the Chumbley's logo (assets/logo-full.png)

## 2026-05-01
- Add Google Analytics (G-ZM8FXXENGY)
- Full SEO/AEO/GEO/AIO + schema + supporting files pass
- Expand Meet Maddox copy to fill the right column
- Reviews: first name + last initial only
- Reword location: Gallatin & Hendersonville (was Nashville)
- Surface text-message option alongside calls
- Replace emoji CTA icons with comic-book inline SVGs
- Recolor service backgrounds: headlight=yellow, mobile=blue
- Strip outfit details from action image to match portrait
- Match Meet Maddox action image to the hero portrait
- Remove ceramic coating + paint correction from services

## 2026-04-30
- Mobile polish across the site
- Switch onomatopoeia color to yellow on red-bg service cards
- Action chest emblem now byte-for-byte the reference image
- Match action-image chest emblem to reference design
- Fix chest emblem position on action image
- Clean emblem placement on both hero images
- Use user-supplied reference emblem for both navbar and chest
- Refine hero image, SHINE burst color, and add truck before/after
- Before/after now shows the SAME car
- Replace wash + interior emoji with SVG pressure-washer wand and vacuum
- Initial site: Chumbley's Auto Detailing comic-book layout
