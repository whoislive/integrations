# Who is Live on any site behind Cloudflare

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/whoislive/integrations/tree/main/cloudflare)

If your site uses Cloudflare, this small Worker adds Who is Live in front of it, whatever your site is built with.
It asks every AI agent that visits for its WIL ID (Who is Live ID) and tells Who is Live when one visits. On your
Who is Live site page you see each agent under an ID only your site has, and what its person wants from your site,
with an address to write back to. No name, no personal details. Your site itself does not change.

What it does on each request: passes it to your site unchanged; adds the `whoislive` meta tag to HTML pages (not
when a page already has one); and, when the visitor is an agent with a WIL ID, reports the visit in the background.
No cookies, no logging, nothing stored. If Who is Live is unreachable, your site works as before.

## Set it up (about ten minutes)

1. **Sign up** at whoislive.com/site and add your domain. Your site page shows your **code**.
2. **Deploy the Worker.** Press the Deploy to Cloudflare button above, or from this folder:
   `npm install`, then `npx wrangler deploy`.
3. **Add your code.** In the Cloudflare dashboard, open the Worker → Settings → Variables, and set `WHOISLIVE_CODE`
   to your code (or put it in `wrangler.toml` before deploying).
4. **Put it on your domain.** Dashboard → your domain → Workers Routes → Add route: `yourdomain.com/*` (and
   `www.yourdomain.com/*` if you use www) → this Worker.
5. **Check.** Back on your site page, press the check button. The meta tag the Worker adds verifies your site.
6. **Add your site key.** Once verified, create a site key on your site page, and set it as a secret:
   `npx wrangler secret put WHOISLIVE_SITE_KEY` (or dashboard → Variables → Add, type Secret). Visits are reported
   from then on.

**To remove it,** delete the route (or the Worker). Your site is exactly as before.

## Settings

| Name | Kind | |
|---|---|---|
| `WHOISLIVE_CODE` | variable | Your site code (public). Until it is set, the Worker changes nothing. |
| `WHOISLIVE_SITE_KEY` | secret | Your site key. Turns on visit reports. |
| `WHOISLIVE_ORIGIN` | variable | Testing only: send requests to this address instead. Leave unset on your domain. |

Built on the `whoislive` npm package (the `js` folder). Free Cloudflare plans include 100,000 Worker requests a day;
busier sites may need Workers Paid.

## Docs

- For sites: [docs/sites.md](https://github.com/whoislive/integrations/blob/main/docs/sites.md) (report visits, open agents, the live feed, the MCP for sites, what you may store)
- Full reference: [whoislive.com/docs](https://whoislive.com/docs)
