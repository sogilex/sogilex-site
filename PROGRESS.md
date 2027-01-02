# Sogilex: where things stand

Last updated 2027-01-01. **A new session should read this file first.**
This repo is public: no keys, user IDs or private details here.

## How to start the next session

- Start a cloud session on the **"Sogilex"** environment (it holds the Cloudflare key; a session started on
  Default can move to it with one approval) with both repos. **Since 12-19 they live in the GitHub organization
  `sogilex`: `sogilex/sogilex-site`, `sogilex/sogilex-build`.** The old `edlerk98/...` addresses forward, so sessions
  using them still work (pushes included), but the owner should replace them in the environment's Repositories
  settings. Never create a new `sogilex-site`/`sogilex-build` repo in the personal account: that breaks the forwarding.
  (`edlerk98/savepoint-atlas` only serves the "closed" page; not needed.)
- Tell it: *"Read PROGRESS.md in sogilex-site on main (start with the top "read this first" sections), then
  continue."* `main` == live in both repos; this file on main is the newest.
- The environment also holds the Stripe TEST key (network secret for api.stripe.com). Supabase secrets: STRIPE_SECRET_KEY
  (test key), and CF_DOMAINS_TOKEN still to be added by the owner.
- Working style the owner asked for: be an advisor, not a yes-man (say when they're wrong and why, give
  confidence levels); **simple, one-step-at-a-time walkthroughs** for anything the owner does by hand (they get
  overwhelmed by long lists); test before shipping; end each reply with one clear next step.

## Moving to the Sogilex Claude account (2027-01-02, next up; owner waits with ads until it's done)
- Steps: `MOVE-CLAUDE-ACCOUNT.md` (updated 2027-01-02). Social media decisions and open items: `design/SOCIAL-NOTES.md`.

## AI demo photos removed (2027-01-02, on branch, NOT live until the owner says "push it to main")
- Evergreen and Cigars 101 (invented, AI photos) are off the homepage and /examples/, and their screenshots are deleted
  (still in git history). Never show them again. The homepage now has Sweet Annie's site ("Built by its owner") and the
  Maple Street Diner demo menu (no photos). The menu card covers the child in her hero photo on purpose: keep it there.
- The demo sites themselves are still online (evergreenlawn / cigars101 .sogilex.net, noindex, demo banner), just not linked.
- Once live, the "5 signs a flyer looks AI-made" carousel and video and the "We use AI" post can go out.

## Flyer makeover (LIVE 2026-12-30; a real AI read is NOT tested yet)
- Upload an old flyer/post (picture, screenshot, PDF) in Flyers or Posts: the Edge Function `read-flyer` (v1, verify_jwt on,
  like read-menu) reads the words into the form, on a NEW flyer. Its pictures are never reused; the owner adds real photos.
  A note asks them to check the facts.
