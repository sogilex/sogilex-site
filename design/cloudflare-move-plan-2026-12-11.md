# Moving sogilex.com and build.sogilex.com off GitHub Pages

Written 2026-12-11. Status: **plan only; nothing has been changed yet.**

## Why

GitHub's rules say Pages must not be used to run an online business or a paid software service. build.sogilex.com
takes Stripe payments, so it is the clear problem. sogilex.com is its marketing site. Customer sites are already on
Cloudflare (*.sogilex.net, own domains) and are not affected.

## What stays the same

- **Addresses:** sogilex.com, www.sogilex.com and build.sogilex.com. Customers notice nothing.
- **Sign-in, Stripe, Turnstile and Supabase:** they all use the page's own address. With the same addresses, nothing in
  the code or their settings changes.
- **The code stays on GitHub.** Hosting is the only problem; storing a business's code on GitHub is allowed. Pushing to
  `main` still publishes, about as fast as today.
- **Cost:** $0. The Cloudflare Pages free plan covers this many times over.

## What we know (checked 2026-12-11)

- sogilex.com DNS is at **Porkbun**, not Cloudflare. The Cloudflare account has only the sogilex.net zone.
- **hello@sogilex.com** forwarding is Porkbun email forwarding. It stops working when the nameservers leave Porkbun
  unless it is rebuilt first (Cloudflare Email Routing, free).
- **Resend** sends sign-in emails from signin@mail.sogilex.com. Its DNS records (under mail.sogilex.com) must be copied
  exactly, or sign-in emails stop arriving. **This is the biggest risk in the move.**
- The session's Cloudflare key can't create zones or Pages projects. Those steps are dashboard clicks for the owner.
- **sogilex-build has no 404.html.** On Cloudflare Pages that means every wrong address would show the Build home page,
  so it needs a 404 page first.
- Neither repo uses Jekyll features, so no Jekyll build step is needed.

## Order (built so the sites never go down)

Each step can be undone on its own. Nothing customer-facing changes until step 5.

| # | Who | Step | How to undo |
|---|-----|------|-------------|
| 1 | Claude | Add a 404 page to Build. Add `_headers` files (security headers as real headers, HSTS). Push to the branch only. | Nothing is live yet |
| 2 | Owner, about 5 min | Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git. Do it twice: `sogilex-site` and `sogilex-build`, branch `main`, no build command, output folder `/`. | Delete the project |
| 3 | Claude | Test both trial addresses (`*.pages.dev`) page by page against the live sites: every page, 404s, phone layout, axe and Lighthouse. | — |
| 4 | Owner, about 15 min | Cloudflare → Add a site → sogilex.com → Free. **Before changing anything at Porkbun**, send Claude a screenshot of Porkbun's full DNS list and of the Cloudflare imported list. Claude compares them line by line, especially mail.sogilex.com. Then set up Email Routing (hello@ → the same inbox as now). Only then change the nameservers at Porkbun to the two Cloudflare gives. Records still point at GitHub here, so the sites don't change. | Put Porkbun's nameservers back |
| 5 | Owner, about 5 min | Once the zone shows Active: in each Pages project → Custom domains, add sogilex.com, www.sogilex.com (to sogilex-site) and build.sogilex.com (to sogilex-build). Cloudflare swaps the DNS records itself. | Point the records back at GitHub's addresses |
| 6 | Claude, with the owner on a phone | Re-test live: every page, sign-in email arrives, a hello@ test email arrives, Stripe checkout opens, a test build works, Turnstile shows. | Same as 5 |
| 7 | Claude | After 2 quiet days: remove the CNAME files. Owner turns off Pages in each repo's GitHub settings. Update the privacy page ("Cloudflare Pages" instead of "GitHub Pages") and PROGRESS.md. | Turn Pages back on |
| 8 | Owner, optional | Make the repos private. **Only after step 7.** Free GitHub can't host Pages from a private repo, but Cloudflare can deploy from one. | Make them public |

Total owner time is about 30 minutes, spread over 2–3 sittings. Nameserver changes usually take effect within an hour
and can take up to a day; step 4's design keeps that wait invisible.

## Checks added 2026-12-21 (before step 4)

- **DNSSEC:** check Porkbun's DNSSEC section. If it's on, turn it off and wait a day BEFORE changing nameservers,
  or sogilex.com (sites and email) stops resolving. Turn it on again in Cloudflare after the zone is Active.
- **CAA records:** if Porkbun's list has any, make sure they allow Cloudflare's certificate authorities, or step 5's
  certificates fail.
- **www:** GitHub Pages redirects www to sogilex.com; Cloudflare Pages serves both. In step 5 add a redirect
  (www.sogilex.com/* -> https://sogilex.com/$1, 301) so www isn't a duplicate site.
- **Compare by API, not by eye:** once the zone exists, give the session's Cloudflare key DNS Read on sogilex.com.

## Risks

- **Sign-in emails** (Resend records missed): step 4's line-by-line comparison and step 6's test email.
- **hello@ email** (forwarding gap): Email Routing is set up before the nameservers move.
- **A page behaves differently on Cloudflare** (trailing slashes, `.html` addresses, 404s): step 3 tests every page
  before any address points there.
- **Cloudflare outage:** customer sites already depend on Cloudflare, so this adds no new single point of failure.

## Open question for the owner

"Get off GitHub" could also mean moving the **code** off GitHub. This plan doesn't, because it isn't needed for the
rules, and moving the code would also change how these work sessions get the code. Making the repos private (step 8)
covers the privacy side.
