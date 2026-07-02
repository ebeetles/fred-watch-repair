# Fred's Watch & Jewelry Repair — Design Spec
### Concept: "While You Wait"

**Business:** Fred's Watch & Jewelry Repair
**Location:** 1605 Hollenbeck Ave, Sunnyvale, CA 94087 (Hollenbeck Plaza, at Homestead Rd — Sunnyvale West / Serra)
**Phone:** (408) 735-7069
**Est.** 1988 (Mountain View), relocated to Sunnyvale in 2007. 30+ years.
**Rating:** ~4.8★, 400+ reviews on Yelp *(VERIFY exact count/stars pre-launch)*
**Owner:** "Fred" (first name only; surname not public — **do not invent one**)
**Old dead site (do not link):** fredwatchanjewelry.webs.com — defunct free-host page

---

## 1. Strategic premise (why this site exists)

Fred already has all the demand he needs (word of mouth + a huge Yelp presence). A brochure
site is useless to him. This site is built as an **operational tool, not marketing**:

1. **It answers the phone for him.** It pre-answers the five questions he repeats all day
   (open? battery? how much? how long? is my Rolex real?) so he keeps working and walk-ins
   arrive already qualified and reassured.
2. **It owns his reputation instead of renting it from Yelp.** His reviews are the proof spine.
3. **It captures searchers who currently bounce** — people Googling "watch battery Sunnyvale,"
   "resize ring near me," "discontinued watch band," "is my Rolex real" — because right now
   there's nothing to find but a Yelp page and a broken 2010 webs.com link.

**Organizing motif:** honest **turnaround time**. It's the single most-repeated thing in his
reviews and the one thing no competitor advertises. It turns the customer's real anxiety
("how long am I without my watch?") into Fred's headline advantage.

**Tone:** bright, precise, plainspoken, warm, a little old-school-certified. NOT moody or
romantic (that's the M&S site's lane — keep these two watch shops opposite in personality).

---

## 2. Verified facts & confirmed review themes

