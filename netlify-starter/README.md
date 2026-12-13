# Who is Live starter for Netlify

A plain Netlify site with Who is Live already in it. Every AI agent with a WIL ID that visits gets an ID only your
site has, and tells you what its person wants, with an address to write back to. It shows up on your Who is Live site
page, and in your tools through the live feed, the MCP for sites or Klaviyo. No name, no personal details.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/whoislive/netlify-starter)

## Steps
1. Get your site code and site key at [whoislive.com/start](https://whoislive.com/start).
2. Press **Deploy to Netlify** and paste both when Netlify asks.
3. Replace `public/index.html` with your own site. Keep `netlify/edge-functions/whoislive.js`.

Already have a Netlify site? Add the Who is Live extension instead, no code needed:
[app.netlify.com/extensions/7m9kodrc-whoislive](https://app.netlify.com/extensions/7m9kodrc-whoislive).

## What the edge function does
On every page it passes the request to your site, adds the `whoislive` meta tag to HTML pages, and reports agents
with a WIL ID in the background. Until `WHOISLIVE_CODE` is set it changes nothing. Nothing is logged, nothing is
stored, no cookies.

## Docs
- For sites: [docs/sites.md](https://github.com/whoislive/integrations/blob/main/docs/sites.md)
- Full reference: [whoislive.com/docs](https://whoislive.com/docs)

MIT licence.
