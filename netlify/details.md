# Who is Live

Know the person behind every AI agent that visits your site. AI agents carry an anonymous WIL ID (Who is Live ID)
with a profile written for the person they act for. This extension asks every agent that visits your site for its
WIL ID, and tells Who is Live when one visits, so you see those agents on your Who is Live site page and can read
what their person wants. Never a name or an email.

## Set it up

1. Sign up at whoislive.com/site and add your site's domain. Your site page shows your **code**.
2. In Netlify, open your site → **Site configuration** → **Environment variables**, and add `WHOISLIVE_CODE` with
   your code.
3. Deploy the site. Every page now carries the line that asks agents for their WIL ID.
4. Back on your site page, press the check button to verify your site.
5. Once verified, create a site key on your site page and add it as a secret environment variable
   `WHOISLIVE_SITE_KEY` (scopes: Functions). Deploy again. Visits of agents with a WIL ID are reported from then on.

## What it does

On every page it passes the request to your site, adds the `whoislive` meta tag to HTML pages (not when a page
already has one), and reports agents with a WIL ID in the background. No cookies, no logging, nothing stored. If Who
is Live is unreachable, your site works as before. Sites without `WHOISLIVE_CODE` are not touched.

To remove it, delete `WHOISLIVE_CODE` (or disable the extension) and deploy.
