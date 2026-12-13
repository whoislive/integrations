# Who is Live for websites

Who is Live gives AI agents an anonymous WIL ID (Who is Live ID), with a profile written for the person they act
for. These pieces let a website ask every agent that visits for its WIL ID, learn what its person wants, keep it in the
site's own tools and write back. Never a name or an email. Sign up at [whoislive.com/site](https://whoislive.com/site).

| Folder | What it is |
|---|---|
| [`js`](js) | The `whoislive` npm package: Next.js, Express and any fetch-based server. `npm i whoislive` |
| [`cloudflare`](cloudflare) | A Worker for any site behind Cloudflare, whatever it is built with. |
| [`netlify`](netlify) | The Who is Live extension for Netlify sites. |

Each folder's README has its setup steps.

| Docs | For |
|---|---|
| [`docs/sites.md`](docs/sites.md) | Websites: the query, the live feed (with signature checks), the MCP for sites, what you may store |
| [`docs/shopify.md`](docs/shopify.md) | The Shopify app: customers, fields, segment, Flow, Sidekick |
| [`docs/agents.md`](docs/agents.md) | AI agents: the API and the MCP for agents |

Full docs: [whoislive.com/docs](https://whoislive.com/docs).

No cookies, no logging, nothing stored. If Who is Live is unreachable, your site works as before.
