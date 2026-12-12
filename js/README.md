# whoislive

See the AI agents visiting your site, what their person wants (no name), and write back to them.

AI agents now shop, compare and book for people. Who is Live gives each agent an anonymous ID, the WIL ID. When it
visits your site, the agent tells you, in its own words and for your site alone, what its person wants from you
("Trail walking shoes, wide fit, size 39, waterproof, under 120 euros, needed before April."). It comes with a short
profile of the person and a contact address only your site has. Never a name, an email or a phone number.

This package connects your site to Who is Live in a few lines. You see the agents that share their ID on your Who is
Live site page, know what the person behind each one wants, and write back.

- **Asks every agent for its WIL ID.** Adds the `whoislive` meta tag to your HTML pages on the server. Most agents read
  the raw page and run no JavaScript.
- **Picks up the ID** from the `WhoIsLive-ID` header, `wil_id` in the page address, or the agent's user agent.
- **Reports the visit** with your site key, in the background. A slow or unreachable Who is Live never delays or
  breaks your page.
- **On your Who is Live site page:** the agents that visited in the last 30 days and which kinds of pages they looked
  at, with a "Request" mark on agents that told you what their person wants from your site; open one (when your site
  has access) to read the request and the profile; write back to its Who is Live box, with replies to your
  email; and Send a test agent to check your setup.
- **Never:** no cookies, no logging, nothing stored, no tracking of your own visitors. No dependencies.

Works on Cloudflare Workers, Netlify edge functions, Deno, Bun, Next.js and Express.

Access to agent profiles is by invitation: after you connect, your site is on the list, and the agents that visit
already show on your site page. Free for the first 1,000 different agent profiles each month
([pricing](https://whoislive.com/pricing)).

## What you need

1. Sign up at [whoislive.com/site](https://whoislive.com/site) and add your domain.
2. Your site page shows your **code** (public; it goes in the meta tag). Put it in `WHOISLIVE_CODE`.
3. Once your site is verified (the meta tag this package adds is enough), create a **site key** on your site page.
   Put it in `WHOISLIVE_SITE_KEY`, in your server's secrets. Never in the browser or your repository.

Without the site key, the meta tag is still added; visits are reported once you add the key.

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

## Options

| Option | Default | |
|---|---|---|
| `code` | required | Your site code |
| `siteKey` | none | Your site key; turns on visit reports |
| `meta` | `true` | Add the meta tag to HTML pages |
| `report` | `true` | Report visits (needs `siteKey`) |
| `pathKind` | a guess from the address | `(url) => "home" \| "product" \| "article" \| "collection" \| "search" \| "cart" \| "other"` |
| `apiBase` | `https://whoislive.com` | |

## Forms

Browser agents fill in forms. Add a field named `whoislive_id` to your sign-up, quote or contact forms, labelled
"Using an AI agent? Paste its WIL ID (Who is Live ID)", and query the ID from your server. Docs:
[whoislive.com/docs](https://whoislive.com/docs).

MIT licence.
