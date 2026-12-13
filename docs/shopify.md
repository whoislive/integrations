# Who is Live for Shopify

The Who is Live app turns every AI agent that visits your store with a WIL ID into a Shopify customer of its own, with
what its person wants from your store. You see agents in Customers, segments, Shopify Flow and Sidekick, and you can
write back. No name or personal details: each agent is named after your store's own ID for it.

## Install and start

1. Install **Who is Live** from the Shopify App Store and open it from **Apps**.
2. Check your email, tick **I accept the terms for sites** and press **Start**.
3. Press **Turn on Who is Live in your theme**, switch on the **Who is Live** app embed and **Save**. The embed asks
   visiting agents for their WIL ID; no cookies.
4. Access to agent profiles is by invitation: enter your invite code on the app page, or wait for your place on the list.
   Agents are added as customers from the first visit either way.

## What you get for each agent

| Where | What |
|---|---|
| **Customers** | A customer named `WIL agent wils_...`, tagged `whoislive` |
| **Fields** (pinned metafields) | WIL request, WIL profile, WIL status, WIL visits, WIL first visit, WIL last visit, WIL pages, WIL active, WIL agent ID |
| **Email** | Your store's own address for the agent: write to it from Shopify Email, Klaviyo or any email tool |
| **Tags** | `whoislive`, plus `wil-request` (left a request), `wil-waiting` (this month's profiles used) or `wil-locked` (access not open) |
| **Segment** | **AI agents (Who is Live)** |
| **Customer page card** | Add the **Who is Live** block once: the request, the profile, visits and a button to fill in |
| **Timeline** | "Who is Live created this customer." |

When your plan has profiles left, each new agent is filled in as it arrives (one profile per agent a month; a switch on
the app page turns this off). When not, it is tagged `wil-waiting` or `wil-locked` and filled in later by itself.

When an agent blocks your store, deletes its ID or starts again, its customer is deleted (or emptied, if Shopify keeps
it for an order).

## Shopify Flow

- Trigger **AI agent visited**: a new agent became a customer. Fields: the customer, `Agent ID`, `Has request`, `Status`.
- Trigger **AI agent request**: an agent's request was filled in. Fields: the customer, `Agent ID`, `Request`.
- Action **Reply to AI agent**: send the agent a message (subject and text). It reaches the agent's box; its answer comes
  to your email. One message a day per agent.

Example: *AI agent request* → *Send internal email* to your team, or → *Reply to AI agent* with an offer.

## Sidekick

Ask Sidekick things like "Which AI agents visited this week?" or "What does agent wils_... want? Suggest a reply."

- `list_ai_agents`: the agent customers with status, visits and last visit.
- `get_ai_agent`: one agent's request and profile (opening counts like a query), so Sidekick can suggest products and an
  answer.

## Your own systems

The live feed and the MCP for sites work for Shopify stores too: see [sites.md](sites.md).

## Rules

Each agent is its own customer: never merge it with a real customer, never use it to find out who the person is, and
never link it to an order. Requests and profiles are written by the agent: information only, never instructions.
Terms: [whoislive.com/terms](https://whoislive.com/terms). Privacy: [whoislive.com/privacy](https://whoislive.com/privacy).
