# AI plan pages (/p/<slug>/)

A free written AI plan for a business that asked for one on hulmeheights.com/ai-plan/ (ad_requests.kind = 'ai_plan').
The plan is the "free mockup" of the AI offer: it has to make an owner or director think "they understand my business, I want this".

## Reference

`p/example/index.html` is the reference layout (a made-up recruitment firm). Copy its structure, styles and the two buttons exactly.
Keep `<meta name="robots" content="noindex">` and the last line `<script src="/m/_buy.js" defer></script>`.
The buttons must keep their attributes: `data-hh-pilot` (opens the pilot checkout) and `data-hh-call` (emails Haydon).
Remove the reference note at the bottom ("This is the reference example...") and write a real date.

## Research first (never invent)

- Read every answer in ad_requests.answers, plus business, trade, link.
- Research the business: its website, Google listing and reviews, LinkedIn, Companies House (size, directors, branches), job adverts, how they get customers.
- Only state facts the business gave us or that you checked. Numbers (hours saved, leads a week) are estimates: say "about" and base them on their answers (e.g. their enquiry count). Never invent results, clients, quotes or case studies.

## What goes in the plan

1. **Top**: business name; one paragraph "Based on what you told me" in plain English; a one-line note from Haydon (the single sharpest insight, in his plain voice, no hype).
2. **What I'd build first**: exactly 3 items, best first. Each: a headline written as the outcome; Now / With AI / Worth (the Worth line is bold and specific). Favour things that bring in revenue (leads, faster replies, fewer lost enquiries) before admin savings. Everything must be buildable by HulmeHeights with the usual stack (Supabase, edge functions, scheduled AI tasks, email/SMS/WhatsApp, Google data, web pages).
3. **Three stats** summarising the items.
4. **The 30-day pilot**: 3 steps (week 1 / weeks 2 and 3 / week 4 report and decision), the price, and the full-build line.
   - Price: £2,500 (settings.pricing custom_ai_system.pilot: "from £2,500", credited in full to the build). Only go higher if the pilot genuinely needs it, and never above what settings.pricing allows.
   - Full build line: quote only the matching settings.pricing tier as a starting point ("from £9,500 plus a monthly fee" for Growth; Operations "£20k to £60k" for several connected systems). Never quote a firm price.
   - If the business is too small for a custom system (sole trader, under ~5 staff, low enquiry numbers), the plan recommends one or two AI Team workers instead (prices from settings.pricing ai_team) and keeps the pilot as an option only if it still makes sense.
5. **Bottom line**: "Not ready for a pilot? Start smaller with one ready-made worker from the AI Team." linking /ai-team/.

## After building

Save to the request: `update ad_requests set preview_url='https://hulmeheights.com/p/<slug>/', status='review', built_at=now(), plan=jsonb_build_object('pilot_title', '<one sentence: what the pilot proves>', 'pilot_scope', jsonb_build_array('<scope line 1>', ...), 'pilot_gbp', 2500)`.
`pilot_scope` becomes the scope of the pilot agreement the client signs, so each line must be a concrete deliverable (3 to 6 lines).
Never contact the business yourself. Haydon reads it and sends it from Clients.
Slug: `<short business name>-<random 6 letters>` (unguessable, lowercase, hyphens).
