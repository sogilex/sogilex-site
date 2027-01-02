# Moving Sogilex work to the new Claude account

Written 2026-12-21, updated 2027-01-02. Claude can't transfer or merge accounts, so the new account gets its own copy of the setup.
Nothing here touches the live sites, Supabase, Cloudflare, Stripe or Porkbun: none of them depend on the Claude
account. This repo is public, so keep keys and email addresses out of this file.

**Before you start:**
- The Cloudflare move of sogilex.com is paused at a safe point (nothing live changed; see `PROGRESS.md`). Don't run it at
  the same time as this: step 4 replaces the Cloudflare key. Finish one, then the other.
- Check that you can sign in to GitHub and Cloudflare. Each has its own entry in the authenticator app.
- Save your own copies of what stays behind (step 0).

Do the steps in order and finish each one before starting the next. **Keep the old account until step 8 is done.**

## What carries over and what doesn't

| Item | Carries over? | Notes |
|---|---|---|
| Project notes (`PROGRESS.md`) | Yes | They're in the repo, so any session can read them. |
| GitHub repos (`sogilex/sogilex-site`, `sogilex/sogilex-build`) | Yes | They belong to the GitHub org, not to Claude. The new account only needs access to them (step 2). |
| "Sogilex" environment settings | No | Re-create from the list in step 3. |
| Cloudflare token, Stripe test key | No | Nobody can read them back. Make new ones (step 4). |
| Work not live yet (videos, posts, page changes) | Yes | On `claude/...` branches in GitHub. The ones that matter are listed in step 7. |
| Connectors (Gmail, Google Calendar, Higgsfield...) | No | Connect them again (step 5). |
| Higgsfield credits, voices and videos | Expected, if you use the same Higgsfield login | They should belong to the Higgsfield account, not to Claude. Check in step 5. |
| Custom instructions (your preferences) | No | Copy the text from Settings in the old account and paste it into the new one. |
| Chat and session history | No | You can export it (Settings → Privacy) but not import it. |
| Published Claude artifacts | No | They stay with the old account, the business plan included. Save copies first (step 0). |
| AI key used by Build (Supabase secret `ANTHROPIC_API_KEY`) | Unaffected | It belongs to the Anthropic Console organization, not to the chat account (step 6). |

## Steps

**0. Save copies from the old account.** Open each of these and save or export it somewhere you control (not in this
public repo):
- the business plan, the most important one
- the older plan with its "What's next" tab, the restaurant menu one-pager and the design mockups, if you still want them
- your custom instructions (Settings)
- a chat export, if you want the history (Settings → Privacy)

The links are in `PROGRESS.md` (search for "claude.ai/artifact").

**1. Plan.** Sign in to claude.ai with the new account and give it a paid plan that includes Claude Code in the cloud.

**2. GitHub.** In the new account, connect GitHub and install the Claude GitHub App on the `sogilex` organization,
with access to `sogilex-site` and `sogilex-build`. Sign in to GitHub as the account that is an owner of the `sogilex`
org; otherwise an owner has to approve the app.

**3. Environment.** Start a cloud session in the new account with both repos selected and tell it:
*"Read MOVE-CLAUDE-ACCOUNT.md in sogilex-site, on branch claude/focused-dirac-44f14z, and propose the Sogilex
environment from step 3."* Approve it. Settings:

- Name: `Sogilex` (personal)
- Repositories: `sogilex/sogilex-site`, `sogilex/sogilex-build` (leave out `savepoint-atlas`: it only serves the
  "closed" page)
- Network: limited, package managers allowed, MCP servers allowed
- Allowed hosts (16):
  `sogilex.com`, `www.sogilex.com`, `build.sogilex.com`, `sogilex.net`, `cigars101.sogilex.net`,
  `evergreenlawn.sogilex.net`, `sweetanniephotography.sogilex.net`, `sdltqbctuieyjlujsdhj.supabase.co`,
  `challenges.cloudflare.com`, `sogilex-site.pages.dev`, `sogilex-build.pages.dev`, `www.saylorssystems.com`,
  `saylorssystems.com`, `dns.google` (checks DNS during the Cloudflare move), `d8j0ntlcm91z4.cloudfront.net` (media
  files, added during the video work), `www.instagram.com`
