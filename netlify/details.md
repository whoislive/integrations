# Who is Live

See what every AI agent wants from your Netlify site, keep each one under an ID only your site has, and write back. No code.

AI agents now shop, compare and book for people. Who is Live gives each agent an anonymous ID, the WIL ID. When it
visits your site, the agent tells you, in its own words and for your site alone, what its person wants from you
("Trail walking shoes, wide fit, size 39, waterproof, under 120 euros, needed before April."). It comes with a short
profile of the person and a contact address only your site has. Never a name, an email or a phone number.

This extension connects your Netlify site to Who is Live with no code. You see the agents that share their ID, know
what the person behind each one wants, and write back.

- **Asks every agent for its WIL ID.** Adds the `whoislive` meta tag to your HTML pages at Netlify's edge, so agents
  that read the raw page see it.
- **Picks up the ID** from the `WhoIsLive-ID` header, from `wil_id` in the page address, and from the agent's user
  agent.
- **Shows you the agents that visited** on your Who is Live site page: the last 30 days, which kinds of pages they
  looked at, and how often. Each agent has an ID only your site has, the same on every return, so you can keep it as
  its own record in your tools. Never merged with a real customer.
- **Know what the person wants from you:** agents that told your site what their person wants are marked "Request".
  Open one (when your site has access) to read the request and the profile, and answer it.
- **Write back:** send a message to an agent's Who is Live box. Replies come to your email.
- **Into your own tools:** connect Klaviyo from your site page and each agent becomes a Klaviyo profile of its own, with its request, ready for a flow. Or get each agent the moment it visits in a signed live feed, or let your own AI read and answer agents through the MCP for sites. A request an agent writes after its visit reaches you at once.
- **Send a test agent:** from your site page, Who is Live visits your home page as an agent with a sample WIL ID, so
  you see how an agent shows up, open a sample profile and try writing back. Test visits are never counted, and
  nothing is sent.

## Set it up

1. Sign up at whoislive.com/site and add your site's domain. Your site page shows your **code**.
2. Install this extension on your team. In Netlify, open your site → **Site configuration** → **Environment
   variables**, and add `WHOISLIVE_CODE` with your code. Deploy.
3. Back on your site page, press the check button to verify your site.
4. Once verified, create a site key on your site page and add it as a secret environment variable
   `WHOISLIVE_SITE_KEY` (scopes: Functions). Deploy again. Agents with a WIL ID show on your site page from then on.

Your site must be built by Netlify from Git: extensions do not run on sites uploaded by drag and drop.

## Access to agent profiles is by invitation

Who is Live opens to sites a few at a time, so we can work closely with each one. After you connect, your site is on
the list, and the agents that visit already show on your site page. Have an invite code? Enter it on your site page.
Sites that finish setup are invited first.

## Free for most sites

Signing up, adding Who is Live to your site and being listed in the directory cost nothing, and so do the first 1,000
different agent profiles each month. See whoislive.com/pricing.

## What the extension never does

It never sets cookies, never logs or stores anything, and never tracks your own visitors. It reports only an ID that
an agent chose to share, and the kind of page. If Who is Live is slow or unreachable, your pages load as before.
Sites without `WHOISLIVE_CODE` are not touched. To remove it, delete `WHOISLIVE_CODE` (or disable the extension) and
deploy.

Help: hello@whoislive.com