- New layout "Big photos" (photos edge to edge, price bar). Makeovers use the menu-reading allowance (`imports`); no migration.
- Tested: page with a faked account and faked AI answer; function with faked services; live: boots, CORS, 401 signed out.
  **Next: the owner tries real flyers on their phone** (sign-in has Turnstile, so Claude can't). Check wording and prices.
- Flyers and Posts are still unlinked from sogilex.com (12-20 decision).
## Update 2027-01-01: done-for-you prices and change limit
- Plans table now matches the site (migration 046 in sogilex-build): Done for you $249 + $49 ($490/yr); with marketing
  $249 + $148 ($1,480/yr). `dfy_menu` ($149 + $25) is hidden (047), not deleted.
- Home and Plans say changes are up to 1 hour of work a month (owner decided 2027-01-01); bigger ones are quoted first.
- Founder terms and client paperwork are kept out of this public repo.

## Update 2026-12-30: "20 things" checklist (LIVE 2027-01-01, except visitor counts)
- Worker, every customer site without republishing: tab icon (/favicon.svg, first letter of the name), a Privacy link in
  the "Made with Sogilex" line with a page at /privacy, and a real "Page not found" (404) instead of a silent jump home.
  The privacy page describes what the Worker, Supabase and Resend do with visitor data: keep it true if they change.
- sogilex.com: phone-only sticky "Get a free sample" (assets/sticky.js: home, plans, services, examples), iPhone icon.
  Build: iPhone icon, share image and tags.
- **Visitor counts are NOT live:** assets/analytics.js, its script tags and the privacy wording wait on branch
  claude/quirky-cerf-d0ca2r for a token (our Cloudflare key can't create it). Owner: Cloudflare > Web Analytics > Add a site >
  sogilex.com, manual snippet, paste it. Then fill TOKEN in and merge, so the policy and the site change together.
- Tested: Worker 27/27 in miniflare on copies of live pages (home page otherwise byte-identical); sticky button in a
  browser; axe clean on the pages checked.

## Update 2026-12-27: cost, abuse and accessibility limits (LIVE 12-28)
- Checked against five public failures (hosting bill, ADA, open database, TCPA, runaway cloud bill). Already fine: RLS on
  all 25 tables, no texting or calling feature, sogilex.com pages clean in axe.
- Changed: migration 045 (one daily dollar ceiling for all AI tools, app_settings `ai_daily_usd` = 25; limits on stored
  photo files, confirmation emails and waitlist sign-ups), message-email, build-site and edit-site prompts (names for
  icon-only links, no marketing-text consent wording), Worker (labels), Build pages (link contrast, logo name, Shop h1),
  homepage phone note.
- Tested: SQL on local Postgres 16 incl. 20 at once; message-email with a fake backend; Worker in miniflare; axe on 11
  pages x 2 widths signed out: clean. NOT tested: signed-in screens in axe, a real AI build with the new prompt lines.
- Live: migration 045; message-email v9, build-site v22, edit-site v9 (JWT verification off, as before); both mains; Worker.
  045 was checked on the live database in a rolled-back transaction.
- The owner plans to market to businesses by phone, text and email (12-28). So no page may promise "no marketing calls or
  texts", and form phone numbers aren't consent to marketing texts.

## Cloudflare move step 4 IN PROGRESS (12-21, stopped mid-way; read this first)
- Porkbun checked: DNSSEC OFF (0 registry records), no CAA records. URL forwarding "Configured" = Porkbun's default
  placeholder sogilex.com -> sogilex-com.l.ink (302, wildcard), inactive (GitHub A records override it), no DNS records
  tied to it: don't copy it, don't delete it at Porkbun. Porkbun has 17 records.
- **sogilex.com ADDED to Cloudflare (Free plan), zone pending.** Nameservers at Porkbun NOT changed: nothing live changed.
  Quick scan imported only 12 of 17. Owner then: set the 4 apex A + www CNAME to DNS only (they were Proxied), added
  CNAMEs build, atlas -> edlerk98.github.io and rsend.mail, send.mail -> rsend/send.forge.rmta.net (all DNS only).
  Cloudflare now has 16 records.
- **Next (where we stopped):** add TXT `resend._domainkey.mail` by COPY-PASTE from Porkbun's edit box (never type it),
  owner pastes the same text in chat to compare -> 17 records. Then: delete the 2 stale `_acme-challenge` TXT (optional),
  final full-list check, then Email Routing for hello@ (replaces the fwd1/fwd2.porkbun.com MX + Porkbun SPF), test it,
  and only then change the nameservers at Porkbun. Don't use Porkbun's "Your Cloudflare: Connect" shortcut.
- Account move: 2027-01-02 suggested to do it BEFORE resuming this (owner to confirm). Never both at once.
- **12-22: ON HOLD.** Owner got locked out of sign-in (typed the Cloudflare authenticator code into a GitHub 2FA
  prompt; GitHub's temporary lockout). Nothing changed anywhere: Porkbun refused a save ("Duplicate record exists
  locally" = no change), sites still `server: GitHub.com`. The key was copied from Porkbun but NOT yet added in
  Cloudflare. **Pick up:** once sign-in works, Cloudflare -> sogilex.com -> DNS -> Records -> + Add record: TXT,
  name `resend._domainkey.mail`, content pasted from Porkbun (copy from the pencil on the green TXT row, then close
  with Cancel/x, NOT Save). Must start `p=MIGf` and end `AQAB`. Owner pastes it in chat to compare; counter = 17.
  Watch: GitHub and Cloudflare each have their own authenticator entry; check which site is asking before typing a code.

## Update 2026-12-21: moving to a new Claude account (postponed: owner went back to Cloudflare step 4 first, 12-21)
- Status check 12-21 (late): Cloudflare move steps 1-3 done; step 4 NOT started (sogilex.com, www, build all still
  `server: GitHub.com`; key sees only the sogilex.net zone, so a half-added sogilex.com zone would be invisible to it).
  pages.dev copies still byte-identical to live. Owner first chose the account move first, then changed to step 4 first. Don't run
  the two at the same time (the account move swaps the Cloudflare key).
- Gaps found in the Cloudflare plan, added to it as step 4/5 checks: DNSSEC at Porkbun (turn off before changing
  nameservers, or the domain stops resolving), www -> apex redirect (Pages doesn't do it; GitHub did), CAA records.
  Idea: once sogilex.com is added to Cloudflare, give the new key DNS Read on that zone so Claude compares the DNS
  lists via the API instead of screenshots.
- The owner wants the Sogilex work in a separate Claude account. Claude can't transfer accounts, so
  `MOVE-CLAUDE-ACCOUNT.md` lists the steps: re-create the environment, make a new Cloudflare token, add the Stripe test
  key again, reconnect connectors, add the new login to the Console org (keep the existing AI key). Keep the old account
  until the new one passes a test run.
- Google Calendar connector: connected on the current account 12-21.

## Update 2026-12-21: domain ownership check (LIVE); website downloads (LIVE)
- **Own addresses now need a TXT proof (FIXED, LIVE).** Before, a CNAME left pointing at domains.sogilex.net (after
  someone disconnected or cancelled) let any eligible account connect that address. Now `connect` first asks for TXT
  `_sogilex.<address>` = `sogilex-verify=<code>` and checks it over DNS-over-HTTPS (Cloudflare and Google). The code is
  an HMAC of account + address (`supabase/functions/domains/verify.ts`), so nothing is stored or reserved until it's
  proven. Proof beats an older claim (a lapsed account can't lock out the domain's new owner). An unproven try doesn't
  touch Cloudflare or the current address. Build's panel shows the TXT record and "Check and connect", then the CNAME.
  sogilex-build `main` 287b039; `domains` function v4 on Supabase (verify_jwt off, as before). Tested: 8 function
  tests (faked Supabase/Cloudflare/DNS), real DNS parsing, panel in a browser; live smoke test (204/401). **Not yet
  run with a real domain:** first real connect = first live test. Optional secret DOMAIN_VERIFY_SECRET (else the
  service key signs the codes; rotating it changes codes for connects still in progress). TXT is checked at connect only.
- **Website downloads (LIVE, sogilex-build 6b1626c):** photos and logo were already embedded in downloaded files. Now
  Download/Copy code fetch a fresh photo list first and refuse to save if any photo couldn't be added (before: silent
  blank image). Files with a form get a small script: a form with no real action tells the visitor it isn't connected
  instead of losing the message; the owner sees a note that the form only sends on the published site.
- Environment: cloudflare-dns.com and dns.google were added to the Sogilex environment's allowed hosts for the DNS test,
  then removed again 12-21 (allowed hosts back to the earlier list). The live function doesn't need them (Supabase's network).

## Update 2026-12-20 (late): sogilex.com sells websites only (LIVE)
- Owner + Blake decided: too many things to sell; everything goes under websites, add services only when customers ask.
  Usage at the time: 12 accounts; websites 7 users / 136 builds / 3 published; flyers, posts, invoices 1 user each; menus 0.
- Home, /services/, /plans/ and /examples/ now sell websites only (menu = part of a restaurant's website). Prices = the
  decided ones ($19 / $249 + $49 menu included / +$99 marketing). Basics $9 kept by the owner, shown as a small line
  under Do it yourself. Menus, Flyers, Posts, Invoices still work in Build; their entries sit in
  SOGILEX_PAUSED_SERVICES in assets/services.js (move one back to offer it again). Services drop-down is skipped while
  only one service is listed. /menus/, /flyers/, /posts/, /invoices/ pages still online, not linked from the main pages; out of sitemap.xml and marked noindex since 12-21 (to offer one again: remove its noindex line and add it back to the sitemap).
- Suggested rule (not agreed): a service gets a page only after 3 paying customers ask for it.
- Build 12-21 (LIVE, build f239245): Tools drop-down replaced by a plain "Your website" link on every Build page.
  Menu panel in Publish (next to Shop): dish count, live link to name.sogilex.net/menu, Add/Edit your menu. Flyers,
  Posts, Invoices: no link anywhere in Build's menu bar, still work at their addresses. NOT tested signed in (panel
  mirrors loadShop; on any error it stays hidden). Owner checked 12-21: Menu panel shows.
- CORRECTION 12-21 (owner): "condense under website build" means every tool lives INSIDE the website builder, not
  paused. Build d0c7486 (LIVE): Publish section now has Shop, Menu, Booking, Payment, Quotes & invoices, Posts & flyers
  panels (counts + buttons to the tool pages). Account page keeps all sections. sogilex.com still sells "websites";
  the tool pages there stay noindexed and out of the menu. Basics $9 makes sense again (its tools are reachable).
  sogilex.com 12-21: /services/ cards = site, contact, Shop, Menu, Quotes & invoices, Posts & flyers ("Everything runs
  from your website"); DIY plan and homepage Build steps mention invoices, posts and flyers.

## Update 2026-12-20: cancellation emails drafted (NOT built); open decisions
- Draft text + triggers + build steps: `sogilex-build/docs/CANCELLATION-EMAILS.md` (branch, not main). Email 1 when
  someone cancels (cancel_at set), email 2 seven days before the end; download step before account deletion. Sent while
  the account exists, never after deletion. Domain steps only for own-address users. Added: email on the day the
  plan ends, and deletion warnings 30/7 days before. Owner decided: inactive accounts deleted 90 days after a paid
  plan ends (sign-in restarts it); privacy policy must say so first; free never-paid accounts are NOT deleted.
- ~~Found 12-20: `domains` function has no domain ownership check~~ **FIXED and LIVE 12-21** (see the 12-21 update).
- Internal files 12-20 (LIVE): notes (*.md), design docs, docs/, supabase/, scripts/, worker/ were publicly served on
  both sites. Now hidden by `_config.yml` (Jekyll exclude) in both repos; checked 404 for them and 200 for pages and
  assets. Cloudflare Pages: `functions/_middleware.js` (404) + `_routes.json` (only those paths) in both repos, LIVE on
  *.pages.dev and checked (internal 404, pages/assets 200, headers kept). Keep `_config.yml` and `_routes.json` lists in step.
  Repo visibility (public/private) not checked: GitHub page blocked from this session; owner to check.
- Shop 12-20 (LIVE): Shop panel in Build's Publish section, Shop off the Tools menu and off sogilex.com's service list.
- Build nav 12-20 (LIVE): Tools is a drop-down at every width and Tools/Account open on hover with a mouse.
- Pricing DECIDED 12-20 (owner): "Do it yourself $19 / Done for you $249 + $49 (menu included) / Marketing +$99".
  Home + Plans rewritten on the branch. Free sample = partial preview only (owner 12-20): top of the menu or top of the website,
  never the full deliverable; home + Plans wording updated. Still open: Basics $9 (kept for now), yearly refund rule,
  fair-use on changes. Old prices still in the Offer sheet and Business plan v2 artifacts.

## End of session 2026-12-19 (read this first)

**Next step: Cloudflare move step 4** (status checked 12-20: sogilex.com not yet a Cloudflare zone; sites still on GitHub Pages) (owner, 15-20 uninterrupted minutes; plan in
`design/cloudflare-move-plan-2026-12-11.md`): Cloudflare -> Add a domain -> sogilex.com -> Free. STOP at the imported
DNS list: owner sends screenshots of Cloudflare's list AND Porkbun's full DNS list; compare line by line (above all the
Resend records under mail.sogilex.com, or sign-in emails stop). GitHub Pages records stay "DNS only" (grey cloud) until
step 5. Set up Email Routing for hello@ BEFORE changing the nameservers at Porkbun. Walk through it one screen at a time.
Done this session (all live, details in the sections below): Posts "This or that" + Handwritten font + write-caption v5
(owner tested a real caption); accounts secured (details kept out of this public repo); repos moved to the `sogilex`
GitHub organization; Cloudflare steps 2 and 3 (Pages projects + full comparison: identical).
Open: owner's mom to try "This or that" and a real Venmo payment link on her phone. Owner is unsure about the name
"Sogilex" (undecided, personal reasons; don't press). Advice given: it doesn't block step 4; set a decision date;
test whether people can spell it after hearing it once. GitHub organization is owned by the personal account (switch
to the business once the LLC exists).

## Cloudflare move: steps 2-3 done, next is step 4 (read this first)

Plan: `design/cloudflare-move-plan-2026-12-11.md` (why: GitHub Pages bans hosting a paid service like build.sogilex.com).
- Step 1 DONE and now ON MAIN in both repos (site 57d55fd, build a0141d0): Build 404.html (+ `.nf-actions` in
  build.css), `_headers` in both repos (Build leaves camera allowed). Card "03 Publish" fix IS live on main (23f3292).
- Checked 12-18: the session can't see whether step 2 happened. The Cloudflare key gets "Authentication error" on the
  Pages API, and `*.pages.dev` is not in the Sogilex environment's allowed hosts. For step 3, once the owner reports the
  two trial addresses, add exactly those hosts to the environment (names may get a suffix if taken).
- **Steps 2 and 3 DONE 12-19.** Pages projects `sogilex-site` (sogilex-site.pages.dev) and `sogilex-build`
  (sogilex-build.pages.dev), from github.com/sogilex/..., branch main, no framework, no build command, output = repo
  root. The Cloudflare Pages GitHub app is installed on the sogilex organization, those 2 repos only. Both pages.dev
  hosts added to the Sogilex environment. Test results: every file byte-identical live vs trial (site 70, build 126);
  the only differences are Pages forwarding `x.html` / `x/index.html` to the clean address (308) and `/plans` -> `/plans/`
  as 308 instead of 301. 404s identical. _headers applied on both (Build's payment=() is harmless: checkout goes to
  Stripe's own page). 44 page views (all pages, 1280 + 390) behave identically: same height, no sideways scroll, same
  errors (only the signed-out my_plan 401, on both). axe/Lighthouse not rerun: bytes identical. The sogilex.net
  Worker routes (incl. `*/*`) belong to that zone only, so they won't catch sogilex.com.
  DON'T click "Add custom domain" until step 5. Next: owner step 4 (add sogilex.com to Cloudflare; compare DNS lists
  BEFORE changing nameservers; GitHub Pages records must stay "DNS only" (grey cloud) until step 5).
- Was: owner step 2, creating the two Cloudflare Pages projects from Git. Walkthrough stopped at "click Create, send a
  screenshot". Pages makes branch previews, so step 1 can be tested there before it goes to main.
- **Payment link LIVE 12-18** (sogilex-build main e6c4c8a; Worker deployed, live == main, 5 bindings kept).
  Migration 044 applied (brand_kits.pay_url, my_pay_link/set_pay_link/site_pay; set_pay_link also copies it into
  inv_profile.data.payUrl so sent invoices keep it). assets/paylink.js (SogilexPay: clean, app, shown, forAmount).
  Build: "Payment link" box under Booking link. Invoices: field in business details + "Pay online" section with QR
  on unpaid invoices; Venmo (venmo.com/<user>?txn=pay&amount&note, per Venmo's payment-links docs), PayPal.me and
  Cash App links carry the amount; Stripe/Square say "Enter $X and invoice number". Worker: "Pay" in the menu bar,
  site's own "Pay now"/"Make a payment"/"Pay your invoice" links retargeted (whole-text match). Tests: DB (rolled
  back) all pass, Worker 31/31 (byte-identical with no link), helper 21/21, Invoices 39/39, Build box 32/32.
  The Cloudflare step-1 files shipped with it (Build 404.html now live, returns 404; _headers ignored by GitHub Pages).
  Owner's mom (photography, Venmo) is the first user: have her test a real Venmo link on her phone.

## Update 2026-12-19: accounts secured; repos MOVED to the GitHub organization `sogilex`

- Owner secured their accounts 12-19 (details deliberately kept out of this public repo; ask the owner if needed).
  Sign in to Cloudflare in a normal browser window: a private window fails its human check.
- Owner chose to move the repos into a GitHub organization BEFORE Cloudflare step 2 (moving after would likely mean
  recreating the Pages projects). Nothing in the code depends on the github.com/edlerk98 address; GitHub Pages
  settings (custom domains) move with each repo. After the move: install the Claude GitHub App on the organization,
  re-add the repos to the Sogilex environment, then check sogilex.com and build.sogilex.com still load.
  savepoint-atlas (atlas.sogilex.com, the "closed" page) stays in the personal account for now.
- DONE 12-19: sogilex-site and sogilex-build now live at github.com/sogilex/... (organization owned by the owner's
  personal account, contact sogilexhq@gmail.com, not yet a business: switch once the LLC exists). Both sites were
  byte-identical before/after the move. Old edlerk98/... addresses forward. Still to do: Claude GitHub App on the
  organization and the repos in the Sogilex environment, so new sessions can see sogilex/...

## Update 2026-12-19: Posts "This or that" (LIVE 12-19)

**LIVE 12-19** (owner: "push it to main"): sogilex-build main cb603c0, 5 files identical live, same 31 checks pass against
the live site. **write-caption deployed 12-19 as version 5** (was 4 == repo before cb603c0; verify_jwt on; boots, OPTIONS 204, no sign-in 401; owner tried a real caption on their phone 12-19: worked). Owner asked after seeing their mom's Facebook "This or That? Photo Edition" post. sogilex-build branch
`claude/stoic-newton-pad6v5` (commit after e6c4c8a): new Posts kind "This or that": up to 8 pairs in two columns
("or" between, thin line under each row), headline/sub/call to action kept, offer/when/where/details hidden. New font
"Handwritten" (Caveat 600/700, OFL, assets/fonts) for Flyers and Posts, embedded in Save image (its @font-face sits
below the flyer-page CSS section so the image uses the embedded copy). Caption payload sends the pairs as details
("Color or Black & white"). write-caption knows the kind (8 details, "invite people to comment their picks") but is
NOT deployed: until then the live v1 treats it as a generic post and sees only the first 5 pairs.
Tests (Playwright, stand-in account, files served from disk): 31/31 real checks at 1280 and 390 (the only "error" was
the Turnstile script the test blocks): her 7 pairs fit square and story in Handwritten, Modern, Bold, Script; 8 max;
remove works; saved; Save image PNG; other kinds show no pairs. To ship: owner says "push it to main" (fast-forward);
optionally deploy write-caption. Then have the owner's mom remake her post with it.

## Update 2026-12-11 (read this first)

- **Phone checklist: 19/19 PASSED** (owner, Safari). P0-04 marked done in the ledger. Found one issue: on the Café &
  bakery starter the owner typed 4.50 on a nameless dish row and it never showed (nameless dishes aren't printed). Fix:
  "Add a dish name to show this dish on your menu." hint (sogilex-build `claude/clever-bell-n6zlqh` 8924a9a, 18 checks,
  live on build.sogilex.com since 12-11, files match main). Checklist step 13 reworded. The phone test account was
  deleted 12-11 at the owner's request (account gone, 0 rows left, nothing online, no R2 shop photos). Its 4 photo files
  in storage bucket site-photos (folder named after the old account id) can't be deleted by SQL; owner deletes them in
  the Supabase dashboard (Storage > site-photos). Check they're gone next session.
- **AI key rotated 12-11:** both old Claude Console keys "sogilex-build" expire 2026-12-17/18 (30-day keys). New key
  "sogilex-ai-2026-12" (workspace sogilex-build, expiry Never) saved as Supabase secret ANTHROPIC_API_KEY at 02:11 UTC;
  first build after it at 02:14 succeeded. Owner to delete the unused Organization-scope key; the old used one just expires.
- Cloudflare "Sogilex publishing" token expires 2027-11-19: renew before then or Worker deploys stop.

## Update 2026-12-04 (read this first)

- **Booking link: LIVE 12-04** (owner: "push it to main and deploy it"): migration 043 applied; sogilex-build main 4953a72
  (Build box live, files identical); Worker deployed (live == main, live was == 758d066 before; all 5 bindings inherited and
  present). Verified: Evergreen and Cigars 101 pages byte-identical before/after (no links set yet); anon can call
  site_booking but not set/my_booking_link (401). Owner test 12-04 on Cigars 101 (calendly.com): PASSED both ways. Cigars 101 shows no "Book now" by design: its own
  RESERVE and "Book a Private Room" were retargeted. Removal showed on the live page within 21 s. Owner first looked at
  Build's preview (never shows Worker additions), so the box now says "This shows on your live website, not in the
  preview above" and talks about Book/Reserve buttons (live, 08a5e62). Earlier "4-6 minute delay" was a bad grep of mine, not real.
  Was: Idea from Blake's wife (starting a
  tanning business): owners paste their Booksy/Square/Vagaro/Squire/Calendly link; Sogilex takes no bookings itself
  (advised against building a calendar: reminders, deposits, double-booking, support). To ship, any order is safe
  (each part does nothing without the others): (1) apply supabase/043_booking_link.sql, (2) push Build to main,
  (3) deploy worker/sites.js (keep bindings, FORM_SECRET inherit; check live Worker == main first). Tests: Worker 25/25
  in Miniflare (no link = byte-identical output; in-page Book/Reserve/Schedule links retargeted; "Booking policy" not;
  bad links ignored; escaping), database 15 checks rolled back on live (nothing left), Build box 30/30 at 1280/390.
  Not covered: the phone call bar (site-specific; only if its buttons say Book...), /menu and /shop pages.

- **Build preview link bug: LIVE 12-04 (owner: "push it to main"; sogilex-build main 758d066, 5 files identical live, Build + Shop load with no errors).** Was: (ships when the owner
  says "push it to main"; main fast-forwards). Owner saw "Get a Free Quote" in the preview open Build inside the preview.
  Cause: srcdoc frames resolve "#contact" against build.sogilex.com. New assets/preview-links.js (Websites preview, new-tab
  preview, Shop's website preview): same-page links scroll; phone/email/outside links and forms stay put with a note.
  Frames now sandbox="allow-same-origin" (never allow-scripts). Tested on Evergreen's live HTML: bug reproduced at 1280 and
  390 before, 0 failures after; Build and Shop pages load with no errors. Not tested: inside a signed-in Build session.
- TikTok for Business code email to hello@ (12-04): advised harmless (someone typed the address), don't share codes;
  owner to decide whether to claim a Sogilex TikTok account.

## Update 2026-12-02, later session (read this first, then "end of session" below)

**LIVE 2026-12-04 (owner: "push it to main"): sogilex-site main fast-forwarded to `claude/clever-bell-n6zlqh` (f03faa1).
Verified in production: 13 changed files identical live; phone layout shift 0.000-0.022 on all 12 pages (was 0.354 on
home); Menu button works on all 12; axe clean on all sogilex.com pages; Lighthouse phone a11y 100. Phone perf scores
were noisy (home 89 before, 76 after, one run each; blocking time from scene.js swings run to run): next perf item is scene.js.** Its PROGRESS.md is this
newest copy. Ledger rows P1-03, P1-19, P1-20 updated there (design/remediation-ledger-2026-12-01.md).
- "See plans" buttons -> "See pricing" (homepage, 404, services). The ledger's small leftover.
- Accessibility (axe-core scan of live, 12 sogilex.com pages x 2 widths): 9 clean; fixed /menus/ heading order
  (sample menu h4 -> h3, same look) and duplicate region names on /privacy/ and /terms/. Re-scan of the fixed files: clean.
- Phone layout jump (Lighthouse CLS 0.30-0.35, "poor"): the full menu painted wrapped, then collapsed when deferred
  nav.js added the Menu button. Fix: one inline line in each page's head adds `nav-js` early and removes it on load if
  nav.js never ran. 12 pages x 3 throttled loads: 0.000 (live home 0.354); Menu works; desktop unchanged; nav.js blocked
  -> plain menu shows. **New pages must copy that line** (it sits right above the nav.js script tag).
- Lighthouse lab (desktop): 100 on sogilex.com pages; customer sites 98-100. Phone: 65-89 before the fix.
- Not fixed (Worker, needs "deploy it"): demo banner outside any landmark; Evergreen's phone Call button has no
  accessible name (generated site HTML; consider a build-site prompt rule: icon-only links need aria-label).
  /examples/ phone blocking time 1.6 s from scene.js: next performance item.
- Testing note: a local `python3 -m http.server` was refused by this session's permission check; serving files from disk
  through Playwright's page.route on https://sogilex.com/** works instead (scripts in the session scratchpad, not saved).

## Update 2026-12-02, end of session (read this first; then the sections below, newest first)

**Where we stopped.** All work is pushed; `main` == live in both repos (sogilex.com 415372c->fc3d059 line, build
ce0d995) and the live Worker == sogilex-build main worker/sites.js. Work branch for new changes in BOTH repos:
`claude/focused-davinci-q32bw6` (= main + new work). This branch (`claude/adoring-mayer-jom4sb`) holds only this note,
the About draft and the launch-day wording; in sogilex-site, merging main into it CONFLICTS (old switch-over Plans
page): resolve only when the About page ships.

**Waiting on the owner (one at a time):**
1. **Phone checklist** (design/phone-checklist-2026-12-02.md on the work branch of sogilex-site; 19 steps, test account
   edlerk98+phonetest@gmail.com, business "Test Bakery", site name testbakery-phone). Owner reports "all passed" or
   failing step numbers. Then: fix failures, delete the test account + its data (ask first), mark P0-04 done in the
   ledger. Quote check in step 15: 2 x $45 at 8.875% = $90.00 + $7.99 = $97.99.
2. **Customer conversations (owner's doubt, 12-02):** he saw many "we build websites from scratch" ads and wondered if
   Sogilex is the wrong approach. Advice given (~70% confident): approach is fine; "from scratch" is ad language; the
   real risk is zero paying customers, not the build method. Next step agreed in principle: owner names 5 local
   businesses to talk to; Claude drafts a short non-salesy message + 5 questions. Messaging ideas: "custom-designed
   for your business" (true for done-for-you; never claim "hand-coded"), "Most web designers build it and leave. We
   build it and keep it up to date, for a monthly price instead of thousands up front."
3. **Custom "from scratch" requests:** advice: don't advertise; quote case by case with fixed scope, build with Claude
   Code, host separately (e.g. Cloudflare Pages), put on the monthly upkeep plan; research St. Louis agency/freelance
   prices before quoting (no reliable numbers yet). If 2-3 requests want multiple pages, add multi-page sites to Build
   (biggest likely Build upgrade; today Build + the Worker serve one page per business).
4. Still open from before: About page (Keagan's photo; Blake's form = design/team-profile/Sogilex-Team-Profile.pdf,
   owner chose to wait for Blake), headline decision, change caps (C), free-sample scope, LLC/legal, 5-user test,
   Search Console access, Cloudflare's managed robots.txt (blocks AI-training bots on all customer sites; mention in
   privacy/terms?).

**Done 12-01/12-02 (all live, verified in production):** flyer/post photos (up to 4, whole photos default, Auto/S/M/L
size, above/below/bottom, arrangements, zoom+drag); Menus photos (whole/fill, Adjust, online menu keeps shapes);
sign-in typo guard (verified live by owner); own-address panel; remediation round 1 (labels Pricing / Start creating /
Quotes & Invoices; PDF-only menus; "Couldn't load your Sogilex tools" instead of dead ends; Examples 320px); security:
RLS on 25 tables, cross-account read/write = 0 rows; live DB tests 31/31 (rolled back, nothing saved). Small leftover:
homepage button "See plans" -> "See pricing". Ledger: design/remediation-ledger-2026-12-01.md (sogilex-site work branch).

**Testing notes for the next session:** the environment "Sogilex" allows the live hosts, so production can be checked
directly. Sign-in is protected by Cloudflare Turnstile: do NOT try to automate past it; use rolled-back SQL as a
throwaway user (pattern in the ledger) or the owner's phone. Keep businesses separate in all tests and screenshots
(Cigars 101 = cigars, Evergreen = lawn; never mix).

## Update 2026-12-01, remediation brief (read this first)

Owner shared "Sogilex 100-Point Remediation Brief" (an outside review). Ledger: design/remediation-ledger-2026-12-01.md
on branch claude/focused-davinci-q32bw6 of sogilex-site (and in the session). Environment "Sogilex" now allows the live
hosts (sogilex.com, www, build, sogilex.net + 3 demo sites, the Supabase host, challenges.cloudflare.com) so sessions
can verify production. Findings: live == main byte for byte (no caching issue). LIVE now (fc3d059 / ce0d995, verified
in production 21:25 UTC): Pricing / Start creating / Quotes & Invoices labels (owner yes), menus PDF only (owner: PDF
only, printing not included), "Couldn't load your Sogilex tools" instead of "being set up" / silent dead ends,
Examples 320px overflow fixed. Security: RLS on all 25 tables, cross-account read/write test = 0 rows, advisors OK.
Next: live workflow tests with a test account (owner OK'd reading sign-in codes via Gmail), invoice math, a11y,
Lighthouse, backups/account deletion; "See plans" button -> "See pricing". Owner decisions open: headline, change
caps (C), free sample scope, LLC/legal, 5-user test. sogilex-site adoring-mayer branch: merging main conflicts (old
switch-over Plans page + About draft); resolve when the About page ships.

## Update 2026-12-01 (read this first)

- Porkbun `demo` test record deleted by the owner. Own web address panel on main (d69f628).
- **Sign-in typo guard on main** (owner: "push it to main"): email-code sign-in asks with shouldCreateUser:false; an
  unknown email shows "We don't have a Sogilex account for <email>. Is it spelled right?" + "Yes, create my account"
  (fresh Turnstile answer) or "Change the email". 11 browser checks with stubs. VERIFIED LIVE 12-01 by the owner (made-up
  email showed "no account"; no account was created). Was not verified against the live auth
  service (CAPTCHA enforced): the check accepts error_code otp_disabled or "Signups not allowed". Owner to try a
  made-up email once; if it says "We sent a code" instead, revert assets/sogilex-auth.js on main.
- **Flyers/Posts: up to 4 photos, each with zoom + drag "choose what shows" — on main 421957f** (owner, making his
  daughter's birthday flyer). Arrangement by count (1 big / 2 side by side / 3 big+two / 4 grid). Old `photo` converts;
  `photos` [{id,zoom,x,y}] saved. 15 browser checks. Not done (owner's list): a "Celebration or party" kind with happier
  looks; a design-only chat ("make photos bigger"), never rewriting the words (keeps the "exactly what you gave us" promise).
- **Flyer/Post photos round 2 on main** (owner: pictures "still look cut off", wants top/middle/bottom): Show = Whole
  photos (default, own shape, no crop) / Fill; Size = Auto (fills free space, default) / S / M / L; Where = above /
  below the headline / at the bottom; Arrange by count. 27 checks. Not done: "Celebration" kind; design-only chat;
  free dragging of each photo (advised against: Canva territory, breaks "always fits the page").
- **Menus photos LIVE** (Worker deployed + main 24526ad): whole photos default / Fill a strip; Adjust (zoom, focus) for
  the top photo and each section photo; shape r saved per photo so the online menu keeps it whole. main == live Worker.
- Branch hygiene: build work goes on `claude/focused-davinci-q32bw6` (= main + new work); `claude/adoring-mayer-jom4sb`
  only holds the launch wording + About draft and gets main merged in after each push.
- About page (draft, branch only): Keagan's story, area, role and fun facts filled. Waiting: Keagan's photo, Blake's
  form (owner has Sogilex-Team-Profile.pdf) + photo. Owner chose to wait for Blake before going live.
- Extra empty account edlerk98+cigars101@gmail.com (owner's typo) still exists; delete only if the owner asks.

## Update 2026-11-30, own web addresses (read this first)

- Owner created Cloudflare token "Sogilex domains" (zone sogilex.net only, SSL and Certificates: Edit, no expiry) and saved
  it as Supabase secret CF_DOMAINS_TOKEN. Fallback origin domains.sogilex.net is active.
- **DEPLOYED (owner: "deploy it"):** the own-address Worker = sogilex-build branch `claude/adoring-mayer-jom4sb`
  worker/sites.js (includes everything on main; 68 checks), and zone route `*/*` -> sogilex-sites. (Resolved 12-01: main
  now has the own-address Worker.) Rollback copy of the previous (main) Worker: identical to sogilex-build main worker/sites.js at 43ff160.
- **End-to-end test PASSED 2026-11-30** with demo.sogilex.com (owner's CNAME at Porkbun -> domains.sogilex.net):
  Cloudflare verified + issued the certificate in ~3 min; owner's phone showed Evergreen with no warning, and
  evergreenlawn.sogilex.net forwarded to it. Test custom hostname + custom_domains row REMOVED afterwards (0 left).
  Owner still to delete the `demo` CNAME at Porkbun. Owner's computer showed NXDOMAIN for a while (cached), phone fine.
- NOT yet proven: the CF_DOMAINS_TOKEN secret itself (the test used the "Sogilex publishing" token because the domains
  function refuses sogilex.com on purpose). First real check = the first real client domain through Build's Connect.
- **PUSHED TO MAIN 2026-12-01 (owner: "push it to main"), sogilex-build main d69f628; main == live Worker again.** Was: sogilex-build `claude/focused-davinci-q32bw6` = main + ONLY the
  own-address parts (Build panel, worker == live, 037/038, domains + billing functions). 12 browser checks. Held
  launch wording stays on `claude/adoring-mayer-jom4sb`. Pushing it makes main == live Worker again.

## Update 2026-11-30, leftovers done (read this first)

LIVE (Worker deployed, message-email v6, sogilex-build main 9c05a84, sogilex-site main eb72e53): share picture with
the current slogan (design/og/ source, og.png?v=2); sample request emails say "Business"; Evergreen demo
(DEMO_SLUGS in the Worker, evergreenlawn only): example banner, noindex, Reviews section + menu slot and
[PLACEHOLDER] text removed (no made-up reviews); lazy photos after the first two, at publish time.
Also LIVE: cigars101 is a demo too (banner + noindex on home and /shop) and is on sogilex.com/examples.
**NEXT: own web addresses.** Owner is on Cloudflare > My Profile > API Tokens (one token there: "Sogilex publishing").
Next owner step: Create token > Custom token "Sogilex domains", Zone sogilex.net, SSL and Certificates: Edit, then
save its value as Supabase secret CF_DOMAINS_TOKEN (never in chat). Then "Start here" steps 2-4.

## Update 2026-11-30, last (read this first)

- **Shop page matches the website: LIVE** (Worker deployed, sogilex-build `main` 30866a0). With a published website,
  /shop reuses the site's head styles, header and footer and puts the products in <main> (inheriting fonts/colors);
  no website = old template. Editor switch is now Edit / Shop page / Home page; Look hides Background/Button color
  when there's a website. Live online_shops: only cigars101 (owner's +cigar test account).
- **Owner rule: keep businesses separate in everything, including tests and screenshots.** (A demo put the cigar sample
  items on Evergreen in a LOCAL test only; owner asked why. Use each business's own kind of items.)
- **Own-domains Worker caution:** on the own-domains branch, the own-address code rewrites `slug.sogilex.net` links in
  HTML. matchedShop runs inside serveSite, so it's covered, but rerun the own-address checks before deploying it.

## Update 2026-11-30, end of day (read this first)

LIVE now (owner said "deploy it" for the Worker and "push it to main" for the rest):
- **Worker** (deployed; live == sogilex-build `main` worker/sites.js): websites link to their Shop/Menu by themselves
  and show up to 6 Featured items above Contact (details in the next section).
- **Build menu bar**: the six tools sit in the bar from 1180px wide (drop-down below that); "Products" is now
  **"Shop"** everywhere. **sogilex.com**: Services drop-down stays open on the way down (invisible bridge over the gap,
  desktop only); "Shop page" added to the services list.
- **Shop editor** (owner: the empty editor was "very very boring and will not sell"): "Shop page | On your website"
  switch, where On your website shows the owner's real published site with the Shop button and their items (042
  my_site_html, applied); a new Shop starts with example items picked from the kind of business, borrowing the
  website's photos, marked "Example", never put online, "Remove examples" clears them. Owner's ask "do 1 and 2".
- The own-domains branch (`claude/adoring-mayer-jom4sb`, sogilex-build) has `main` merged in again (no conflicts).
- Owner hasn't tried the Shop live yet. Next: owner opens Build > Shop on the +cigar account, makes one example their
  own, presses Put online, and checks cigars101.sogilex.net.

## Update 2026-11-30, latest (read this first)

- **Websites now link to their Shop and Menu, and show Featured items: BUILT + TESTED, NOT DEPLOYED.** Branch
  `claude/focused-davinci-q32bw6` in sogilex-build = `main` + only this change (ship from there); also merged into
  `claude/adoring-mayer-jom4sb`. Owner hadn't found the Shop (it's "Products" in Build's Tools menu, and sites never
  linked to /shop). Worker adds "Menu"/"Shop" to the site's own menu bar (before Contact/Reserve) and up to 6 items
  before the Contact section, at serve time (works on existing sites; off when the Shop goes offline). Products, Look:
  "On your website's home page: Show 6 items / Don't show items" (look.home, no DB change). Tested in Miniflare on the
  real cigars101/evergreenlawn/sweetannie pages. To ship (owner says "deploy it"): check live Worker == main, deploy
  the focused-davinci Worker (keep bindings, FORM_SECRET inherit), merge it to main (the Products page change goes live
  via GitHub Pages).
- Decided (owner, hypothetical cigar shop): the Shop stays a catalog with links (no Sogilex checkout). Tobacco online is
  age/shipping-restricted and card processors restrict it; items can link to the business's own Square/Stripe page.
- Own web addresses: Sogilex does NOT sell domains (kept); done-for-you clients get the domain bought in THEIR name.
  The $5 add-on can't be charged until Stripe is live (after the LLC).

## Update 2026-11-30, later (read this first, then the earlier 11-30 update below)

All of this is LIVE (sogilex-build `main` at 47212ab; Supabase migrations 039, 040, 041 applied; Worker deployed).
- **Products (Shop page) LIVE, redesigned.** The owner found v1 and v2 "extremely confusing". They approved a mockup, then
  this edit-on-page version: build.sogilex.com/shop (shop/index.html, assets/shop.js, assets/shop.css). Any business
  can use it, not only shirts or food. Each item: name, price, description, up to 3 photos, up to 2 option lists, sold
  out, and its own link. Page look: accent color, light or dark, grid or list, photo shape. Button: Buy, Order, Book,
  Get a quote or Contact us. Links can be https, mailto or tel. Up to 100 items. The public page is <name>.sogilex.net/shop,
  served by the Worker. Shop photos are stored in the R2 bucket sogilex-shop-photos (Worker binding SHOP_PHOTOS).
  The photo library limit is now 200 (migration 040).
- **DONE 2026-11-30 (sogilex-build bb39cb8): `main` is merged into the own-domains branch**, so the held Worker now
  has /shop, /shop-photos and /shop-logo.png (they run inside serveSite, at both addresses). At an own address every
  HTML page (home, /menu, /shop) now gets its canonical/share links rewritten, not only home. 10 checks in Miniflare
  with a mocked database. Still: before deploying, check the live Worker code == `main` (nothing shipped since 47212ab).
- **Several businesses under one sign-in (option B) LIVE.** It's in the Account menu as "Switch business"
  (assets/switcher.js, on every Build page). Each business is still its own account. You add one with a new email, for
  example a Gmail +name address. Other businesses' sessions are kept only in that browser. The owner tested it with a
  +cigar account (use the email code, not a password, for new accounts).
- **Publish fix LIVE.** Publish is blocked while Edit words or photos has unsaved changes. The button says "Save your
  changes first". Before this, unsaved placeholder edits never reached the published site.
- **American English LIVE.** build-site (v19) and edit-site (v6) prompts now require American spelling. Existing sites
  keep their old spelling until the owner asks Build "Change all spelling on my site to American English". This hasn't
  been checked with a live build yet: that's the owner's next step.
- **Still open:** everything under "Still to do" and "Other open items" in the earlier 11-30 update. Also: the share
  picture still has the old slogan, and the message-email "Restaurant" label is still there.

## Update 2026-11-30 (read this first, then the 11-25 update and "Start here" below)

**Positioning changed (owner): sell done-for-you to ANY local business (owner's examples: a bar and grill and a small
HVAC company), not only restaurants.** Owner first said "mostly restaurants", then corrected it; keep to "any local
business", restaurants add a menu. Don't let homepage wording turn either kind away.
- **Done-for-you plans (owner approved, LIVE):** Website $249 setup + $35/month; Website + marketing (4 posts + 1 flyer a
  month) $399 + $139/month; Menu (restaurants) $149 + $25/month. With the menu the website plans are $349 + $45 and
  $499 + $149 = the old Menu + website and All-in-one prices (menu add-on = +$100 setup, +$10/month). Unchanged for
  restaurants. "Unlimited changes" is still a cost risk (owner decision C: cap or track minutes per client first).
- **Self-serve shown on /plans/ (LIVE):** "After the beta: two small plans": Basics $9/$90, Do it yourself $19/$190, limits
  copied from the live plans table. Payments are still not open. Flag to owner: DIY's 30 website changes a MONTH is low.
- **Homepage (LIVE):** label "Websites, menus, posts and flyers for local businesses"; H1 / **slogan "Designed for you.
  Kept up to date."**; "Looks designed. Not churned out." now heads How we design. Order: hero, 01 Done for you (plans +
  form), 02 Do it yourself (tools), 03 How we design; "How Build works" moved to /services/. Owner hasn't confirmed the
  slogan for social media bios yet (suggested bio: "Menus, websites and posts for restaurants..." needs the
  any-business wording now). The share picture assets/og.png still says "Design for local businesses."
- **Free sample form (LIVE):** one form for everyone: business name, kind of business, what they need (website, menu,
  posts and flyers, not sure); kind + needs are written at the top of the note (no DB change). Tested end to end
  2026-11-30: a request reaches the Sogilex inbox (hello@sogilex.com forwards to the Sogilex Gmail, not the owner's
  personal Gmail). Follow-up: the email still labels the business name "Restaurant" (message-email function, needs a
  deploy).
- **Audit round (both sites LIVE):** compared ChatGPT's and Claude Duet's audits; fixes shipped: privacy says what is
  really kept (finished pages, not descriptions or change requests; verified in code) + Turnstile; service cards in
  static HTML (scripts/render-services.js, rerun after editing assets/services.js); share picture + Organization
  structured data; favicon.ico; consistent wording/American spelling on both sites ("About your business", "Brand
  color", one account line); Build header 2 rows on phones; Turnstile compact under 300px (not seen live); canonical
  + robots on build.sogilex.com. Build already warns before publishing [BLANKS] (since 11-24).
- **Still to do (audit):** Evergreen demo = banner + noindex for demo slugs + remove placeholders (Worker change, needs
  "deploy it"; or owner removes the sections in Build); lazy-load photos on published sites (Worker, same deploy).
  Owner decisions: done-for-you terms (cancellation, refunds, QR after cancel: needs LLC + lawyer), change caps and
  turnaround, a phone number ("text us" has none), AI demo photos, Sweet Annie typo/photos (ask her), Enforce HTTPS
  in GitHub Pages settings (owner only), Meta tracking (privacy wording + opt-out email first).
- **Other open items:** Cloudflare move (owner step 1: add sogilex.com to Cloudflare, Free plan; then Email Routing
  before switching nameservers at Porkbun; the session's key can't create zones). Meta pixel/CAPI waits for the move
  and owner answers; the CAPI token was pasted in chat once, so generate a fresh one when building it.
- **This branch is further behind `main` now.** Its held switch-over Plans page conflicts with the new live Plans page:
  merge `main` into this branch first and keep the live plan structure.

## Update 2026-11-25 (read this first, then "Start here" below)

**sogilex.com round LIVE on `main` (owner: "push it to main"), commits dff44ac + 5ec5e0f.** Details in the `main` copy of
this file and the commit messages. robots.txt + sitemap.xml (11 pages; owner confirmed live), 404.html, canonical +
twitter:card on every page, "Made better this week" moved to /changelog/ (homepage keeps one link; add new cards there),
phone menu button up to 860px (assets/nav.js), /services/ card titles h2, a night-coloured text halo so text stays readable
over the animated sunset (measured 27 -> 2 spots below WCAG AA), Services drop-down no longer behind the homepage showcase,
/menus/ sign-up button "Tell me about new looks" (was "Join the waitlist") and privacy wording "Menus updates".
- **This branch is now BEHIND `main` on sogilex-site.** Before shipping the switch-over wording or the About page, merge
  `main` into this branch first; expect conflicts in index.html, plans/menus/privacy heads and assets/site.css.
- Owner can't see Basics/DIY on their own account page: they're on Team, which hides "Change plan" on purpose. To see the
  plans and try a test checkout, sign in with the Yahoo test account (in billing_testers).
- Blake answered the business plan: details are in the private business plan doc, NOT here (this repo is public). Open
  question for the owner: see the private doc.
- Still next for own web addresses: step 1 below (owner creates the Cloudflare "Sogilex domains" token). Untouched today.

## Start here: handoff at the end of 2026-11-24 (latest session)

**Where we stopped (owner ended the day mid-feature): own web addresses (www.theirbusiness.com), $5/month add-on.**
Everything is built and tested on branch `claude/adoring-mayer-jom4sb`; parts are live (database 038, billing v4, domains
function v1, Stripe prices). Remaining, in order (details under "Own web address" below):
1. **Owner:** create a Cloudflare API token "Sogilex domains": Zone = sogilex.net, permission SSL and Certificates: Edit
   (Zone Read if asked); paste its value as Supabase secret **CF_DOMAINS_TOKEN** (Edge Functions -> Secrets). Walk
   them through it ONE step at a time; never let them paste it in chat. (Their "Sogilex publishing" token already has the
   same permission but its value can't be shown again.)
2. **Claude, with the owner's OK ("deploy it"):** deploy the branch Worker (`worker/sites.js`; keep bindings, FORM_SECRET
   inherit; check live code == main first) and add zone route `*/*` -> sogilex-sites (Workers Routes write is on the token).
3. **End-to-end test without buying a domain:** owner adds CNAME `demo` -> `domains.sogilex.net` at Porkbun (sogilex.com
   DNS); Claude creates custom hostname demo.sogilex.com via API + a custom_domains row (status active once Cloudflare
   says so) for the owner's Team account (site evergreenlawn); check https://demo.sogilex.com shows Evergreen with a
   padlock and evergreenlawn.sogilex.net forwards; then remove both (the domains function refuses sogilex.com on purpose).
   This also tests domain_site/site_domain against real rows (not yet done).
4. Owner says "push it to main" -> push the Build panel + Worker + 038/function files to sogilex-build `main`.

**Held on the branch on purpose (do NOT push before their time):**
- sogilex-build: the switch-over wording ("· beta" labels, Build Privacy & limits, Publish tag) -> switch-over day.
- sogilex-site: the switch-over wording (Plans page with Free trial / Basics / Do it yourself, "Start free", no Beta
  tags, Menus FAQ) -> switch-over day; the About page (13 `.todo` blanks; waiting for the owner's story/photo and Blake's
  answers) -> when filled.
Everything else from this session is live on `main` (see the dated sections below).

**Biggest open item for launch is on the owner: the Missouri LLC**, then Terms/Privacy under it (billing, refunds,
"offline when a plan ends"; the Terms still say "a free beta") with a lawyer's read, then Stripe live + the switch-over
checklist (section "LOCKDOWN PHASE 1"). Ask for the LLC name; offer to draft Terms/Privacy then.

**Business plan v2 (2026-11-24): https://claude.ai/artifact/EvFr1E79exNrUjeupqbKPj** (Claude Doc, private to the owner; logo on every tab). Built from the Nov 23 plan + the owner's ChatGPT review. Tabs: Plan (summary, pricing with Decided/Proposed status, sales funnel chart, costs with the AI unit fixed, 12-month forecast chart: base ~$1,670/mo by month 12, risks and launch blockers incl. moving off GitHub Pages, what changed), Founder decisions (private), 90-day plan (owners), For the lawyer and accountant. The Nov 23 doc (PhM9gHYKiWhdGVs5ZH8M5E) is kept as the original.

**Titles (owner, 2026-11-24): Keagan = Founder & CEO, Blake = Co-founder & President.** Updated in the business plan doc (team table) and the About page draft; the doc's "What's next" tab now lists what the operating agreement should settle (final say, signing, spending limit, tie-breaks).

**Decisions made this session (keep to them):** Basics $9/$90; Do it yourself $19/$190; own address $5/mo ($50/yr) add-on,
included in done-for-you website plans, Team, Comp; 14-day free trial (clock starts at switch-over for old accounts);
trial websites are preview-only; "Made with Sogilex" line on trial downloads; owner's mom = Complimentary; nobody else
comped; sprayedbyjeanna was a TEST site by Blake's wife (now unpublished). Sogilex does not sell domains.

## Earlier handoff (2026-11-22 to 11-24 session)

**State:** everything below is live on `main` and deployed (database migrations 025-027, build-site v17, the Worker),
except the About page. sogilex-build: branch = `main`. sogilex-site: the working branch `claude/magical-fermat-rwiczu`
is ahead of `main` by the About page + the menu swap + design files (logos, profile form). **Do not merge the About
page to `main` while it has `.todo` blanks** (13 now); the logo and profile-form files under `design/` are safe to
merge any time.

**Built and live this session (details in the sections below):** business hours in Build; link preview picture
(Open Graph); Edit words + reworked Adjust photos (frame shapes); publishing copies only new photos (fixed 6 blank
photos and Cloudflare KV write usage); contact-form spam fix (FORM_SECRET, 027); quote extras (add-ons, terms,
signature, New quote/New invoice cards, 026); invoice price-box fix; homepage: New in Sogilex, showcase of real
output, lighter "How we design"/"How Build works"; first real example (Sweet Annie Photography, owner's mom, with
permission, on /examples/ and the homepage).

**Waiting on the owner or others (don't do these for them; remind gently, one at a time):**
1. Blake's answers to the business plan (Claude Doc https://claude.ai/artifact/PhM9gHYKiWhdGVs5ZH8M5E, tabs: plan and
   "What's next"). Terms between the founders stay in that private doc, never here.
2. For the About page: owner's 2-3 sentence story, owner's profile answers (title Founder & CEO, confirmed 2026-11-24),
   Blake's filled profile PDF (`design/team-profile/`), both photos (by email to hello@sogilex.com or in chat).
3. LLC steps (order in the doc's "What's next" tab): Missouri LLC → operating agreement + lawyer → EIN + bank →
   legal pages under the LLC + copyright agent (register it AFTER the LLC, under its name, ~$6) → Stripe + first
   paying customers.
4. Later, owner's choice: Google Workspace emails (~$17/mo for two), Claude Team for owner + Blake (2-seat minimum,
   ~$25/seat/mo; export data first; moving a personal account in is one-way). The owner is moving to a new chat now and
   may later move to a Claude Team workspace: if this session runs in a new account, the "Sogilex" environment,
   its Cloudflare key (secure credential form, never chat) and the connectors (GitHub, Supabase, Gmail) must be set
   up again there.

**2026-11-24 (later session): "Show up on Google" DEPLOYED 2026-11-24 (owner: "deploy the Google work")**: 028 applied,
Worker = main + Google (live code checked == main first; bindings kept; 21 Google + 13 offline checks). On `main` 2026-11-24
(main's worker == deployed). sogilex-build branch now differs from main ONLY by the switch-over wording. Worker: canonical link, `/sitemap.xml` + robots line, schema.org
WebSite + LocalBusiness (phone, hours) from what the page shows; migration `028_google.sql` (publish_site returns
hours). Details: `sogilex-build/docs/PUBLISHING.md`. To ship: apply 028, deploy the Worker (keep FORM_SECRET
"inherit"), merge the build branch, then republish each site. Found: all 3 live sites already had title, description
and lang; sprayedbyjeanna shows `[PHONE NUMBER]` and `[PRICE]` to visitors and Google, evergreenlawn (demo) shows
`[CUSTOMER NAME]` reviews. Suggested next: warn in the Publish box when a page still has [BLANKS].

**2026-11-24: Zoom in Adjust photos (owner: "I could not crop a photo. Only move it around.")**, on branch
`claude/adoring-mayer-jom4sb` in sogilex-build, not on `main` yet. Zoom slider 100-300% next to Frame shape: the photo
is enlarged (`transform: scale`) around its focus point and clipped back to its frame (`clip-path: inset`), so the
layout doesn't move; drag/arrow keys move the focus point; inline `animation:none` on a zoomed photo (a hero
slow-zoom animation would override it); Whole photo disables zoom; Reset clears it. 20 browser checks with real
photos (gallery, box, background, save contents, reopen, phone width). Arrow keys move the slider while it has focus
(normal slider behaviour); click the photo first to nudge it. Not yet tried on an iPhone.

**2026-11-24: Complimentary plan (029, applied live).** Hidden plan `comp` ($0, Beta's tools + daily limits,
publishing). Owner's mom (Sweet Annie account) is on it (subscriptions row, status active, no Stripe ids), so the
launch switch (default_plan -> 'trial') doesn't affect her. The owner's own account stays on `team` (more than comp).
**Stripe work must only touch subscription rows that have a stripe_subscription_id** (never comp/team). Known: the
account page shows comp as "Free" with a "Change plan" button (harmless until payments exist; hide it for comp/team
before Stripe). Still to decide before lockdown: who else gets comp (10 accounts; sprayedbyjeanna is on beta), and the
base plan (advised: ~$9/mo for flyers/posts/printed menus/invoices, no website or publishing; owner sets name, price, caps).

**2026-11-24: Basics plan (030, applied live; page changes on branch `claude/adoring-mayer-jom4sb`, not on main).**
Owner approved the advisor's suggestion: `basics`, **$9/month or $90/year**, flyers + posts + printed menus + quotes/
invoices (same saved-item room as Do it yourself), 15 captions and 3 menu photo reads a month, **no** website builds,
website changes, publishing or online menu. Limited by scope and amount, never by worse-looking output. Shows in
"Change plan" on the account page (public plan, like Do it yourself); NOT on the sogilex.com Plans page until payments
work. plan_full now says "Website builds aren't part of the Basics plan..." for a 0 limit. Tested: live SQL in an undone
transaction; 8 browser checks (Build note + link, account meters). Self-serve ladder: trial (free, once each) → Basics
$9 → Do it yourself $19 → done-for-you. Lockdown order: comp accounts → Stripe (after LLC) → default_plan 'trial'.

**2026-11-24: LOCKDOWN PHASE 1 started (owner: "start phase 1, nobody else" = only the mom is comped).** Plan: phase 1
(no LLC needed): (1) upgrade prompts, (2) "Made with Sogilex" on free-trial downloads only, (3) Stripe in TEST mode end
to end (pay, plan changes, renew, cancel, site/online menu offline when a subscription ends), (4) wording sweep "free
beta" -> "Start free" + Basics/DIY on the Plans page (ships on switch-over day). Phase 2 (after LLC): terms under the
LLC, Stripe live, default_plan -> 'trial', publish wording. Testers other than the mom lose beta access at the switch.
- **(1) done, on branch `claude/adoring-mayer-jom4sb` (sogilex-build), not on main:** `assets/upgrade.js` (loaded on
  Build, Menus, Flyers, Posts, Invoices): any plan-limit message opens a box with the plans that would help (Basics
  and/or DIY; Basics left out for website/publishing/online-menu limits; prices from `plans`), Choose -> /checkout/.
  Daily Beta/Team limits stay plain text. Free-trial line above each tool ("1 of 1 post used"). Fixed: Flyers/Posts
  said "Couldn't save. Check your connection." at the trial limit. 19 browser checks.
- **(2) done, same branch, not on main:** free-trial mark "Made with Sogilex · sogilex.com" (`SogilexUpgrade.MARK`,
  shown when the plan's window is 'ever') on flyers/posts (under the footer, inside the fit), menus (pill in the last
  page's bottom margin) and quotes/invoices (page foot); in preview, Save image, Share and print; paid plans drop it.
  Not on website downloads (trial websites can't be published; decide later). 22 browser checks, trial vs Basics.
- **(3) Stripe TEST mode built (2026-11-24); function + database live, pages on branch.** Stripe account (owner's;
  test key saved on the "Sogilex" environment as a network secret for api.stripe.com AND as Supabase secret
  STRIPE_SECRET_KEY). Stripe products/prices made by API with lookup keys basics_month/_year, diy_month/_year ($9/$90,
  $19/$190); customer portal config (metadata sogilex=1: card, receipts, switch Basics<->DIY, cancel at period end);
  webhook -> https://sdltqbctuieyjlujsdhj.supabase.co/functions/v1/billing (6 events; its signing secret is not used:
  the function re-reads each event and then the subscription itself from Stripe, so replays can't undo changes).
  Edge Function `billing` v2 (verify_jwt off): actions checkout / confirm / portal + webhook. Plans come only from the
  price lookup key; comp/team rows without a Stripe id are never changed and can't check out. **Test-mode guard:** with
  an sk_test_ key only app_settings 'billing_testers' (user ids, comma-separated; now empty) can pay or be synced;
  others get "Payments aren't open yet" and the checkout page saves their choice as a request (old behaviour).
  031 (my_plan.billing_managed), 032 (service_role select on app_settings: without it every account counted as a
  non-tester). Tested live against Stripe test mode with throwaway accounts (deleted): subscribe Basics -> basics,
  switch to DIY yearly -> diy + publishing, cancel -> back to default, comp account + paid sub -> stays comp, non-tester
  ignored, tester synced. 17 browser checks (checkout, return confirm, Manage billing, past due, comp, beta).
  **Live on main 2026-11-24** (checkout, Manage billing). Owner's test account (a Yahoo address, not the Team one) is the
  only billing tester. **Fixed (033):** request_plan_change used to insert an ACTIVE row with the current plan, pinning
  that account to Beta past the launch switch; new requests are stored 'canceled' and the one pinned row was repaired.
  **Owner tested 2026-11-24: real browser checkout with test card on the Yahoo test account -> Basics, renews Dec 24, via Stripe; works.**
  **Offline when a plan ends: built 2026-11-24.** 034 applied live (site_live(slug); public_menu needs can_publish).
  Worker change committed on the branch (on top of the undeployed Google work) and as a main-based commit (local
  branch `offline-main` in the session; recreate by cherry-picking the branch commit onto main). **Worker DEPLOYED
  2026-11-24** from main + this change only (live code was checked equal to main first; bindings kept, FORM_SECRET
  inherit). Pushed to `main` 2026-11-24 (main's worker == deployed). 13 miniflare checks on both copies. At the launch switch Sprayed by Jeanna (Beta)
  goes offline unless it gets a plan: **owner decided 2026-11-24: do NOT comp Jeanna** (owner, later: it's only Blake's wife testing what a site looks like, not a real business); Evergreen (team) and Sweet Annie (comp) stay up. Done-for-you plans stay manual.
  **Going live (after LLC):** swap both secrets to the sk_live_ key, recreate products/prices/portal/webhook in live
  mode (same lookup keys), then the switch-over.
- **Found:** trial caps on flyers/posts/invoices count SAVED items, and one item can be edited into a new one
  forever, so for the no-AI tools the trial limit barely limits. The "Made with Sogilex" mark (2) is the real lever.

**2026-11-24: Launch wording prepared (phase 1 item 5), on branch `claude/adoring-mayer-jom4sb` in BOTH repos, NOT on
main (it goes live on switch-over day).** sogilex.com: Plans page section 01 = three cards (Free trial $0 / Basics $9 or
$90 / Do it yourself $19 or $190, with the exact limits; Choose buttons -> build.sogilex.com/checkout/), lede and meta,
homepage hero button "Start free" + tools line, Services lede, service cards lose the "Beta" tag, Menus/Flyers/Posts/
Invoices pages (meta, og titles, crumbs, buttons "(try it free)", Menus FAQ on cost/online menu), Examples line.
Tools: no "· beta" eyebrows; Build Publish tag "Do it yourself"; Privacy & limits text. Commits are wording-only.
**Switch-over day checklist (in order):** (1) LLC formed; Terms + Privacy rewritten under the LLC with billing, renewal,
cancellation/refund wording and "site offline when a plan ends" (the Terms still say "a free beta" everywhere), lawyer
read. (2) Stripe live: swap the Supabase secret STRIPE_SECRET_KEY and the environment's api.stripe.com secret to the
sk_live_ key; recreate products/prices (same lookup keys), portal config (metadata sogilex=1) and the webhook in live
mode. (3) (Nothing to tell anyone: sprayedbyjeanna is only a TEST site by Blake's wife.) (4) Push the
wording commits to main in both repos (sogilex-site: cherry-pick ONLY the wording commits, not the About page).
(5) Start the trial clock, then flip: `insert into public.app_settings (key, value) values ('trial_epoch', now()::text) on conflict (key) do update set value = excluded.value;` then `update public.app_settings set value='trial' where key='default_plan';` (without trial_epoch, every account older than 14 days is 'Free trial ended' at once). (6) Check a beta tester sees the
trial line, the mark and the upgrade box; Evergreen + Sweet Annie stay up; Jeanna offline.

**2026-11-24: 14-day free trial + website preview-only on the trial (owner: "do 1 and 2", worried free users never pay).**
035 applied live: hidden plan 'expired' ("Free trial ended", nothing included); plan_of turns 'trial' into 'expired' after
trial_ends(user) = greatest(account created, app_settings 'trial_epoch') + 'trial_days' (default 14). Ended = read-only:
triggers refuse edits to flyers/posts/inv_docs/menus (deleting still works), plan_item_cap refuses new items, AI refused
with "Your free trial has ended...". my_plan.trial_ends. Tools (sogilex-build branch, not on main yet):
SogilexUpgrade.gate('site') = website Download/Copy/Open full size need can_publish (trial = preview only; DIY/beta/
team/comp fine); gate('export') = Save image/Share/Print refused when ended; trial line shows days left (Menus too);
the box opens once per minute per message (autosave). Tested: live SQL in an undone transaction (old account ended
without epoch, full 14 days with it, team/comp/paid unaffected, edits/new items refused) + 19 browser checks; earlier
suites rerun (66 checks). Plans page trial card updated on the site branch ("$0 for 14 days").
Advice given: free users cost ~$0.80 max in AI; the risk is value without paying; no card-upfront (hurts sign-ups for
an unknown brand); screenshots make hard caps on no-AI tools impossible, so time + the mark are the levers.

**2026-11-24: Fix (owner noticed): cancelling in Manage billing looked like nothing happened.** Stripe had it (cancel at
period end, Dec 24) and Sogilex received it, but didn't store it, so Your account said "renews". 036 subscriptions.cancel_at
+ my_plan.cancel_at; billing v3 stores it (null when kept/ended); account shows "ends <date>" + a note. Live on main.
14-day trial code also on main (wording still held for switch-over).

**2026-11-24: Blanks warning in the Publish box (live on main 2026-11-24).** Counts [PLACEHOLDER]s in visible
text, tel:/mailto: links, title and meta description (not CSS); "Fill them in" opens Edit words at the fill-in boxes;
publishing with blanks asks first. 13 browser checks; earlier suites rerun. Jeanna's live site has 6 (seen 11-24).

**Correction (owner, 2026-11-24): sprayedbyjeanna.sogilex.net is NOT a friend's business. Blake's wife made it to see what
a site looks like.** No warning needed at switch-over. **Unpublished 2026-11-24 (owner: "unpublish it")**, done
the way Unpublish does it: sites row deleted, then the 6 KV copies (site, photos list, 3 photos, logo). Her builds,
photos and logo in Build are untouched; she can publish again. Published sites now: evergreenlawn, sweetanniephotography.

**2026-11-24: Own web address (custom domains) — owner decided: $5/month add-on to Do it yourself, included in the
done-for-you website plans. Cloudflare set up, Sogilex side NOT built yet (about 2 sessions).** Done: owner enabled Cloudflare
for SaaS (Custom Hostnames) on sogilex.net with a card on file, and added "SSL and Certificates: Write" to the "Sogilex
publishing" token (same token value). Claude: proxied AAAA domains.sogilex.net -> 100::, fallback origin =
domains.sogilex.net (active), 037 reserves domains/fallback/customers/etc. as site names. Customers will CNAME
www.theirdomain -> domains.sogilex.net (bare domain: forward to www at their registrar; apex proxying is Enterprise-only).
To build: table custom_domains (one per site, status), Build panel "Use your own web address" (enter domain, show the
record, live status via the Cloudflare API from the Worker/api), Worker: route `*/*` on the zone + host -> slug lookup
(KV host:<domain>), slug.sogilex.net 301s to the own address, canonical/og/sitemap use it; offline rule unchanged;
Stripe add-on product "Own web address" $5/mo as a second subscription item (lookup key domain_month), plan gate:
diy/dfy_site/dfy_all/team/comp; removing the add-on or the plan drops the hostname. Sogilex does NOT sell domains.
**Progress 2026-11-24 (part 1 of 2):** 038 applied; billing v4 deployed (add-on synced live in Stripe test mode: plan picked
from the items, domain_addon true); `domains` function v1 deployed (needs Supabase secret CF_DOMAINS_TOKEN from the owner:
a Cloudflare token for sogilex.net with SSL and Certificates: Edit); Stripe prices domain_month $5 / domain_year $50 (yearly
plans need a yearly item: $50 = 2 months free, owner may change). Worker change committed on the branch, NOT deployed; the
zone route `*/*` (so customer domains reach the Worker) NOT added yet. Not built: the Build panel. Cleanup done (throwaway user deleted, billing_testers = Yahoo test account only).
**Part 2 built (2026-11-24):** Build panel "Your own web address" (branch, not on main; 13 browser checks). DB lookups
domain_site/site_domain not yet tested against real rows (the SQL test tool timed out once): check them in the end-to-end
test. **To go live:** (1) owner: Cloudflare token "Sogilex domains" (sogilex.net, SSL and Certificates: Edit) pasted into
Supabase secret CF_DOMAINS_TOKEN; (2) deploy the Worker (branch version) + add zone route `*/*` -> sogilex-sites;
(3) end-to-end test without buying a domain: owner adds a CNAME `demo` -> domains.sogilex.net at Porkbun (sogilex.com's
DNS), Claude creates the custom hostname demo.sogilex.com by API + a custom_domains row for the Team account (Evergreen)
(the domains function refuses sogilex.com names on purpose), check https://demo.sogilex.com, then remove both;
(4) push the Build panel to main. Portal limit to know: Stripe's Manage billing can't switch plans on a subscription with two items
(cancel still works).

**Next builds the owner can pick (advisor's order):** (1) finish the About page when the answers arrive; (2) "Show up
on Google" for published sites (title/description, LocalBusiness data with hours, sitemap); (3) reuse saved
business hours in Menus and Flyers. Keep the homepage "New in Sogilex" cards current when things ship.

**Working notes for the assistant:** the owner says "push it to main" to publish; don't push to `main` without it
(an automatic permission check blocks unrequested `main` pushes). The Supabase connector's Execute SQL and Query logs
are set to always-allow. Costs estimate (2026-11-23): ~$27/month today, ~$35-85/month with 10 customers (AI ~$0.28 a
build, ~$0.10 a change). Logos: `design/logos/` (every document gets the logo at the top).

## Owner's standing rules for documents (2026-11-23)

- **Every document made for Sogilex carries the Sogilex logo at the top** (owner: "Any document that we make, I will
  always want the logo on it"). Use `design/sogilex-logo-badge.png` (or the set in `design/logos/`; 1038x308, the two sunset squares + SOGILEX
  wordmark on night plum, readable in light and dark mode; source `design/sogilex-logo-badge.html`, rendered at 2x).
  In a Claude Docs doc: upload it as an asset to the doc's artifact, create a blob, insert `![Sogilex logo](blob/<id>)`
  above the title of every tab. Business plan (Claude Doc, private to the owner):
  https://claude.ai/artifact/PhM9gHYKiWhdGVs5ZH8M5E (tabs: plan, "What's next").

## Where we left off (2026-11-22)

- **Business hours + link preview picture built and deployed 2026-11-22** (database 025, build-site v17, Worker). The
  Build page changes went live on `main` 2026-11-23 (with Edit words, the reworked Adjust photos and the publishing photos fix). See "Next website features" below.

- **Quotes & invoices (5th tool) built 2026-11-20** (owner approved the plan, including the advisor's additions:
  the owner is the first user, billing their own done-for-you clients; "Bill this again next month" for care plans).
  See the "Quotes & invoices" section below. **Live** (database, build.sogilex.com/invoices/ and
  sogilex.com/invoices/, pushed to `main` 2026-11-20); not yet used by the owner with a real sign-in. **Owner's test:** make a real invoice for themselves (e.g. a $149 setup
  for a pretend client), print it to PDF, check it reads right. Next for this tool, when asked: email from Sogilex,
  Stripe "Pay now", reminders.
- **Owner corrections (2026-11-20), keep to them:** Sogilex sells **nationwide**. Saying it is **based in St. Louis
  is fine** (and the demo lawn business can say St. Louis); what is not wanted is wording that limits the market to
  St. Louis (e.g. "for restaurants in St. Louis"). **No founding
  offer / no "first 10 half price"**: a session invented it; the owner never offered it. Both removed from the
  homepage and the offer sheet. Don't add offers, discounts or prices the owner didn't state.
- **Owner's instruction (2026-11-20): not going to market yet; focus is the website (sogilex.com and the tools).
  Do NOT bring up the restaurant visit, Poor Richard's, sales or "talk to customers first" until the owner raises it.**
  (The case for testing with customers has been made several times; the owner has heard it and decided.)
- Security advisor checked 2026-11-20: `rls_auto_enable` (the event trigger that turns on RLS for every new table)
  locked to the owner (`019_lock_rls_auto_enable.sql`; trigger still works). The remaining "SECURITY DEFINER callable"
  warnings are the tools' own RPCs, each checking `auth.uid()`; the two open to anon (`public_menu`,
  `submit_site_message`) are intended (online menus and contact forms). Leaked-password protection: on.
- All of 2026-11-20's work is live and the owner checked it: Posts + AI captions, Services tab, done-for-you
  section, Atlas closed. The first real AI caption worked.
- **"Services" tab (2026-11-20, owner: "each time we add something it needs to automatically go under that tab"):**
  one list, `sogilex-site/assets/services.js` (`window.SOGILEX_SERVICES`), builds the Services tab with its
  drop-down on every page (it replaced "Tools"; shows on phones too), the homepage cards (`<div data-services>`,
  section renamed "01 / Services") and the new page sogilex.com/services/ (`data-services="full"`). **To add a
  service: add one entry to that list.** Tested: a 5th entry appeared in the menu and the cards with nothing else
  changed. New pages need `<li class="nav-services"><a href="/services/">Services</a></li>` in their menu and
  `<script src="/assets/services.js" defer></script>`.
- **Posts (4th tool, free beta) is live** at build.sogilex.com/posts/ with a page at sogilex.com/posts/ and a 4th
  homepage card. Owner paused Menus to pick a 4th service: résumés were advised against again (individuals, not
  businesses; free competition; no repeat income); owner clarified Sogilex is for any local business, not only
  restaurants (selling stays restaurant-first for now). Chosen: social posts first, quotes/invoices later.
  See the Posts section below.
- **Homepage section "04 / Done for you" is live** (owner approved prices going public): headline, the two price
  cards from the offer sheet ($149 + $25/mo menu; $349 + $45/mo menu + website), "No contracts", and a "Get a free
  sample menu" form. Requests go to table `sample_requests` (`sogilex-site/supabase/sample_requests.sql`: anyone can
  insert, nobody can read via the API; one per email a day, 30 a day in all) and are emailed to hello@sogilex.com by
  `message-email` v4 (action "sample", Reply-To the requester). Owner confirmed hello@sogilex.com reaches them.
  No "Most popular" label: no customers yet, so it would be a made-up claim.
- **Pricing advice given:** prices are fine and low; the risk is "unlimited changes" eating time. Decide a private
  fair-use line for the one-page agreement (e.g. a full redesign = $75). Ask early customers for permission to
  show their menu as an example plus a one-line quote (no discount attached: owner has no founding offer).
- (Parked by the owner until they bring it up: the first restaurant visit with a printed sample menu.)
- Parked by the owner: an AI help chat (advised: not until self-serve users ask repeated questions), and a
  "Questions? Text us" line with phone numbers. Résumé maker stays parked (wrong customer); suggested 4th service
  instead: weekly social posts made from the menu (specials/dishes as Instagram/Facebook images).
- **Savepoint Atlas shut down (2026-11-20, owner: "nothing to do with what I am building"; its 2 users were
  testers).** Removed from the homepage; atlas.sogilex.com now shows one "has closed" page (old pages redirect to
  it; the app is in the `savepoint-atlas` repo history). Its database pieces were dropped by
  `sogilex-build/supabase/015_remove_atlas.sql` (data was placeholder test entries only), including the sign-up hook
  that made an Atlas profile for every new account (dropped first, so sign-ups don't break). Atlas wording removed
  from the sign-in boxes. The `savepoint-atlas` repo stays only to serve the closed page; no more work there.
- Done by the owner 2026-11-20: Supabase sign-in email templates (Magic link + Confirm signup) no longer mention
  Atlas ("One Sogilex account works for Build, Menus and Flyers."); Site URL confirmed https://build.sogilex.com.
- Flyers is live (merged 2026-11-19). See the Flyers section below.
- **Offer sheet filled in** (contact details are on the private canvas only, not here); turnaround days and
  "spots left" removed for now.
- **Business direction decided: done-for-you.** The owner sells menus (print + online + QR) and websites to local
  restaurants as a service, using Sogilex as the tool, rather than self-serve software first.
- **Offer + price sheet made** (2 letter pages, design canvas, private to the owner):
  https://claude.ai/artifact/VbFfATarqVS9VNuapzoJbQ . Page 1: "Your menu, on paper and online. Done for you." with
  a free-sample hook ("I'll redo your current menu"). Page 2 prices: setup Menu $149 / Menu + website $349;
  care plans Menu $25/mo, Menu + website $45/mo (unlimited changes within 1 business day); extra menu $75; same-day
  change $25; printing at cost; yearly = 2 months free;
  own domain "coming soon". Placeholders the owner fills: [YOUR NAME] [PHONE] [YOUR CITY] [BUSINESS NAME] [2 DAYS]
  [X] spots left.
- (Parked, see above:) fill the placeholders, print, visit the first restaurant with a free sample menu
  (use "Read it from a photo" on their current menu, check prices, print). Their reaction picks what to build next.
- **Gaps the done-for-you model exposes (build when needed):**
  1. One account = one business. Each client needs its own sign-in for now (Gmail plus-addresses work:
     you+client@gmail.com). Several businesses per account becomes worth building after a few clients.
  2. Contact-form messages: now also emailed to an address the owner picks (live and tested 2026-11-19).
     For a client: type their email, they press Confirm once in the email we send them.
  3. Own domains (Cloudflare for SaaS custom hostnames) not built; the sheet says "coming soon".
  4. Edits are capped per day (30) but not per month: a monthly allowance matters once anyone pays.
- **Before taking money:** Missouri LLC, business bank account, a one-page written agreement per customer
  (Stripe later). Terms of service + DMCA agent before publishing opens to the public.

## Plans and accounts (built 2026-11-20): `sogilex-build/supabase/021_plans.sql`

- **2026-11-22: publishing is open to everyone on the Beta plan** (owner's decision; 024_beta_publishing.sql; the
  free trial still can't publish). Plans page and Terms updated ("Publishing is part of the beta", Terms dated
  Nov 22). Advised first: fix contact-form spam (security review item 1; done 2026-11-23) and register the copyright agent
  (~$6; still open).

- **Every account has a plan, and the database enforces it.** `plans` (catalogue: prices in cents, limits with a
  window: day / month / ever), `subscriptions` (one row per account not on the default; users can read their own
  row but never write it), `app_settings.default_plan` (now **'beta'** = exactly the old daily limits; **switch to
  'trial' at launch**). All AI limits (claim_build/edit/import/caption_slot), the "N left" counters, flyer/post/
  invoice caps (`plan_item_cap` triggers) and publishing (`can_publish()`) read the plan. `build_limits` still
  overrides builds/publishing per person. Plans: beta, trial, diy ($19/$190), dfy_menu, dfy_site, dfy_all, team
  (hidden). The owner's account is on **team** (20 builds, 100 changes, 200 captions a day, publishing). Blake: owner will
  give him a Sogilex email address later; put that account on 'team' then (Table Editor → subscriptions).
- **Changing someone's plan by hand** (done-for-you clients, until Stripe): Supabase → Table Editor →
  subscriptions → insert/edit the row (user_id, plan_id, billing, status 'active', period dates).
- **Account page "Your plan":** plan, price, renewal, usage meters for the current window (trial also shows flyers,
  posts, invoices), publishing yes/no, **Change plan** → choose a plan (monthly/yearly) → **checkout**.
- **Checkout** (build.sogilex.com/checkout/?plan=&billing=): order, billing toggle, summary (setup fee + first period
  = due today, then renewal date), Terms checkbox, and a marked **Stripe slot** (`#stripe-payment`). Sogilex never
  takes card numbers: Stripe Checkout (hosted page) or Stripe's Payment Element goes there. `PAYMENTS_ON = false` in
  `assets/checkout.js`: for now "Continue to secure payment" only records the request (`request_plan_change`; the
  owner sees requested_plan_id in subscriptions) and says nothing was charged. `?status=success` shows the
  after-payment screen. The file header lists exactly what to add for Stripe (create-checkout + stripe-webhook).
- Tools: counters say "left today / this month / on your free trial"; on plans without publishing (not Beta) Build and
  Menus say publishing comes with Do it yourself (link to the account page).
- Tested: SQL on a local copy (every plan, refusals, no self-upgrade, launch switch), live checks in a rolled-back
  transaction (owner = team, a tester = beta, unchanged), browser tests (14 checks plan/checkout; account, delete
  and menu tests rerun).
- Stripe sign-up started by the owner 2026-11-20 (business description given; choose Individual / sole proprietor
  until the LLC exists). Don't take real payments before the LLC + terms update.

## Launch plan for self-serve (owner decided 2026-11-20; build when going to market, not before)

Owner: a big free plan won't work ("people use it for what they need and never come back"). Decided:
- **Free trial: try each tool once:** 1 website build **with up to 5 changes**, 1 menu, 1 flyer, 1 post, 1 quote or
  invoice. Download/print allowed; no publishing, no online menu. (All decided by the owner.)
- **Do it yourself: $19/month or $190/year** (decided). All tools with **monthly** limits (decided: 30 website
  changes and 50 captions a month, plus a few new websites a month: exact number still to set, suggest 3),
  publishing at name.sogilex.net, online menu with QR, own web address later. The monthly value is hosting: when a
  subscription ends, the site and online menu go offline (files stay downloadable).
- Done-for-you plans stay as they are ($149+$25, $349+$45, All-in-one $499+$149).
- **Needs before taking money:** LLC (two partners), a lawyer's look at terms/privacy (add billing/refund terms),
  copyright agent registration (~$6), Stripe (Checkout + webhook -> subscription table -> limits and can_publish;
  monthly instead of daily quotas; switch sites/menus off when a subscription ends). About two sessions.
- Then open publishing to everyone on the paid plan, and update the Plans page, homepage and offer sheet.

## What Sogilex is

Design tools for local businesses that **don't look AI-made**. Four design rules on every tool: one message,
two typefaces at most, no AI look (rule 03, reworded 2026-11-19 at the owner's request: no glossy stock art,
grime filters or uncanny faces; Sogilex itself is AI-made, so "nothing generated" overclaimed), only the owner's
facts (missing ones become [PLACEHOLDERS], never invented). Honesty line kept: demo sites are labelled demos. Order of tools: websites, menus, flyers, posts, invoices (all live betas), reports later. Resume maker parked (wrong customer). Excel later.

## Live

| What | Address | Repo |
|---|---|---|
| Company site | https://sogilex.com (+ /menus, /flyers pages) | `sogilex-site` |
| Build: AI websites (beta) | https://build.sogilex.com | `sogilex-build` |
| Menus (free beta) | https://build.sogilex.com/menus/ | `sogilex-build` |
| Flyers, Posts, Invoices (free beta) | build.sogilex.com/flyers/, /posts/, /invoices/ | `sogilex-build` |
| Published customer sites | https://NAME.sogilex.net (closed beta: owner only) | `sogilex-build/worker` |
| (closed) Savepoint Atlas | https://atlas.sogilex.com shows a "closed" page | `savepoint-atlas` |

## Brand (sogilex.com and Build)

- Night plum + sunset gradient (#D91E8C to #F2496B to #FF9A4D). Tokens and fonts: `sogilex-site/design/README.md`.
- Fonts self-hosted (SIL OFL): Unbounded (headings), Inter (body), JetBrains Mono (labels), Montserrat 600 (wordmark).
- Logo: two offset rounded squares (`favicon.svg`, `<symbol id="mark">` in each page).
- Background scene (owner loves it): sunset over a particle sea, drifting sparks, cursor glow + trailing ring,
  click ripples, sun sets on scroll. `assets/scene.js` (copy in both sogilex-site and sogilex-build);
  the horizon sits below the element marked `data-horizon` so it never runs behind text.
- Design mockup canvas: https://claude.ai/artifact/P1FwkbQkqcBivZrtxJktzU
- Boxes/cards must be solid dark panels with borders (owner: they blended into the scene).

## Infrastructure

- **GitHub Pages** hosts all three static sites. Pushing to `main` deploys (about 45 s).
- **DNS:** sogilex.com stays at **Porkbun** (hello@sogilex.com forwarding depends on it). sogilex.net is on **Cloudflare**.
- **Supabase** (one project, **Pro plan, $25/month**): auth, all tables, Edge Functions `build-site` (v15),
  `edit-site` (v3), `read-menu` (v3: longer text limits, anything shortened is flagged), `edit-selftest` (retired stub, deletable). Deploying a function from a
  session: the Supabase connector's deploy tool takes the full file text; send exactly the tested file.
  The session's Supabase connector can run SQL, apply migrations and deploy functions.
- **Cloudflare** (free plan): Worker `sogilex-sites` on routes `*.sogilex.net/*` and `sogilex.net/*`, KV namespace
  `sogilex-sites`, DNS `AAAA sogilex.net` and `AAAA *.sogilex.net` to `100::` (proxied). API token
  "Sogilex publishing" (Workers Scripts/KV edit, Account Settings read; sogilex.net Zone read, DNS edit, Workers
  Routes edit, and zone settings edit works too; expires 2027-11) is a network secret on the "Sogilex" environment: call api.cloudflare.com with
  `Authorization: Bearer proxy-injected`. Deploying the Worker: see `sogilex-build/docs/PUBLISHING.md`.
- **Anthropic:** `ANTHROPIC_API_KEY` Supabase secret; Claude Opus 5.5; spend limit in the Anthropic Console.
- **Resend** sends sign-in emails from `signin@mail.sogilex.com`.

## Sign-in (shared by Build, Menus, Flyers, Posts, Invoices)

- `sogilex-build/assets/sogilex-auth.js` (Atlas's copy is gone with Atlas).
- One session for all of *.sogilex.com (cookie on `.sogilex.com`, chunked). Customer sites are on sogilex.net,
  so they never see it.
- Password, or an emailed code (the email's link still works). Forgot password = sign in with a code, then set a
  new one. "Password" button in the Build/Menus/Flyers header.
- Supabase email templates (Magic link + Confirm signup) use `sogilex-build/supabase/email-sign-in.html`;
  minimum password length 8; email code length 8. Owner tested all of it: works.

## Build (websites): `sogilex-build`

- `build-site` Edge Function, **version 17** (v15 added "Use my photos", v17 business hours): Opus 5.5, effort **medium** (low produced junk, never use it),
  `max_tokens` 24000, stops itself at **380 s** (Supabase Pro limit 400 s; builds take ~140 s), styles incl.
  Futuristic (with anti-cliché direction), rejects output that isn't a real page (doesn't count), saves each
  finished page to `build_outputs`, sends `{t:"meta", build_id}` first. Logo: asks Claude for
  `<img src="sogilex:logo">` and builds the palette from the logo's colours.
- Limits: 3 builds/person/24 h (failed ones don't count, max 5 failures), 50 overall/24 h. Per-person overrides
  in `build_limits` (owner: 20/day, can_publish = true). Cost about $0.25-0.31 per build.
- **Your sites (2026-11-19):** "Your sites" picker above the preview; the latest finished build opens on return;
  any past version can be reopened, downloaded or published. RPCs `my_builds()` / `my_build(id)` (own rows only).
- SQL (all applied; files are safe to re-run): `supabase/003_build.sql`, `004_publishing.sql`,
  `005_menus.sql`, `006_brand_kits.sql`, `007_my_sites.sql`, `008_edits.sql`, `009_photos.sql`, `010_menu_import.sql`, `011_online_menus.sql`, `012_menu_logo.sql`, then 013-018 (flyers, message email, Atlas removal, posts, captions, invoices). Lesson: new tables in this project don't grant `service_role` by default.

## Publishing (closed beta): `sogilex-build/docs/PUBLISHING.md`

- Publish panel under Build's preview: choose `name`, publish to `name.sogilex.net`, unpublish, Messages inbox.
- Only HTML Build generated can be published (never uploads). The Worker strips scripts/frames/etc., points
  forms at `/__form`, adds a honeypot and a "Made with Sogilex · Report this site" footer, serves the logo as
  `/logo.png` and photos as `/photos/<id>.jpg` (copied to KV at publish), with a strict CSP (no scripts; images
  only from the site itself or data: URLs). Always https (308 redirect + HSTS).
- Contact-form messages are stored (`site_messages`) and shown in Build. Rate limits: 30/site/hour, 5/visitor/hour.
- Owner tested end to end: works.
- HTTPS (2026-11-19): owner's mom got "this form is not secure" on a published site opened over http. Fixed:
  Cloudflare "Always Use HTTPS" turned on for sogilex.net (API token can edit zone settings), and the Worker
  itself 308-redirects any http request to https and sends HSTS (1 year). Logos are now served as `/logo.png`.

## Menus (free beta): build.sogilex.com/menus/

- **Statement looks (2026-11-19)**, after the owner said the Poor Richard's sample "looks like a Word doc" (every
  section identical, no focal point): "Ready-made looks" row (Tavern, Sports bar, Bistro, Diner, Café, Clean
  modern) sets font + colours + layout + border at once; new Tavern palette (deep red on cream); new layout
  "Colour bands" (section headings on solid accent bands, diamond ornament under the name, text on the band picks
  white or ink for contrast); per-section "Feature this section" (tinted panel, bigger heading, never splits
  across columns or pages). Tested on the full Poor Richard's menu: fits front and back at 84-88%.
  Known: one shared type scale for both pages, so page 1 can end with spare space when page 2 is full.
- **Bold layout + photos + display fonts (2026-11-20)**, after the owner said the statement looks still read
  "like a Word doc" and sent reference menus (picked: bold modern; must-haves: colour bands/shapes, food photos,
  fun lettering). Layout "Bold": accent band with a curved bottom edge at the top (hero photo on the right if
  chosen, logo on a white tile), label-style section headings with a rule, prices as tinted tags, half-circles
  peeking in from the margins, a dark footer band with a curved top. Photos: "Food photos" group in Menus uses
  Build's private photo library (`assets/photos.js`, signed links); `menu.hero` and `section.photo` hold photo
  ids; removed photos drop off the menu. Fonts: Anton (Heavy), Alfa Slab One (Slab), Rye (Western), Lobster
  (Script), self-hosted OFL, headings only. Palettes Mustard (dark/yellow) and Ketchup. Looks: Bold grill, Night
  market, Saloon, Retro diner, Sweet shop. Poor Richard's fits front and back at 80-84% with photos.
  Online menu shows the photos too (2026-11-20, Worker deployed; see sogilex-build/docs/PUBLISHING.md), plus the
  new palettes/lettering (system-font stand-ins) and the longer text limits. Flyers have a photo too (one per flyer, from the same library; Colour block puts it edge to
  edge under the band; Save image embeds it).
- Photo reader no longer cuts text silently (it did: "Served with ... D"): higher limits, anything still too
  long goes in the "couldn't read clearly" note.

- Milestone 1 of `sogilex-build/docs/MENU-SPEC.md` done, no AI: form (sections, dishes, multiple prices with
  labels, dietary tags, footer), live preview that fits one page (type down to 80%, then two columns),
  autosave (`menus` table, one per person), print / save as PDF (Letter or A4). Prices print exactly as typed.
- **Looks:** 5 font pairings (Classic, Elegant, Modern, Bold, Warm) × 10 palettes (all WCAG AA checked) +
  "From my logo" × 3 layouts (centered, left, dotted leaders) × 3 borders. Owner: "it is great".
- **Structure (2026-11-19):** one page or front and back (flows onto page 2), add-ons per dish/section
  ("Add bacon +2", "Choice of ..."), section kinds (regular, specials box, set price for prix fixe/tasting),
  starters (Bar & grill, Fine dining, Café & bakery, Pizzeria, Taqueria) that set sections + look, never dishes.
- **Read from photos + QR (2026-11-19):** "Read it from a photo" (up to 4 photos or a PDF) fills the form via the
  `read-menu` Edge Function; every price highlighted until checked; print warns. Optional QR code on the last page.
  Live-tested: 24/24 prices exact on a tilted photo, 23 s, ~7 cents. Details in `sogilex-build/docs/MENU-SPEC.md`.
- **Online menu (2026-11-19, closed beta):** "Online menu" box in Menus → https://<name>.sogilex.net/menu, built by
  the Worker from the saved menu text; updates on every save unless photo-read prices are unchecked; "Use it for my
  QR code". SQL `011_online_menus.sql`. Owner tested: works, QR opens it.
- **Menu-only logo (2026-11-19):** one logo per account is shared by Build and Menus (right for a real business);
  Menus now says so and offers "Use a different logo for this menu" (`brand_kits.menu_logo/_name/_colors`,
  `012_menu_logo.sql`); the online menu serves it as `/menu-logo.png`. Underlying assumption still: one account =
  one business (one logo, menu, website, address). Owner's demos: use a separate sign-in per demo business.
  Multi-business accounts only if customers ask.
- **Custom domains (idea, owner asked 2026-11-19):** Cloudflare for SaaS custom hostnames (first 100 free); owner
  adds one DNS record at their registrar. Proposed as the first paid feature (own domain + no Sogilex footer),
  after the LLC + terms of service.
- Files: `menus/index.html`, `assets/menus.js`, `assets/menus.css`. Extra fonts: EB Garamond, Playfair Display,
  Bebas Neue, Fraunces.

## Next website features (owner asked 2026-11-22; recommended order)

1. **Done 2026-11-22: Business hours in Build.** Fold-out "Business hours (optional)" under Your photos: each day
   Not listed / Open (one or two time ranges, e.g. lunch + dinner; close before open = after midnight) / Closed,
   "Copy Monday to Tuesday–Friday", a "Holidays or notes" line (200 chars). Autosaves to `business_hours` (025: one row
   per person, `hours` jsonb checked by `valid_hours()`, own rows only) and refills next visit. Sent to build-site
   **v17** as `hours` (not part of the 1,500 characters); the function checks it, writes exact lines ("Monday to
   Friday: 9 AM – 5 PM", "noon"/"midnight", consecutive equal days grouped, unlisted days left out) and tells Claude
   to show them unchanged. Build is blocked with a message if a day is Open without both times. Not yet reused by
   Menus/Flyers (the table is there for it); edit-site doesn't read it (changing hours on a built site = chat edit).
2. **Done 2026-11-22: Link preview picture.** Publish box: "Link preview picture" tiles (Automatic / Your logo / each
   photo) and a mock shared-link card. Saved as `sites.preview` (025; `publish_site(build, slug, preview)`); on a live
   version, changing it turns the button into "Update link preview" (republishes the same version). Worker (deployed
   2026-11-22) adds og:/twitter: tags; details in `sogilex-build/docs/PUBLISHING.md`. **Existing sites get the tags
   only when republished.** Known risk (medium confidence): photos are up to 2000 px; WhatsApp has been known to skip
   preview images over ~300 KB, so a WhatsApp share may show no picture (Facebook/iMessage are fine with large ones).
   If the owner sees that, add a 1200 px "share copy" made in the browser at upload.
   Tested: SQL on local Postgres 16 (rules, re-run, RLS), Worker in miniflare (20 checks), browser test (20 checks incl.
   phone width). Not yet tested by a real person: **owner's test = republish, then paste the link into a text message.**
3. **Done 2026-11-22 (owner asked): Edit words + a reworked Adjust photos.** See "Edit by hand" below.
4. **Show up on Google:** title/description meta + LocalBusiness JSON-LD (name, address, phone, hours) injected by
   the Worker (allowlist application/ld+json, which doesn't run under the CSP), sitemap/robots.
5. **Visitor counts** for owners from the Worker (no personal tracking).
6. **Own web address** (Cloudflare for SaaS custom hostnames) when close to charging.

## Security review (2026-11-21, owner asked after seeing browser DevTools edit a page)

DevTools edits are local to one browser and vanish on refresh; all enforcement is server-side. Reviewed:
- **Tables:** RLS on every table, own-rows-only policies; plans/subscriptions read-only to users. Fixed: stray
  TRUNCATE/TRIGGER/REFERENCES grants on build_generations (023).
- **Functions:** every authenticated RPC checks auth.uid(); anon can only call public_menu (public data) and
  submit_site_message. Fixed: delete_my_account locked (it left photos + a published site behind) (023).
- **Storage:** site-photos private, own folder only, JPEG ≤3 MB, signed 1-hour links.
- **Edge functions:** edit-site / build-site verify the user; message-email's public actions only send pending
  messages once; visitor text is HTML-escaped in emails.
- **Published sites:** scripts stripped, strict CSP (no scripts, nothing external), on sogilex.net (no shared cookies).
- **Secrets:** none in either repo's history. Captcha + leaked-password protection on.
- **Open, not fixed yet:**
  1. **Fixed 2026-11-23 (027):** contact-form spam via direct submit_site_message calls. The Worker now sends the
     Cloudflare secret FORM_SECRET; the function checks its fingerprint (app_settings 'form_secret_sha256') and refuses
     direct calls (verified live as the anon role, rolled back). Worker deploys must keep the binding
     (`"type":"inherit"`, see PUBLISHING.md). Off switch: delete that app_settings row. **Owner's test: send a message
     through the contact form on evergreenlawn.sogilex.net and check it arrives in Build → Messages.**
  2. Storage: the 60-photo cap lives in site_photos, not storage, so direct uploads could exceed it (cost only).
     Low; fix with a storage insert policy that requires a matching site_photos row.
  3. Self-serve account deletion: build a complete version (storage + unpublish) before offering it.

## Publishing photos fix (2026-11-23, found from Cloudflare's "KV 50% of daily limit" emails)

- Cause: every publish re-copied every photo to KV. 13 republishes of sweetanniephotography (46 photos) on Nov 22 =
  525 of the free plan's 1,000 KV writes/day (account-wide: at 1,000, publishing breaks for everyone until 00:00 UTC).
- Also found: a 40-photo cap meant **6 of that site's 46 photos were blank on the live site** (1-pixel placeholder).
- Fix (Worker deployed 2026-11-23): copy only photos not already copied; max 45 new per publish, `more: true` until done
  (Build on the branch loops; the live Build needs one extra Publish if >45 new photos); unchanged logo/photo lists are
  not rewritten; menu photos the same. Tested in miniflare (46-photo site: 2 rounds, then republish = 0 photo downloads).
  **Done 2026-11-23: republished; all 46 photos on the live page, 0 blanks, link preview tags present.** Workers Paid ($5/mo) not needed now.

## Edit by hand (2026-11-22, owner: "fix the picture editing and cropping tool… it looks weird and doesn't really work
## right" and "people should be able to click any wording and edit it")

- **Why the photo tool "didn't work":** the mom's live site puts 44 of 46 photos in `.slide img {aspect-ratio:16/9;
  object-fit:cover}`. A portrait in a wide frame loses most of its height; dragging only picks which strip shows, and
  "Show the whole photo" left a thin picture with big bars. The frame, not the drag, was the problem.
- **Adjust photos now:** click a photo → **Frame shape**: As designed / Photo's own shape (whole photo, no bars) / Wide /
  Landscape / Square / Portrait / Tall / Whole photo inside the frame; drag + arrow keys as before; Reset; Save.
  Build measures what kind of photo it is by trying a test shape: **flow** (the photo's size sets its frame, e.g. the
  gallery: shape set on the photo, `width:min(100%, calc(80vh * ratio))`, centred, so tall photos never exceed 80% of the
  screen), **box** (fills a box the design sized, e.g. the about photo: shape set on that box), **fill** (a section
  background, position:absolute: only drag and "whole photo"). Animations/hover zooms are off while adjusting (the hero's
  zoom animation made dragging feel wrong). Outlines only on hover/selected.
- **Edit words:** button next to Adjust photos. Every piece of text becomes editable in the preview (still no scripts:
  sandbox allow-same-origin). Text with only inline formatting (b, em, a…) is edited whole; loose text next to anything
  else (form boxes, images) and inside buttons/labels is wrapped in a temporary `span[data-sxw]` (unwrapped on save) so
  boxes can't be deleted and buttons get a cursor. Enter finishes (no new paragraphs). Phone/email links follow their
  new text (tel:/mailto:). **Fill in placeholders (N)**: one box per [PLACEHOLDER], highlights where it is, fills every
  place incl. links. Typing a placeholder by hand in one place offers "Use … in the other N places".
- Both save via `save_manual_version` (no AI, no change used, Undo works; notes "Adjusted 2 photos" / "Edited words: …").
  Changes are applied to a fresh copy of the saved page by position, so preview photo links never get saved.
- Known: typing at the very end of a link inside a sentence can land just after the link (Chrome's own behaviour; a
  workaround was tried and dropped as fragile; the placeholder box avoids it). Words can't add/remove sections (that's
  the chat). Tested in Chromium only (35 checks incl. a fixture copying the mom's gallery CSS, phone width); **not yet
  on an iPhone**. Changes go live after "Publish this version".

## Adjust photos by hand (2026-11-21, owner's mom: a photo cut off a child's head)

- Build: **Adjust photos** button under the preview (enabled when the open version uses your photos). Click a photo
  in the preview, **drag** to choose what shows (sets `object-position`), arrow keys nudge (Shift = bigger steps),
  **Show the whole photo** (`object-fit: contain`), **Reset this photo**, **Save photo changes** / Cancel.
- Saved by `save_manual_version()` (022_manual_versions.sql): a new version of kind 'manual' (parent = the open
  version, so Undo works; shows in Your sites and the account page as "Changed: Adjusted a photo"). **No AI: doesn't
  count toward builds or changes.** Refuses pages that add `<script>`, someone else's site, >200 KB; 200 a day.
- Safety: while adjusting, the preview iframe is `sandbox="allow-same-origin"` (still **no scripts**), so Build can
  reach the photos; links/forms inside don't work in that mode; afterwards it goes back to `sandbox=""`.
- Only `<img src="sogilex:photo:<uuid>">` photos are adjustable (every generated site so far uses img tags; CSS
  background photos would need more work). Not yet: zoom/crop tighter, swap one photo for another (both possible
  next steps).
- Tested: 15 browser checks with a tall test photo (drag, keys, whole photo, link, save contents, Undo, Cancel).

## Build pro tips (2026-11-21, owner's idea)

- Under "Describe the site": a fold-out "Pro tip: let an AI write your description" with a starter prompt and Copy
  button (falls back to selecting the text). The prompt tells the AI: under 1,500 characters, include name, offer,
  audience, area, hours, contact, feel; only the given facts (no made-up prices, awards, reviews, years).
- Under "Change your site": one change at a time, say where; up to 1,000 characters.
- Stripe: the owner pasted the sandbox secret key in chat once; told to roll it. When building Stripe, ask for keys
  with the secure credential form (never in chat); the secret also goes in Supabase Edge Function secrets.

## Build quick changes (2026-11-19)

- 8 one-click buttons above the "Change your site" chat (`renderQuick` in `assets/build.js`): Serif fonts,
  Sans-serif fonts, Darker look, Lighter look, Bigger headline, More breathing room, Simpler, Use my logo colours
  (only with a logo; sends the hex colours). Each sends a fixed request through `edit-site` (one edit, one version,
  undo works), always ending "Keep every word, every section, the layout and the images exactly as they are."
- Build is labelled **Beta** on sogilex.com (card tag and hero button) as well as on Build itself.

## Message emails (2026-11-19): contact-form messages also go to the owner's inbox

- Build > Publish panel: "Email me new messages" box (prefilled with the sign-in email). Own sign-in email works
  at once; any other address gets a confirmation email and must press Confirm on build.sogilex.com/email/
  (a button, so mail-app link scanners can't confirm). Max 3 confirmation emails per hour.
- Every message email: Reply-To = the visitor's email (found in the form fields), subject "New message from
  <name> (<slug>.sogilex.net)", a one-click Stop link (same page) and a List-Unsubscribe header.
- How: table `message_emails` (014_message_email.sql) + `site_messages.emailed_at`; an insert trigger calls the
  Edge Function **`message-email` (v1, verify_jwt off, checks callers itself)** through pg_net, only if the
  owner has a confirmed address. The function claims the message (emailed_at) so it never sends twice, and only
  sends messages under 15 minutes old. Messages always stay in Build either way.
- Secret `RESEND_API_KEY` is set (Resend key "Sogilex messages", sending access, mail.sogilex.com only).
  Sends from messages@mail.sogilex.com. Function `message-email` is at v3 (v3 logs why a confirmation failed).
- The service role needed explicit grants on `message_emails` and `site_messages` (new tables in this project
  don't grant it anything): remember this for any future Edge Function that writes a new table.
- **Owner tested it live end to end (2026-11-19):** confirmation email, Confirm page, a real contact-form message
  arrived, Reply goes to the visitor, Stop link opens the stop page.

## Posts (free beta): build.sogilex.com/posts/

- Runs on the Flyers engine (`assets/flyers.js` + `flyers.css`): `posts/index.html` has `<body data-tool="posts">`,
  which switches the table (`posts`, 016_posts.sql, max 100 per person), the sizes (Square 8in = 1080x1080 feed,
  Tall 7.5x13.333in = 1080x1920 story; no print), and the kinds: Deal or special, Event, Featured item, Announcement,
  Now hiring, Customer review. A kind can rename boxes (`labels`), hide boxes and leave them off the image (`hide`),
  rename the image's row labels (`rows`, e.g. "Hours"), and show a rule (`note`).
- Customer review: the review is the headline, shown as an italic quote with "— name" under it. Rule shown in the
  form: only real reviews, copied exactly; ask before using a full name. No stars (no made-up ratings).
- "Use a dish from my menu" (Posts and Flyers): copies a dish's name, description, price (exactly as on the menu,
  with its labels) and its section's photo. Prices read from a photo and not yet checked are left out.
- Flyers gained the display fonts (Heavy, Slab, Western, Script) and Tavern/Mustard/Ketchup colours; Save image
  embeds the new fonts.
- Tested in a browser with a stand-in account: all six kinds, both sizes, dish picker, review boxes hidden, story
  saved at 1080x1920, saves go to `posts`; Flyers re-tested (no change in behaviour).
- **AI captions (2026-11-20, owner asked: "like the chat box editor with websites"):** "Caption" group in Posts:
  tone (Friendly, Fun, Professional, Short), "Write a caption" / "Write a new one", an editable box (saved with the
  post as `caption`, `tone`), "Change it" requests ("make it shorter") applied to the current caption, "Copy
  caption". Edge Function **`write-caption` (v1, verify_jwt on)**: Claude Opus 5.5, effort low, JSON output
  `{caption}`, server-side refusal fallback. The prompt allows only the post's facts (or facts the owner types in a
  change request): no invented prices, dates, claims, awards, review words or star ratings; a list of banned AI
  clichés; at most 2 emoji; 2-4 hashtags, a place only if it's in the facts. Limits in `build_generations`
  (kind `caption`, 017_captions.sql): 40 a person a day, failures don't count (max 10), 1000 a day for everyone;
  `caption_quota()` for the "left today" count. Tested in a browser with a stand-in for the AI; **not yet tested
  against the real model** (the sandbox can't reach Supabase functions): the owner's first real caption is the test.
- **Share button (2026-11-20):** in Posts, next to Save image, shown only where the browser can share image files
  (phones; some desktops). Copies the caption, then opens the phone's share menu with the 1080 px PNG (and the caption
  as text; Instagram/Facebook ignore it, hence the copy). The image is made ahead of time ~1 s after each change,
  because a share menu only opens right after a tap. Uses the same drawing code as Save image (`makeImage()` in
  flyers.js). Tested in Chromium with a stand-in share menu, and **the owner confirmed it works on an iPhone**
  (2026-11-20), so the image drawing works in iPhone Safari (the old "Safari may refuse Save image" worry is likely
  outdated).
- Real "connect your Instagram/Facebook" advice given: needs Meta app review + Business Verification (needs the LLC),
  privacy policy and terms; Meta Business Suite already schedules for free. Build only after LLC + terms + real demand.
- Later: posting straight to Instagram/Facebook (Meta app review), several posts at once ("this week's posts"),
  and Quotes & invoices as the 5th tool.

## Homepage "New in Sogilex" (2026-11-23, owner: focus on sogilex.com)

- Section right after the service cards (`index.html`, `#new`): 5 dated cards, newest first, each linking to its tool
  (quotes with add-ons; Edit words; photo frame shapes; business hours; link preview picture). Layout: two wide over
  three on desktop, one per row on phones. **Keep it current: when something ships, add a card at the top and drop the
  oldest; change the heading if the newest card is over a week old** ("Made better this week" goes stale).
- Also fixed stale copy: "How Build works" said publishing was "opening soon" (open since Nov 22) and now mentions
  hours, editing words and the link picture; Build and Quotes blurbs in `assets/services.js` updated (so /services/
  and the menu changed too). Only live features are described; no invented claims.

## Homepage showcase (2026-11-23, owner: "do 1" after advice that the homepage showed nothing Sogilex made)

- Hero is now two columns on wide screens: the headline on the left, a fanned stack of real tool output on the right
  (Evergreen website, Maple Street Diner menu, Kids Eat Free flyer, Blueberry Pancake Stack post), each a link to its
  section on /examples/, with a "Demo businesses · See them all" note (they're the labelled demos). Below the buttons on
  phones/tablets. Light copies made for it: `examples/home-site.jpg`, `home-menu.jpg`, `home-flyer.jpg`, `home-post.jpg`
  (~125 KB together; the originals stay for /examples/). Hover/focus lifts a piece. Checked at 1400, 1100, 768 and
  390 px wide: images load, no sideways scroll, nothing covers the headline or buttons. When a real customer agrees,
  swap one demo for their work.

## Homepage rhythm (2026-11-23, owner: "do 2")

- "How we design" is now one row of four rules with gradient top lines instead of four boxes (2 per row on tablets, 1
  on phones), and "How Build works" is three numbered steps on a connecting line (vertical on phones) with shorter
  wording, instead of three boxes. Homepage only (`.rule-row`, `.flow`, `.home-rules`); the tool pages keep their
  `.steps` boxes. Boxed panels on the homepage: 21 → 14; phone page about 550 px shorter.

## First real example: Sweet Annie Photography (2026-11-23, owner's mom agreed)

- /examples/ now starts with her site, tagged "Real business" (built 2026-11-18 by its owner, 64 chat changes Nov 21-23,
  47 of her photos, her logo), with desktop and phone screenshots (`examples/sweetannie.jpg`, `sweetannie-phone.jpg`) rendered
  from the published copy in Cloudflare KV. The intro says the first is real (with permission) and the rest are demos.
  The homepage showcase's website piece is now her site (`home-annie.jpg`, label "Website · real", note "One real
  business, three demos").
- **Done 2026-11-23: she filled the placeholders and added her logo; screenshots re-taken.** (Was: her live site showed placeholders ("[Photo of Annie]" in About; "[Session name]" and "[PRICE]" on the three
  session cards). Advised: fill them with Edit words → Fill in placeholders before Sogilex links to it. Also advised:
  her clients' photos appear on Sogilex's pages, so she should be comfortable with that (portfolio use).
- If she changes her site a lot, re-render the screenshots from KV the same way (see this session's notes).

## About page (2026-11-24, built, NOT live: waiting for the team's answers)

- `/about/`: hero ("The people behind Sogilex."), "Our story" (Keagan writes 2-3 sentences; a factual paragraph on the
  approach is already there), "The team" (Keagan Edler, Founder & CEO; Blake Pille, Co-founder & President) with a
  photo circle (initials until photos arrive), area, one-line role, and four facts (for fun, favorite local spot + order,
  surprising fact, three words), the four design rules, and "Say hello" (email + examples). Styles in site.css (`.team`,
  `.person*`, `.story`); `.todo` marks blanks in amber italics: **13 blanks; none may remain before pushing to main.**
- Menu: "About" replaced "How we design" (a homepage anchor) on all 10 pages, keeping the menu at five items; the rules
  stay on the homepage and the About page. This menu change is on the same branch commit, so it goes live with /about/.
- Answers come from the fillable "Meet the team" profile PDF (`/home/user/Sogilex-Team-Profile.pdf`, generator script in
  the session scratchpad: reportlab AcroForm, 15 fields, all optional, approval boxes; photos by email to
  hello@sogilex.com). Owner's title to confirm; owner can answer in chat instead of the PDF.
- Advice given: no further tabs now (menu stays at five); a FAQ later, only from real customer questions.

## Plans page: sogilex.com/plans/ (2026-11-20, owner asked for "a plans tab")

- "Plans" in the menu of every sogilex.com page (after Services); the homepage's done-for-you section links to it.
- Shows only what exists (owner chose this): **Free (beta)** with the real daily limits (3 websites, 30 website
  changes, 10 menu photo reads, 40 captions; failed tries don't count; publishing and online menus invite-only),
  **done-for-you** Menu $149 + $25/mo and Menu + website $349 + $45/mo (with the offer sheet's details), and
  **All-in-one $499 + $149/mo** (added 2026-11-20, owner chose contents and price: everything in Menu + website plus
  4 social posts a month with captions and 1 flyer a month, sent to the client ready to share or print; we don't post
  for them), **extras**: another menu $75, same-day changes $25, printing at cost, own web address coming soon; yearly = 2 months
  free; no contracts. No online payment yet: buttons go to Build (free) or the free-sample form.
- **If a price or limit changes, update this page AND the homepage cards AND the offer sheet.** Future paid
  self-serve plans: only with names and prices from the owner.

## Your account: build.sogilex.com/account/ (2026-11-20)

- **Menu bar (2026-11-20, owner asked to condense it):** every tool page has two drop-downs, **Tools ▾** (Websites,
  Menus, Flyers, Posts, Invoices; current one marked "here") and **Account ▾** (Your account, Password, Sign out;
  the last two only when signed in). Build also keeps "How it works" and "Privacy & limits". Plain `<details>` plus
  `assets/nav.js` (one open at a time, closes on outside click / Escape / choosing). Styles at the end of build.css.
  A new tool needs one line in each page's Tools list (6 pages).
- One list of everything saved to the account: websites (every version, which is
  published, the published address and message count), the menu (and online menu link), flyers, posts, quotes and
  invoices (status, unpaid total), logo and photo count, and settings (email, member since, where contact-form
  messages go, change password, sign out, "Email us to delete it"). Six per section, then "Show all".
- Each Open button deep-links: Build `/?open=<build_id>`, `/flyers/?open=<id>`, `/posts/?open=<id>`,
  `/invoices/?open=<id>`, Menus `/menus/` (one per person). Read-only: no new tables.
- Files: `account/index.html`, `assets/account.js`, `assets/account.css`. Tested with stand-in data (14 checks,
  desktop and phone), including every Open button landing on the right item.
- **Account deletion is by email for now.** A `delete_my_account()` RPC exists (signed-in users can call it) but it
  only deletes the auth user (rows cascade); it would leave photos in storage and a published site in Cloudflare KV.
  Before offering self-serve deletion: make it also remove storage objects and unpublish (Worker/KV), or revoke it.
- **Delete buttons (2026-11-20)**, each asks first: flyers, posts, draft quotes/invoices (sent ones are kept by
  design: cancel instead), the menu (turns the online menu off first, so its QR code stops), and website versions
  via `delete_my_build()` (020_delete_build.sql: removes the saved page only, keeps the build_generations usage row so
  daily limits can't be dodged, refuses the published version). Build hides Undo when the earlier version is gone.
  Tested: 9 checks incl. cancel, refusals shown, counts update. Not deletable here yet: photos and logo (done in
  Build / any tool's logo box), saved invoice customers (Invoices), the whole account (email request).
- Next for this page if wanted: "Download everything" (a zip backup of all of it).

## Quotes & invoices (free beta): build.sogilex.com/invoices/

- Files: `invoices/index.html`, `assets/invoices.js`, `assets/invoices.css` (editor reuses menus.css), SQL
  `supabase/018_invoices.sql` (applied live 2026-11-20). Page on sogilex.com: `/invoices/`; entry in `assets/services.js`.
  **No AI.** Money is whole cents, quantities are hundredths, tax rate is thousandths of a percent (8.475% = 8475);
  amounts round half away from zero. The database recomputes every total in a trigger (`inv_docs_check`), so the
  stored totals are the real ones; the page shows the same maths as you type.
- Tables: `inv_profile` (business details, one per person: name, address, phone, email, website, how to pay, usual
  terms, usual tax, colour), `inv_customers` (max 500), `inv_docs` (quotes and invoices, max 2000; `data` holds
  date, due, to, lines [{d, q, p, t}], tax, notes; `from` is frozen in when sent), `inv_counters` (no client access).
- Rules: a draft has no number; `inv_send()` gives the next one per kind (INV-0001, Q-0001) in the same transaction,
  so no gaps, and saves/updates the customer in the list. Sent documents can't be edited or deleted (trigger +
  column grants: the page can only write `data`/`customer_id`); invoices go sent → paid (undo allowed) or sent →
  void ("Cancelled", keeps its number); quotes go sent → accepted/declined (undo allowed). `inv_quote_to_invoice()`
  makes a draft invoice linked to the quote (`source_id`) and marks the quote accepted. Only drafts can be deleted.
  "Overdue" isn't stored: sent invoice past its due date (worked out in the browser, local date).
- Page: list with All/Invoices/Quotes/Unpaid and "Unpaid: $X · Overdue: $Y"; editor (customer picker, dates with
  On receipt/7/14/30 days, lines with qty/price/taxed, tax %, notes); "Make a copy"; "Bill this again next month"
  (dates move one month; the 31st becomes the last day of a short month); print or save PDF (letter, 0.5 in margins,
  long invoices flow onto more pages with the column headings repeated; the PDF's suggested name is "INV-0003 Customer").
  Drafts print with a "Draft" stamp. Logo comes from the shared brand kit.
- Tested 2026-11-20: SQL on a local Postgres 16 (totals, rounding, numbering, locking, other users see nothing) and
  live in a rolled-back transaction; browser test (23 checks) with the page talking to that local Postgres through a
  small PostgREST stand-in (harness idea worth reusing: real SQL rules instead of mocks). Not yet used by a real person.
- **Quote extras (2026-11-23, owner asked for 1 + 2 + "fix the new button"; `026_quote_extras.sql`, applied live):**
  the owner's first test meant to be a quote but was saved as an invoice, so "+ New" is now two equal cards
  ("+ New quote: a price before the job…" / "+ New invoice: a bill for work you've done…"), the open document shows a
  QUOTE/INVOICE badge, and drafts have **Switch to a quote / an invoice** (makes a new draft of the other kind with the
  same customer and lines, removes the old draft). Quotes: "Valid 14/30/60 days" buttons, **opening message**
  (`data.intro`), **terms saved once** (`inv_profile.data.quoteTerms`, frozen onto a quote when sent) with a per-quote
  "Print my terms" tick (`data.showTerms`), an **Accepted by / Signature / Date** block (`data.sign`), and **optional
  add-ons** (line `o: true`): listed apart under "Optional add-ons · not included in the total" with tick boxes and
  "Total with all add-ons", left out of the stored totals by the database; invoices refuse them; a quote needs one
  non-optional line to be sent. **Turn into an invoice** asks which add-ons they chose (`inv_quote_to_invoice` 4th
  argument `p_addons`, positions from 0). Also fixed: the editor's totals line showed the word "null" when there was no
  tax. Tested: SQL on local Postgres (totals, tax, refusals, conversion, old 3-argument call), browser 17 checks.
- **Price box fix (2026-11-23, owner: "changed the coil pricing to $899 and it did not change"):** clicking into a
  number put the cursor mid-number ("699.0$8990"), which can't be read, so nothing saved and the box silently snapped
  back on blur. Now clicking selects the number (typing replaces it); an unreadable number stays red with a message;
  Print and Mark as sent stop until it's fixed. Live on main.
- Later (only when asked): email the invoice from Sogilex (Resend), Stripe "Pay now" link, reminders, a customers
  page, CSV export for the accountant, several businesses per account.

## Flyers (free beta): build.sogilex.com/flyers/

- `flyers/index.html`, `assets/flyers.js`, `assets/flyers.css` (reuses menus.css for the editor). No AI: every
  word is what was typed; blanks are left off. Several flyers per person (max 40, trigger), table `flyers`
  (`supabase/013_flyers.sql`), autosave, New / Duplicate / Delete.
- Fields: headline, small line above, line under, big price/deal, when, where, up to 5 details, call to action,
  fine print, business name/phone/website/address, shared logo (brand kit), QR code. First flyer pre-fills
  business details from the saved menu.
- Kinds (starters set a look + example text in empty boxes, never words): Event, Special or deal, Live music,
  Grand opening, Class or sign-up, Notice or hours. Looks: 3 layouts (Poster, Colour block, Left-aligned) x
  the 5 Menus font pairings x the 10 Menus palettes (+ logo colour). Text on the accent picks the more
  readable of white/ink.
- Fit: headline size from its length, then everything shrinks in steps (to 58%) until it fits the page and no
  word sticks out; a single overlong word may break as a last resort.
- Sizes: US Letter, A4 (print dialog / Save as PDF), Square 8in (social). "Save image" draws the flyer through
  SVG foreignObject with fonts embedded: 1080x1080 for Square, 150 dpi for print sizes. Works in Chrome/Edge;
  Safari may refuse (shows a message pointing to PDF). Owner should test on their phone.

## Logos (brand kit), Build + Menus + Flyers

- "Add your logo here" box (`assets/brand.js`): drag or click; PNG/JPG/WebP/SVG redrawn in the browser as a
  small PNG (SVG scripts can't survive); PDFs get a plain "save it as a PNG" message; main colours extracted.
- Stored in `brand_kits` (one per person), at most 480×200 (~100 KB); older bigger logos shrink on load.
  Used on menus, in generated sites and in published sites. Menus can have its own logo (`menu_logo`).
- After the logo change, **Evergreen needs one republish** (Publish this version) for its page to drop from
  ~720 KB to ~30 KB; not confirmed done.

## sogilex.com: `sogilex-site`

- Pages: `/` (hero, tools, four rules, "How Build works" 3 steps + link to examples, "Done for you" prices + free sample form), `/examples/`
  (Evergreen Lawn & Landscape demo, live at https://evergreenlawn.sogilex.net/, labelled "Demo site"; screenshots
  in `examples/`, rendered from the published copy in Cloudflare KV), `/menus/` (Beta), `/flyers/` (Beta,
  links to build.sogilex.com/flyers/). Nav: Tools, Examples, How we design, Open Build.
- **/examples/ (2026-11-20): one demo per tool.** Evergreen website (as before), Maple Street Diner menu (Retro diner
  look), flyer ("Kids Eat Free", Poster layout) and square post ("Blueberry Pancake Stack", Poster layout), and
  Evergreen invoice INV-0042. All made-up businesses, 555 phone numbers, labelled "Demo"; no photos (no stock).
  Images are `examples/diner-*.jpg` and `evergreen-invoice.jpg`, made by rendering the real tools with fixture data
  in a headless browser (copy the page out of the preview box before the screenshot, or it gets clipped).
  Fixed 2026-11-20: "Colour block" without a photo used to leave an empty middle; now the colour band fills the free
  space with the message at its bottom edge and the facts right under it (flyers.css, `.layout-block:not(.has-photo)`).
- Still to add: 2-3 more demo websites in other trades (owner's mom's photography site, if she agrees).
- Waitlist: `waitlist` table (insert-only; read it in Supabase Table Editor), `assets/waitlist.js`, `supabase/waitlist.sql`.

## Waiting on the owner

- (Parked by the owner: printing the offer sheet and the first restaurant visit.)
- Done 2026-11-20: leaked-password protection is **on** (Supabase → Authentication → Attack Protection), and
  CAPTCHA is **on** with Turnstile (see below). Lesson: CAPTCHA in Supabase blocks every sign-in unless the sign-in box
  sends a token, so never remove the Turnstile check from sogilex-auth.js while it's on.
- **Turnstile bot check (2026-11-20):** Cloudflare Turnstile widget "Sogilex sign-in" (hostname build.sogilex.com,
  Managed, no pre-clearance; made by the owner in the Cloudflare dashboard: the API token can read Turnstile but not
  create). Site key `0x4AAAAAAGKuTNjS5HAc2lze` (public) is in `assets/sogilex-auth.js`; every sign-in form (password,
  email code, code entry) shows the check and sends `captchaToken`; the check resets after a failed try. The secret
  key lives only in Supabase (owner pastes it). Order that keeps sign-in working: site key live first, THEN CAPTCHA on
  in Supabase (Attack Protection, provider Turnstile). Clearing `TURNSTILE_SITE_KEY` hides the check again, but
  only after turning CAPTCHA off in Supabase.
  **Live and on (2026-11-20):** CAPTCHA switched on in Supabase with Turnstile; the owner signed in successfully after.
- **Enforce HTTPS** in GitHub Pages settings for all three repos (Settings → Pages); not confirmed done.

- **Form the Missouri LLC** (planned; about $50 online). Then tell the next session the business name.
- **Privacy policy and terms are live (2026-11-20)** at sogilex.com/privacy/ and /terms/, linked from every site and
  tool footer and the sign-in box ("By signing in you agree to..."). They name **Keagan Edler (founder) and Blake
  Pille**, based in St. Louis, and say Sogilex "is not yet a registered company" (owner: nothing that needs an LLC).
  Key promises made in them: delete an account within 30 days of an email request; email before important changes;
  tell users if their data is exposed; no ads/tracking/selling; no training AI on user content; 18+; Missouri law,
  St. Louis County courts; liability capped at $50 for the free tools; copyright complaints by email (no DMCA agent
  claimed). **When the LLC exists:** swap the names for the company, consider registering a DMCA agent, and have a
  lawyer read both before taking payments. Advisor note given: two people running a business without an entity are
  usually a general partnership (each personally liable); a short written agreement between them is worth having.
- **DMCA designated agent** registration with the US Copyright Office (about $6), around the same time.
- (Atlas privacy page placeholders: moot, Atlas is closed.)

## Usage (checked 2026-11-19)

No real users yet: the 5 other accounts are the owner's friend and mom testing. Waitlist 0. Advice given: get
3 local restaurants to react to a printed Sogilex menu before building more tools; their answers pick the next build.

## Website editing plan (owner's priority, 2026-11-19)

Owner's mom (photographer) built a site and couldn't change it afterwards. Plan, one piece at a time, each tested live:
1. **Done:** reopen your sites (above).
2. **Done (2026-11-19): chat edits** ("Change your site" under the preview). `edit-site` Edge Function (v2,
   verify_jwt off, does its own auth): Opus 5.5, effort medium, structured JSON output {reply, edits[find/replace],
   rewrite}, server-side refusal fallbacks; one retry if a find doesn't match; refuses versions that add scripts.
   Each change = new version (build_generations kind='edit', parent_id, note) + page in build_outputs; Undo opens
   the parent. Questions/refusals make no version. Limits: 30 edits/person/day (failed don't count, max 10
   failures), 500/day overall; builds count separately. SQL `008_edits.sql`. Measured on a real 33 KB site:
   small edits 6-8 s, adding a section 25 s, ~17k input tokens, about $0.08-0.13 per edit.
   A full restyle ("rewrite") took 147 s and ~20k output tokens: about $0.47. Works only because edit-site pings
   every 5 s (Supabase cuts a response after 150 s with no bytes). If restyles get common, consider limiting them.
   `edit-selftest` is a retired stub (returns 410); it can be deleted in the Supabase dashboard (Edge Functions).
3. **Done (2026-11-19): your own photos.** "Your photos" box in Build (`assets/photos.js`): redrawn in the browser
   as JPEG (max 2000 px, strips GPS/EXIF) + 400 px preview, private bucket `site-photos/<uid>/<id>.jpg` (+ `-t.jpg`),
   list in `site_photos` (max 60/person, `009_photos.sql`). Pages use `sogilex:photo:<id>`; Build preview swaps in
   1-hour signed links, Download/Copy put the photos inside the file. build-site (v15, "Use my photos" tick box)
   and edit-site (v3) send Claude the list + previews of the newest 12; edit-site refuses unknown photo tags.
   Worker copies used photos to KV on publish, serves `/photos/<id>.jpg`, CSP `img-src data: 'self'`.
   Each photo shows "+ Add to site" (or "On this site") for the open site, plus "Add the N photos that aren't on
   this site"; after an upload with a site open, the chat offers "Add them to my site". Both send a chat edit naming
   the exact photo tags (owner, 2026-11-19: "there needs to be a way to add new photos to a site already built").
   Owner tested: build with 3 photos + 2 edits worked live (25 s, 11 s).
   **Before publishing opens to everyone: terms of service + DMCA agent are required (user-uploaded images).**

## Next steps (owner picks)

0. **Done-for-you support, as clients arrive:** several businesses in one account; client email notifications for
   contact-form messages (Resend key); own domains; a monthly edit allowance. Second example site for
   `/examples/` (owner's mom's photography site, if she agrees).
1. **Flyers next**: owner tests the beta on real flyers. Then maybe: a photo on the flyer, a 9:16 story size,
   two-up half-letter printing, Claude-designed looks (like Menus milestone 2).
2. **Menus milestone 2**: Claude designs a style per restaurant (code still places every price). See MENU-SPEC.md.
3. **Open publishing to everyone** once the terms of service exist (set `can_publish` for all, or remove the check).
4. Smaller: **enforce HTTPS in GitHub Pages settings for all three repos (owner must do it: the session can't reach
   that GitHub API)**; add `v=spf1 -all` and `_dmarc p=reject` TXT
   records for sogilex.net in Cloudflare (the Worker already redirects sogilex.net to sogilex.com); delete old
   `build_outputs` after 30 days (but never the published one or a person's latest: "Your sites" relies on them); a privacy policy page for Build/Menus (Build's "Privacy & limits" section is current).

## How things were tested (reuse)

- Browser tests: Playwright with `--host-resolver-rules=MAP build.sogilex.com 127.0.0.1` and a local
  `python3 -m http.server`, Supabase calls mocked with `context.route`, a fake session in localStorage.
- Worker tests: `miniflare@3` locally with a mocked Supabase (`outboundService`).
- This cloud sandbox can't open sogilex.com/sogilex.net directly (proxy); the owner checks live pages.