- Environment variables: none. Setup script: none.

**4. Keys (network secrets on the new environment).** In that session, ask Claude to request each key. A secure form
opens; paste the key there, never in the chat.

- `api.cloudflare.com`: make a **new** Cloudflare API token with the same permissions as "Sogilex publishing"
  (Cloudflare dashboard → My Profile → API Tokens → find it → copy its permissions). Name it e.g.
  "Sogilex publishing (new account)".
- `api.stripe.com`: the Stripe **test** secret key (Stripe dashboard → Developers → API keys, test mode).

Then ask Claude for a harmless check that both keys work (read-only calls, no deploy).

**5. Connectors.** At claude.ai/customize/connectors in the new account, connect these, then start a new
session so it picks them up:
- **Higgsfield** (voices and video): sign in with the same Higgsfield login as before, then ask Claude to check that the
  credits and the two voices in `design/SOCIAL-NOTES.md` are there.
- **Gmail, Google Calendar, Supabase:** the ones the work uses.
- **Ads: later.** Connect Meta and Google Ads only in the new account, and only after the "Before paying for ads" list
  below. Don't link an ad account to anything in the old one.

**6. Anthropic Console (Build's AI key).** Check which login owns the Console organization that holds the key
"sogilex-ai-2026-12". If it's the old login, **invite the new login into that organization** (Console → Settings →
Members) and keep the key. Don't create a new organization: that would mean a new key and updating the Supabase
secret, and a mistake there stops Build's AI.

**7. Test run.** In the new account, start a normal session on the new environment: *"Read PROGRESS.md in
sogilex-site on main, then continue."* Check that it can push to its `claude/...` branch and reach Supabase.

Then point it at the work that isn't on `main` yet:
- `claude/focused-dirac-44f14z` (sogilex-site): AI demo photos removed from the homepage and Examples page, this
  checklist, and `design/SOCIAL-NOTES.md`. Waiting for the owner's "push it live".
- `claude/practical-dijkstra-rovsfr` (sogilex-site): all videos, posts, stories, covers and print pieces, under `design/`.
  Never merge the whole branch into `main`: that would put them on the live site.
- `claude/practical-dijkstra-rovsfr` (sogilex-build): the missing-photo safeguard, tested, not deployed.
- `claude/quirky-cerf-d0ca2r` (sogilex-site): visitor counts, waiting for a Cloudflare Web Analytics token.

**8. Clean up (only after step 7 works).**
- Cloudflare: delete the old "Sogilex publishing" token (it would expire 2027-11-19 anyway).
- Old Claude account: remove the Cloudflare and Stripe keys from the environment the Sogilex work used. On 2027-01-02 it
  was named **"Trading System"**, not "Sogilex". Before deleting that environment, check nothing else uses it. Then remove the GitHub connection if you no longer want it there,
  and export any chat history you want to keep.
- Update "How to start the next session" in `PROGRESS.md` to say the work now lives in the new account.

## Before paying for ads (after the move)

1. DONE 2027-01-02: a test request through the free sample form arrived by email. Still to check: that a reply goes to
   the customer and comes from hello@sogilex.com.
2. Turn on visitor counts, and decide how a sample request gets traced back to an ad. The privacy page says "no
   tracking", so change it before adding a Meta or Google tag.
3. Have the LLC and a customer agreement in place before charging anyone.
4. Have at least one website designed by us to show.
5. Set a spending limit in Meta and a small daily budget in Google. Claude sets ads up paused; the owner approves
   anything that goes live or changes the budget.

Meta ads can run through the Higgsfield connector. Google's own connector is read-only, so start with Claude writing the
campaign and the owner pasting it in.

## If something goes wrong

The old account still works until step 8, so keep using it while you fix whatever failed in the new one.
