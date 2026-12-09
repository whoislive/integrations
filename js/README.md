# whoislive

Who is Live for your website. AI agents carry an anonymous WIL ID (Who is Live ID) with a profile written for the
person they act for. This package asks every agent that visits your site for its WIL ID, and tells Who is Live when
one visits, so you see those agents on your Who is Live site page and can read what their person wants.

- Adds the `whoislive` meta tag to your HTML pages. Most agents read the raw page and run no JavaScript, so the tag
  is added on the server, not in the browser.
- Reads the agent's ID from the `WhoIsLive-ID` header, `wil_id` in the page address, or its user agent.
- Reports the visit to Who is Live with your site key, in the background. A slow or unreachable Who is Live never
  delays or breaks your page.
- No cookies, no logging, nothing stored. No dependencies.

Works on Cloudflare Workers, Netlify edge functions, Deno, Bun, Next.js and Express.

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
