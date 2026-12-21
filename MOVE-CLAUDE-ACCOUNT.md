# Moving Sogilex work to the new Claude account

Written 2026-12-21. Claude can't transfer or merge accounts, so the new account gets its own copy of the setup.
Nothing here touches the live sites, Supabase, Cloudflare, Stripe or Porkbun: none of them depend on the Claude
account. This repo is public, so keep keys and email addresses out of this file.

Do the steps in order and finish each one before starting the next. **Keep the old account until step 8 is done.**

## What carries over and what doesn't

| Item | Carries over? | Notes |
|---|---|---|
| Project notes (`PROGRESS.md`) | Yes | They're in the repo, so any session can read them. |
| GitHub repos (`sogilex/sogilex-site`, `sogilex/sogilex-build`) | Yes | They belong to the GitHub org, not to Claude. The new account only needs access to them (step 2). |
| "Sogilex" environment settings | No | Re-create from the list in step 3. |
| Cloudflare token, Stripe test key | No | Nobody can read them back. Make new ones (step 4). |
| Connectors (Google Calendar, Gmail...) | No | Connect them again (step 5). |
| Chat and session history | No | You can export it (Settings → Privacy) but not import it. |
| Published Claude artifacts | No | They stay with the old account. Republish any you still need. |
| AI key used by Build (Supabase secret `ANTHROPIC_API_KEY`) | Unaffected | It belongs to the Anthropic Console organization, not to the chat account (step 6). |

## Steps

**1. Plan.** Sign in to claude.ai with the new account and give it a paid plan that includes Claude Code in the cloud.

**2. GitHub.** In the new account, connect GitHub and install the Claude GitHub App on the `sogilex` organization,
with access to `sogilex-site` and `sogilex-build`. Sign in to GitHub as the account that is an owner of the `sogilex`
org; otherwise an owner has to approve the app.

**3. Environment.** Start a cloud session in the new account with both repos selected and tell it:
*"Read MOVE-CLAUDE-ACCOUNT.md in sogilex-site and propose the Sogilex environment from step 3."* Approve it. Settings:

- Name: `Sogilex` (personal)
- Repositories: `sogilex/sogilex-site`, `sogilex/sogilex-build` (leave out `savepoint-atlas`: it only serves the
  "closed" page)
- Network: limited, package managers allowed, MCP servers allowed
- Allowed hosts (13):
  `sogilex.com`, `www.sogilex.com`, `build.sogilex.com`, `sogilex.net`, `cigars101.sogilex.net`,
  `evergreenlawn.sogilex.net`, `sweetanniephotography.sogilex.net`, `sdltqbctuieyjlujsdhj.supabase.co`,
  `challenges.cloudflare.com`, `sogilex-site.pages.dev`, `sogilex-build.pages.dev`, `www.saylorssystems.com`,
  `saylorssystems.com`
- Environment variables: none. Setup script: none.

**4. Keys (network secrets on the new environment).** In that session, ask Claude to request each key. A secure form
opens; paste the key there, never in the chat.

- `api.cloudflare.com`: make a **new** Cloudflare API token with the same permissions as "Sogilex publishing"
  (Cloudflare dashboard → My Profile → API Tokens → find it → copy its permissions). Name it e.g.
  "Sogilex publishing (new account)".
- `api.stripe.com`: the Stripe **test** secret key (Stripe dashboard → Developers → API keys, test mode).

Then ask Claude for a harmless check that both keys work (read-only calls, no deploy).

**5. Connectors.** At claude.ai/customize/connectors in the new account, connect Google Calendar and any others you
use (Gmail, Supabase...). Start a new session afterwards: a session only picks up connectors when it starts.

**6. Anthropic Console (Build's AI key).** Check which login owns the Console organization that holds the key
"sogilex-ai-2026-12". If it's the old login, **invite the new login into that organization** (Console → Settings →
Members) and keep the key. Don't create a new organization: that would mean a new key and updating the Supabase
secret, and a mistake there stops Build's AI.

**7. Test run.** In the new account, start a normal session on the new environment: *"Read PROGRESS.md in
sogilex-site on main, then continue."* Check that it can push to its `claude/...` branch and reach Supabase.

**8. Clean up (only after step 7 works).**
- Cloudflare: delete the old "Sogilex publishing" token (it would expire 2027-11-19 anyway).
- Old Claude account: delete the "Sogilex" environment, remove the GitHub connection if you no longer want it there,
  and export any chat history you want to keep.
- Update "How to start the next session" in `PROGRESS.md` to say the work now lives in the new account.

## If something goes wrong

The old account still works until step 8, so keep using it while you fix whatever failed in the new one.