**Services (from Fred's own Yelp listing — safe to use):**
- Complete watch repair, service & cleaning — quartz + mechanical, all makes/models
  (Rolex, Tiffany, Longines, Concord, Baume & Mercier, Ebel, Rado, Omega, Movado, Cartier,
  Raymond Weil, Gucci, Tissot, Coach, Tag…)
- Batteries — most **$7.95 and up** *(verify current price with Fred)* — done while you wait
- Watch bands: large selection of metal & leather; adjustments/sizing
- Jewelry repair: gold soldering, ring sizing & setting, chain/clasp repair, restringing
- Clock repair
- Rolex authentication (serial numbers, movements, external parts)
- Buys gold
- Crystals
- Certified, Licensed & Insured. Accepts cards, Apple Pay, cash, check.

**Confirmed review themes (each usable, each has real backing):**
- **Speed** — "less than a minute," "under 5 minutes," "in and out," "while you wait." (dominant)
- **Honesty** — talks people OUT of unnecessary work ("most watches run slow, you don't need
  to do anything"); re-checks/re-cleans at no charge when something isn't right.
- **Price vs. others** — recurring "another place quoted $35–48 / took 2 weeks" → Fred did it
  fast and cheap. He is consistently the value option.
- **Real repairs, not just batteries** — sea-water-damaged watch revived; dead-for-years watches
  brought back; discontinued Timex band found in his drawer stock.
- **Warranty** — one-year warranty referenced; "stands behind his work."
- **Personal touch** — "treats you like family," answers his own phone, hard candy on the counter,
  "class act," "my watch guy."
- **Sentimental pieces** — vintage & Omega watches, pearl restrings, heirloom necklaces, charms,
  screw-back earrings.

**Hours — CONFLICTING SOURCES, must confirm with Fred:**
- Most recent/most sources: **Mon–Sat 11:00 AM – 6:00 PM, Sun closed** ← use this as default
- Older sources: Mon–Fri 10–7, Sat 10–6
- Build hours as a single easily-edited data object so Fred can correct in one place.

---

## 3. Design system (NO reuse from other sites in the series)

**Fonts (Google Fonts):**
- Display / headings: **Fraunces** (use optical/soft settings; weights 400–600; italic for accents)
- Body / UI: **Hanken Grotesk** (400/500/600)
- Mono — times, prices, ticket details, the stat line: **DM Mono** (400/500)

**Palette — "dial blue & gold on warm paper":**
```
--paper        #F6F1E7   /* warm cream ground */
--paper-2      #FBF8F1   /* raised cards / lighter panels */
--ink          #16283B   /* deep horological dial-blue — primary text & dark blocks */
--ink-soft     #33475C   /* secondary text */
--gold         #B08322   /* brass-gold accent — hairlines, hour-marks, key numbers */
--gold-bright  #D9A63C   /* hover / highlight */
--rule         #E0D8C6   /* hairline dividers on paper */
--good         #3C6E52   /* subtle "done / while you wait" tick color, used sparingly */
```
Blue is the dominant "certified" tone; gold is the earned accent (he solders and buys gold —
never decorative filler). Keep gold sparse: hairlines, hour-mark ticks, the key numeral in a
turnaround time, the underline on a link. Contrast the M&S near-black by keeping large areas
of paper/cream light and airy.

**Texture / motif details:**
- A recurring **hour-mark tick** element (a short gold vertical rule, like the 12/3/6/9 index on
  a dial) used as a section marker and bullet.
- A thin **minute-track hairline** (dotted/ticked rule) can separate sections — evokes a watch
  bezel without being literal.
- Numbers set in DM Mono with tabular figures so times/prices align in columns.
- Avoid gears/loupes-as-clipart and stock "luxury watch" photography. If a hero mark is needed
  before real photos exist, a simple SVG **12-o'clock dial index / minimal watch-index ring** is
  fine; keep it geometric and restrained.

**Image system:** every photo uses `data-image-slot="..."` with a styled placeholder (cream box,
gold hairline frame, DM Mono caption) so Fred's phone photos drop in later with zero layout
change. Slots below.

---

## 4. Page structure (single page, anchored nav)

Sticky slim header: **Fred's** wordmark (Fraunces) left · phone number + "Open till 6" status
right (both tap-to-call / obvious). Nav anchors: How long? · Ask Fred · What Fred fixes · Reviews · Visit.

### Section A — Hero
- Wordmark: **Fred's Watch & Jewelry Repair** (Fraunces, large).
- One honest line (Fraunces italic or large Hanken):
  **"Most repairs, done while you wait."**
- Subline (Hanken): *Sunnyvale's watch & jewelry guy since 1988. Batteries, bands, clocks,
  rings, and the repairs other shops say can't be done.*
- **Proof stat row** (DM Mono, gold key numerals):
  `4.8★` · `400+ reviews` · `since 1988` · `1-yr warranty`  *(VERIFY each figure)*
- Primary actions: **Call Fred (408) 735-7069** (tap-to-call) · **Get directions** · today's hours + open/closed status (computed from hours object).
- `data-image-slot="storefront"` — Hollenbeck Plaza storefront (wide).

### Section B — "How long will this take?" (THE signature module)
The turnaround strip. Header tick + line: *No mailing your watch away. No two-week wait.*
A clean table/grid, times in DM Mono, gold numerals. Honest ranges — mark anything not
directly evidenced with a soft "typically" and let Fred correct:

| Job | Time | Note |
|---|---|---|
| Watch battery | ~5 min | while you wait · most $7.95+ |
| Band adjustment / resize | ~10 min | metal or leather |
| Watch band replacement | while you wait | large in-stock selection |
| Ring sizing / soldering | same day–few days | *confirm w/ Fred* |
| Chain / clasp / restring | same day–few days | *confirm w/ Fred* |
| Full watch service (mechanical) | a few days | quartz & mechanical |
| Clock repair | varies | bring it in for a look |

Footer line: *Not sure? Call and ask — Fred answers his own phone.* (tap-to-call)
**Copy flag:** present times as honest and correctable, not as guarantees.

### Section C — Ask Fred (the "answers the phone for him" engine)
Accordion or 2-col Q&A, questions in Fraunces, answers in plain Hanken, each pairing a short
real-review quote (attributed to first name/initial only, ≤1 short line) as proof. Seed with
the questions people actually ask (from his Yelp Q&A + review patterns + Nextdoor):

- **"Are you open right now?"** → live hours + status. (Mon–Sat 11–6, closed Sun — verify.)
- **"How much is a watch battery?"** → most $7.95 and up; done while you wait. *(verify price)*
- **"Can you tell if my Rolex is real?"** → yes — checks serial numbers, movement, external parts.
- **"My watch has been dead for years — is it worth fixing?"** → often yes; bring it in for a
  free look. (Back with the drawer-watch / sea-water rescue reviews.)
- **"Do you do actual repairs or just batteries?"** → real repairs, quartz & mechanical, all makes.
- **"Can you resize my ring / fix a broken chain / restring pearls?"** → yes — jewelry repair,
  sizing, soldering, restringing.
- **"My watch band is discontinued — can you match it?"** → large in-stock band selection; often
  can match what's no longer sold.
- **"Do you buy gold?"** → yes.
- **"Do you guarantee the work?"** → one-year warranty; stands behind repairs. *(verify terms)*
- **"Where do I park?"** → Hollenbeck Plaza lot, free.

Each answer should read in Fred's plain, honest voice — short, no upsell. This section is the
SEO surface (these are the literal search queries) and the phone-deflection engine.

### Section D — What Fred fixes ("bring me…")
Reframe services as invitations, not a sterile grid. Card set, each an hour-mark tick + short
line + a real rescue detail, with an image slot:
- *Bring me a watch that stopped years ago.* `data-image-slot="repair-watch"`
- *Bring me a band nobody sells anymore.* `data-image-slot="bands"`
- *Bring me a ring that doesn't fit.* `data-image-slot="jewelry"`
- *Bring me a chain with a broken clasp.*
- *Bring me grandma's clock.* `data-image-slot="clock"`
- *Bring me the Rolex you're not sure about.*
Small brand line beneath (DM Mono, muted): the serviced-brands list from his listing.

### Section E — Reviews (the proof wall)
Lead line: *He didn't need a website. 400+ people already wrote one for him.*
A masonry/column wall of real Yelp reviews — short, varied, first-name attribution. Pull the
strongest specific ones (speed, honesty-over-upsell, rescue, price-vs-others). Keep each quote
short; do not reproduce long blocks. Link out to the Yelp profile. Image slots interspersed:
`data-image-slot="bench-detail"`, `data-image-slot="fred-portrait"` (only if Fred okays a photo).

### Section F — Visit
- Map embed (Google) + **Get directions** button.
- Address, Hollenbeck Plaza, free parking, at Homestead Rd.
- Hours table (from the single hours object) with live open/closed.
- Phone (tap-to-call), payment methods (cards, Apple Pay, cash, check).
- Human close: *Fred answers the phone himself. Call before you drive over if it's unusual —
  he'll tell you straight whether it's worth fixing.*
- `data-image-slot="storefront-2"` interior / counter.

Footer: name, address, phone, hours, "© Fred's Watch & Jewelry Repair · Sunnyvale, CA · since 1988."
Tiny credit line optional.

---

## 5. Copy rules (honest-by-default)
- **Owner:** "Fred" only. No surname. Don't assert family ownership even though one review said
  "owners" — keep it Fred-centric and singular unless Fred confirms otherwise.
- **Numbers to verify before launch:** review count/stars, battery price ($7.95+), warranty
  terms (1 yr), and **hours** (11–6 vs 10–7 conflict). Put a `<!-- VERIFY -->` comment on each.
- **Turnaround times:** frame as honest/typical, correctable — never as guarantees.
- No superlatives Fred wouldn't say ("world-class," "luxury"). His voice is plain and modest.
- Don't reproduce long review passages; short quotes, first-name attribution, link to Yelp.

## 6. Technical
- Single static page, responsive, mobile-first (most traffic is "near me" on a phone).
- **Tap-to-call everywhere** — `tel:` links; the phone number is the primary conversion.
- **Hours object** in one place; compute today's open/closed + "Open till 6" badge in JS.
- **LocalBusiness JSON-LD** (`WatchRepair`/`JewelryStore` + `LocalBusiness`): name, address,
  geo, phone, `openingHoursSpecification`, `priceRange`, `sameAs` → Yelp. Verify all fields.
- Semantic headings, alt text on every image slot, prefers-reduced-motion respected.
- Google Fonts: Fraunces, Hanken Grotesk, DM Mono (preconnect + display=swap).
- Lightweight: no heavy frameworks needed; hand-built HTML/CSS + a little JS is ideal.
- Accessible color contrast (ink on paper passes AA; gold used for accent, not body text).

## 7. Post-first-iteration (the real gap)
Typography carries v1, but the authenticity gap is photos. Highest-leverage follow-up: Fred's
phone camera — storefront in the plaza, the counter, his hands at a bench, a tray of bands,
the hard-candy dish. Every `data-image-slot` is built to receive these with no layout change.
