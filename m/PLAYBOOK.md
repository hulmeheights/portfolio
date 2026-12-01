# Mockup playbook (v4)

Every mockup is a full homepage idea built for ONE real business, from its own Google photos, reviews and hours. It must look like a site they'd pay for. The two reference builds are the standard to meet or beat:

- PREMIUM reference: `m/406-dental-prestwich/` (dentist)
- STANDARD reference: `m/stalybridge-electrical-stalybridge/` (electrician)

Read both index.html files in full before building anything.

## Which level

PREMIUM (sites £1,500 to £4,000+), 2 a day max: dental clinic, dentist, aesthetics clinic, private clinic, physiotherapist, chiropractor, veterinary practice, optician, solicitor, accountant, estate agent, letting agent, architect, interior designer, car dealer, wedding venue, hotel, funeral director, private nursery, gym, yoga studio, wedding photographer.

STANDARD (sites £500 to £1,000), up to 4 a day: everyone else (trades, salons, barbers, groomers, cafes, takeaways, bakeries, cleaners, mechanics, PTs, tattoo, etc).

## Must-haves (both levels)

- Hand-written page, one `index.html` + `img/`. No template generator (build.py/build3.py are retired).
- Fonts: `<link rel="stylesheet" href="/m/_fonts/fonts.css">` only, never Google Fonts (screenshots run offline). Need a new family? `npm i @fontsource/<name>` (or `@fontsource-variable/<name>`), copy the latin woff2 into `m/_fonts/`, add an @font-face line to `m/_fonts/fonts.css`.
- A distinct look per business: palette taken from their own brand colours/photos, a font pairing that fits the trade. Check `m/_designs.json` and don't reuse a font pair or palette used in the last 10 mockups; append yours after building.
- HAYDON'S TASTE (1 Dec 2026): he rejected the Old Empire Tattoo build (Alfa Slab One + Libre Franklin, black/oxblood/bone) as cheap-looking. Never use chunky slab or poster display faces (Alfa Slab One, Ultra, Rammetto, Bevan and similar) or loud red-on-black headline accents. Aim for restrained, editorial and premium even for trades and tattoo studios: refined serif or clean grotesk headlines, generous spacing, one quiet accent colour, the business's best photo doing the work. Before pushing, ask: would this look at home next to the portfolio's best pieces (BHP, In the Books, Ledgerline)? If not, redo it.
- `<meta name="robots" content="noindex">`, title "<Business> · Concept homepage".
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

## Standard structure

Nav with call button, hero with their best photo + rating + quote form or call button, a trust strip, services (4 cards with their own photos), how it works, recent work gallery, reviews, a missed-call text-back section (the AI add-on), areas covered, final call to action, footer.

## Check before saving

Screenshot with `python3 m/shoot.py <slug>` (writes phone.jpg + full.jpg) and look at both. Fix bad crops, wraps, empty gaps, weak copy. No console errors.


## Link preview picture (WhatsApp)
After `m/shoot.py`, run `python3 m/make_og.py`. It makes `m/<slug>/og.jpg` (1200x630, the top of the phone picture) and adds og:title/og:image tags, so when Haydon sends the link on WhatsApp the chat shows the mockup picture as a preview card above the message. Every mockup must have it.
