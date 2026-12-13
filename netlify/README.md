# Who is Live Netlify extension

Adds one edge function to the Netlify sites that turn it on. On every page it passes the request to the site, adds
the `whoislive` meta tag to HTML pages (not when a page already has one), and reports agents with a WIL ID in the
background. Sites without `WHOISLIVE_CODE` are not touched.

The function (`src/edge-functions/whoislive.js`) loads the `whoislive` package (the `js` folder) from jsDelivr,
because Netlify extension edge functions may only use URL imports. Built with the Netlify SDK v5.

Site owners' setup steps: [`details.md`](details.md).

## Docs

- For sites: [docs/sites.md](https://github.com/whoislive/integrations/blob/main/docs/sites.md) (report visits, open agents, the live feed, the MCP for sites, what you may store)
- Full reference: [whoislive.com/docs](https://whoislive.com/docs)
