# Mockup playbook (v4)

Every mockup is a full homepage idea built for ONE real business, from its own Google photos, reviews and hours. It must look like a site they'd pay for. The two reference builds are the standard to meet or beat:

- PREMIUM reference: `m/406-dental-prestwich/` (dentist)
- STANDARD reference: `m/stalybridge-electrical-stalybridge/` (electrician)

Read both index.html files in full before building anything.

## 10/10 QUALITY BAR (8 Dec 2026, overrides anything above)

Haydon: "the quality has dropped off a cliff, each site has to be a 10/10 mockup". The 8 Dec batch failed because every page was the same template: same section order, same rounded-card grid, the same photo repeated 3 to 4 times, "You still get a reply" + area chips + missed-call phone on every page, initials-in-a-box logos, and 15,000 to 19,000px tall pages. Never again:

1. **Each photo appears ONCE per page.** No exceptions. If a business has fewer than 6 genuinely good, sharp photos of its own work or place, build a shorter page with fewer photo slots, or drop the lead and take the next one.
2. **Pick one layout concept per page and record it in m/_designs.json ("concept")**; never use the same concept as the previous 2 mockups:
   - EDITORIAL: full-bleed hero photo, big confident type, magazine-style long scroll, one pull-quote review.
   - SHOWCASE: work-led, a large asymmetric gallery near the top, short copy.
   - LOCAL: built round the place: the shopfront, the street, hours and directions front and centre (walk-in barbers, cafes, shops).
   - MENU: price list / menu / treatments as the hero content (cafes, salons, nails, beauty), clearly labelled examples if prices aren't published.
3. **Hero = edge-to-edge photo on mobile** (no small rounded photo card) with the business name and one specific line. The first phone screen must look like a real, expensive site.
4. **Short:** standard pages 6 to 7 sections, full.jpg (780px wide) under 11,000px tall. Premium pages may go to 14,000px.
5. **Wordmark:** use their real logo if it's clearly visible in their photos; otherwise a considered typographic wordmark in the chosen font. Never initials in a coloured box ("JB").
6. **Variety of components:** not every section in identical rounded cards. Mix full-bleed bands, split layouts, lists, large type, a single big review.
7. **The AI missed-call section and the area chips are optional**: at most one of them, and only on every other mockup.
8. **No filler or hedges** ("Give us a ring to check today's opening times", "From our own photos"). If you don't have the information, leave the section out.
9. **The test:** would a business owner happily pay £1,500 for this page exactly as it is? Would it sit next to the reference builds and Opuless / Ledgerline? If not, it doesn't ship.

## PERSONALITY FIRST (9 Dec 2026, Haydon)

Haydon: the newest "9/10" pages feel too formal; he'd rate some older, scrappier pages higher because they felt like the actual business. Polish must never cost character. Every page must feel like THIS business, the way a regular would describe it:

