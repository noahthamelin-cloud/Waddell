# Michael Waddell · Edmonton Home Blueprint

XPLR realtor lead engine, first build. Quiz with three paths (buying, selling, both), personal result page, lead admin with follow-ups and funnel tracking.

## Deploy (same as Kayla's)
1. New GitHub repo, upload everything in this folder (drag the folders, not the files inside them).
2. Netlify: Add new site, Import from GitHub, pick the repo. No build command. Publish directory `.`
3. Site settings, Environment variables:
   - `ADMIN_PIN` = the PIN for /admin
   - `SITE_SLUG` = `waddell`
4. Deploy. Admin lives at `/admin`.

## Where to change things
- All words, questions, areas, listings, reviews: `data.js`
- Area notes ("What I'd tell a friend") are drafts. Michael edits them in `data.js`.
- Booking link: `agent.bookingUrl` in `data.js` (empty = the button opens a text to Michael)
- Guides: put PDFs in `/guides/` as `buyers-guide.pdf` and `sellers-guide.pdf`, then set `agent.showGuides: true`
- Listings: `listings` in `data.js` (copied from his Featured Properties page on 2026-12-05)
- Logic (home style, area scoring, readiness score, lead tags): `app.js`
- Follow-up messages: `followUp()` in `admin/index.html`

## Lead tags
- Hot: moving within 3 months, and pre-approved, paying cash, or selling
- Warm: 3 to 6 months, or talking to a lender
- Nurture: everything else
- Double: selling and buying
- Relocator: coming from outside the Edmonton area

## v2 list
Twilio text alert to Michael, CRM push, daily listing sync from his site, logos, Google review quotes, rebuilt guides.
