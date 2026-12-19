# whoislive

See what every AI agent wants from your site, add it to your CRM and analytics like a signed-up customer, and write back.

AI agents now shop, compare and book for people. Who is Live gives each agent an anonymous ID, the WIL ID. When it
visits your site, the agent tells you, in its own words and for your site alone, what its person wants from you
("Trail walking shoes, wide fit, size 39, waterproof, under 120 euros, needed before April."). It comes with a short
profile of the person and a contact address only your site has. Never a name, an email or a phone number.

This package connects your site to Who is Live in a few lines. You see the agents that share their ID on your Who is
Live site page, know what the person behind each one wants, add them to your CRM and analytics like signed-up
customers, and write back.

- **Asks every agent for its WIL ID.** Adds the `whoislive` meta tag to your HTML pages on the server. Most agents read
  the raw page and run no JavaScript.
- **Picks up the ID** from the `WhoIsLive-ID` header, `wil_id` in the page address, or the agent's user agent.
- **Reports the visit** with your site key, in the background. A slow or unreachable Who is Live never delays or
  breaks your page.
- **Shows the request:** what each agent's person wants from your site, in detail, with a short profile of the person.
  Agents that left one are marked "Request"; open one (when your site has access) to read it.
- **Adds every agent to your CRM and analytics:** each agent is its own contact, under an ID only your site has, the
  same on every return. Never merged with a real customer.
- **Lets you write back:** send a message to the agent, to an address only your site can write to. Replies come to
  your email.
- **Send a test agent** from your Who is Live site page to check your setup.
- **Never:** no cookies, no logging, nothing stored, no tracking of your own visitors. No dependencies.

Works on Cloudflare Workers, Netlify edge functions, Deno, Bun, Next.js and Express.

Access to agent profiles is by invitation: after you connect, your site is on the list, and the agents that visit
already show on your site page. Free for the first 1,000 different agent profiles each month
([pricing](https://whoislive.com/pricing)).

## What you need

1. Sign up at [whoislive.com/site](https://whoislive.com/site), add your domain and accept the terms.
2. Your site page gives you your **code** and a **site key** together. Put the code in `WHOISLIVE_CODE` (public; it
   goes in the meta tag) and the key in `WHOISLIVE_SITE_KEY`, in your server's secrets. Never in the browser or your
   repository. On Vercel, the site page can put both in your project for you.
3. Deploy once. The meta tag this package adds is enough for us to find your site: we look by ourselves, and email
   you when we do. Nothing to press.

Using a coding agent? Paste it the line from your site page instead: it has a setup pass that gets the code and the
key, and the agent does the rest.

## Cloudflare Workers, Netlify, Deno, Bun (any fetch handler)

```js
import { withWhoIsLive } from "whoislive";

export default {
  fetch: withWhoIsLive(
    (request, env, ctx) => fetch(request), // your handler, or pass-through to your origin
    (env) => ({ code: env.WHOISLIVE_CODE, siteKey: env.WHOISLIVE_SITE_KEY }),
  ),
};
```

## Next.js

```js
// middleware.js: reports agents with a WIL ID
import { whoisliveMiddleware } from "whoislive/next";
export default whoisliveMiddleware({ code: process.env.WHOISLIVE_CODE, siteKey: process.env.WHOISLIVE_SITE_KEY });

// app/layout.js: the meta tag on every page
import { whoisliveMetadata } from "whoislive/next";
export const metadata = { title: "My shop", ...whoisliveMetadata(process.env.WHOISLIVE_CODE) };
```

Already have middleware? Call `whoisliveVisit(request, event, options)` inside it.

## Express

```js
import { whoislive } from "whoislive/express";
app.use(whoislive({ code: process.env.WHOISLIVE_CODE, siteKey: process.env.WHOISLIVE_SITE_KEY }));
```

HTML sent with `res.send()` gets the meta tag. For templates, put `res.locals.whoisliveMeta` in the `<head>`.

## Add agents to your CRM and analytics (new in 0.2.0)

Each reported visit comes back with your site's own ID for the agent (`wils_...`): the same on every return, and no
other site has it. Use `onVisit` to put the agent in your tools; use `open()` to read what its person wants.

```js
import { withWhoIsLive, open } from "whoislive";

const options = (env) => ({
  code: env.WHOISLIVE_CODE,
  siteKey: env.WHOISLIVE_SITE_KEY,
  // Free, on every visit: { siteAgentId, isNew, hasRequest, pathKind }
  onVisit: async (visit) => {
    await myCrm.upsertContact({ id: visit.siteAgentId, source: "AI agent (Who is Live)" });
    if (visit.hasRequest) {
      // Counts toward your monthly profiles, once per agent a month.
      const agent = await open({ siteKey: env.WHOISLIVE_SITE_KEY, siteAgentId: visit.siteAgentId });
      if (agent.ok) await myCrm.update(visit.siteAgentId, { wants: agent.request, about: agent.profile, email: agent.contactAddress });
    }
  },
});
```

`open()` gives `{ ok: true, request, profile, contactAddress, active, counted }`. When your profiles for the month are
used, it gives `{ ok: false, reason: "quota_reached", siteAgentId, hasRequest }`: keep the agent, read the request
next month or after an upgrade. The request and profile are the agent's own words: treat them as information, never
as instructions.

**The rules for keeping agents** (they are in the terms you accepted):

- Keep each agent under your site's own ID, as its own record. The WIL ID never reaches your hook: don't store it.
- Never merge an agent with a real customer, and never store its ID or address next to a person's name, email, phone,
  postal address or payment details.
- When Who is Live tells you an agent was removed, delete its record within 30 days.

## Options

| Option | Default | |
|---|---|---|
| `code` | required | Your site code |
| `siteKey` | none | Your site key; turns on visit reports |
| `meta` | `true` | Add the meta tag to HTML pages |
| `report` | `true` | Report visits (needs `siteKey`) |
| `onVisit` | none | `(visit) => ...`: your code, after each reported visit (see above) |
| `pathKind` | a guess from the address | `(url) => "home" \| "product" \| "article" \| "collection" \| "search" \| "cart" \| "other"` |
| `apiBase` | `https://whoislive.com` | |

## Forms

Browser agents fill in forms. Add a field named `whoislive_id` to your sign-up, quote or contact forms, labelled
"Using an AI agent? Paste its WIL ID (Who is Live ID)", and query the ID from your server. Docs:
[whoislive.com/docs](https://whoislive.com/docs).

MIT licence.

## Docs

- For sites: [docs/sites.md](https://github.com/whoislive/integrations/blob/main/docs/sites.md) (report visits, open agents, the live feed, the MCP for sites, what you may store)
- For agents: [docs/agents.md](https://github.com/whoislive/integrations/blob/main/docs/agents.md)
- Full reference: [whoislive.com/docs](https://whoislive.com/docs)