- Lead with what is unique and human: the owner's name when reviews use it, the strongest real review given real space, the place itself (the A-board, the shopfront, the street, the regulars), the trade's own words.
- Warmth beats corporate. Write like the owner talks, not like a brochure. A cafe should feel like a cafe (busy, friendly, tea and barms), a tattoo studio like a studio, a car wash like the lads who do it. Plain, specific, a little personality.
- "Restrained and premium" (HAYDON'S TASTE) is about avoiding cheap fonts and clutter, NOT about making every page beige, quiet and formal. Colour, bold photos and a bit of fun are welcome when they suit the business.
- Polish comes from cutting repeats, template sections and length. Never from swapping a real, specific detail for a tidier generic line.
- Honesty: keep every real detail that comes from their Google listing, reviews, photos or own pages. Only cut or label things that genuinely are not in the sources. Never add anything to "fill" a section.

## ALWAYS INCLUDE ON EVERY MOCKUP (9 Dec 2026, Haydon)

Haydon tested an "enterprise" restyle on Smart Chaps and rejected it for client mockups: keep building pages the way we have been (this playbook). But two parts of it go on EVERY page from now on:

1. Moving reviews strip. Their real Google reviews as cards in a row that scrolls sideways on its own, slowly and continuously (CSS animation on a track holding the cards twice, translateX to -50%, about 50 to 60s a loop), pausing on hover, faded at both edges with a mask. Mark the duplicate set aria-hidden. Word-for-word quotes, first names only. Turn the animation off under prefers-reduced-motion. Use at least 3 reviews; with fewer, use a normal static layout.
2. The AI idea card. A clearly labelled card ("An idea for <Business>") showing the missed-call text-back as a short example text conversation in that trade's voice (missed call line, business auto-reply, customer reply, confirmation), bubbles appearing one after another when it scrolls into view. One line under the heading says what it does. It is an example, so nothing in it may claim the business already has it. It shows what the AI team's Engagement agent would do for them (replying to a message, a Google review or a missed-call enquiry within minutes). Never put a price on the card and never offer it as a cheap add-on: AI is sold as the AI team (prices in settings.pricing.ai_team).

These two are in addition to the 6 or 7 sections chosen below, and they never replace the real hero, photos or personality.

## STYLE PICKS FROM THE MOCKUP FORM (9 Dec 2026)

The form's "Or pick one of mine you like" choices are now: "Like Ledgerline" (clean SaaS: off-white, deep ink, one teal accent, a real product/dashboard visual), "Like Opuless" (/work/opuless-2/: light, calm skincare-shop look, soft serif headings, white rounded product cards, sage accent, whole uncropped product photos). Older requests may say "Like BHP": treat those as the cinematic dark-nature look of /work/opuless/. "Like Kettle & Coombe" (warm hospitality: big landscape photo, elegant serif), "Like In The Books" (bold friendly sans, cream paper, highlighter accent, phone screens). Older requests may still say "Like Halide". Take the feel (type, palette, layout energy), never copy content. Never mention or link to the old BHP brand on anything shown to a client or anywhere on hulmeheights.com (Google Ads policy).

AI team question: requests from the form now carry answers["AI team"] (e.g. "Email agent, Report agent", "The full team", "No thanks" or "Skipped"). If they picked any agent or the full team, the mockup's AI idea card shows that agent's work, and the message sending the mockup adds one plain line offering a quick chat about it, with prices only from settings.pricing.ai_team.

## Which level

PREMIUM (sites £1,500 to £4,000+), 2 a day max: dental clinic, dentist, aesthetics clinic, private clinic, physiotherapist, chiropractor, veterinary practice, optician, solicitor, accountant, estate agent, letting agent, architect, interior designer, car dealer, wedding venue, hotel, funeral director, private nursery, gym, yoga studio, wedding photographer.

STANDARD (sites £500 to £1,000), up to 4 a day: everyone else (trades, salons, barbers, groomers, cafes, takeaways, bakeries, cleaners, mechanics, PTs, tattoo, etc).

## Must-haves (both levels)

- Hand-written page, one `index.html` + `img/`. No template generator (build.py/build3.py are retired).
- Fonts: `<link rel="stylesheet" href="/m/_fonts/fonts.css">` only, never Google Fonts (screenshots run offline). Need a new family? `npm i @fontsource/<name>` (or `@fontsource-variable/<name>`), copy the latin woff2 into `m/_fonts/`, add an @font-face line to `m/_fonts/fonts.css`.
- A distinct look per business: palette taken from their own brand colours/photos, a font pairing that fits the trade. Check `m/_designs.json` and don't reuse a font pair or palette used in the last 10 mockups; append yours after building.
- HAYDON'S TASTE (1 Dec 2026): he rejected the Old Empire Tattoo build (Alfa Slab One + Libre Franklin, black/oxblood/bone) as cheap-looking. Never use chunky slab or poster display faces (Alfa Slab One, Ultra, Rammetto, Bevan and similar) or loud red-on-black headline accents. Aim for restrained, editorial and premium even for trades and tattoo studios: refined serif or clean grotesk headlines, generous spacing, one quiet accent colour, the business's best photo doing the work. Before pushing, ask: would this look at home next to the portfolio's best pieces (Opuless, In the Books, Ledgerline)? If not, redo it.
- `<meta name="robots" content="noindex">`, title "<Business> · Concept homepage".
- Last line before `</body>` is always `<script src="/m/_buy.js" defer></script>` (the HulmeHeights "Like it? It can be yours" bar with Message Haydon / See options and online buying; it stays hidden until the visitor scrolls past the first screen, so the phone screenshots are unaffected). Never edit or restyle it per mockup.
- Real data only: their name, phone, address, hours, rating, review count, photos. Never invent prices, awards, years, team sizes, qualifications or claims. Anything illustrative (prices, booking slots) is clearly labelled "Example ... for this concept".
- Review quotes are copied word for word (trim with "…" only). First names only.
- Photos: only theirs, only good ones (sharp, relevant, not flyers/screenshots unless it's their real offer). Hero = the strongest photo of the place or their work.
- Mobile first: the first phone screen (390x844) must sell it, because that screenshot goes in the email. Photo visible on the first phone screen, name/rating clear, nothing wrapping awkwardly (nav buttons nowrap).
- Footer: "Concept homepage for <Business> by HulmeHeights. Photos and reviews from <Business>'s Google listing."
- Live open/closed badge from their real hours where they have hours.

## Premium extras (on top of standard)

- 8+ sections: hero, offers/strip, a WORKING feature, proof (before/after, gallery or case studies), team/people, reviews, visit/hours, booking or enquiry block.
- At least one feature that actually works when clicked, matched to the trade:
  dentist/clinic: treatment price finder + monthly cost slider, before/after slider; solicitor: fee estimator or "what you'll need" checklist; accountant: tax-year deadline countdown + fee estimator; estate/letting agent: property search/filter with sample listings marked as examples, valuation request; car dealer: stock browser with filters (example cars marked), part-ex estimate; wedding venue: date availability checker + guest-count price estimate; vet: pet-age/vaccination reminder or price list finder; gym/yoga: timetable with filters + membership chooser.

## Standard content (choose what fits, in the order that fits)

Pick from: hero, trust line, services, recent work, reviews, how it works, visit/hours/map, booking or quote form, areas covered, final call to action. A standard page uses 6 or 7 of these, NOT all of them, and never in the same order as the previous mockup.

## Check before saving

Screenshot with `python3 m/shoot.py <slug>` (writes phone.jpg + full.jpg) and look at both. Fix bad crops, wraps, empty gaps, weak copy. No console errors.


## Link preview picture (WhatsApp)
After `m/shoot.py`, run `python3 m/make_og.py`. It makes `m/<slug>/og.jpg` (1200x630, the top of the phone picture) and adds og:title/og:image tags, so when Haydon sends the link on WhatsApp the chat shows the mockup picture as a preview card above the message. Every mockup must have it.
