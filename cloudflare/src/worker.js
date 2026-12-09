// Who is Live on any site behind Cloudflare.
//
// Runs on your domain's route, in front of your site, whatever it is built with. For each request it:
//   - passes the request to your site unchanged;
//   - adds the whoislive meta tag to HTML pages, so visiting AI agents see that your site accepts WIL IDs
//     (skipped when the page already has one);
//   - when the visitor is an agent with a WIL ID, reports the visit to Who is Live in the background.
// Settings: WHOISLIVE_CODE (var, public) and WHOISLIVE_SITE_KEY (secret, optional until your site is verified).
// Nothing is logged, nothing is stored, no cookies. If Who is Live is unreachable, your site is unaffected.

import { handleRequest, injectMeta, metaTag } from "whoislive";

function options(env) {
  return {
    code: env.WHOISLIVE_CODE,
    siteKey: env.WHOISLIVE_SITE_KEY || undefined,
    apiBase: env.WHOISLIVE_API || undefined,
  };
}

/** Adds the tag at the end of <head> with Cloudflare's HTML rewriter, unless the page already has one. */
function rewrite(response, tag) {
  let present = false;
  return new HTMLRewriter()
    .on('meta[name="whoislive"]', { element() { present = true; } })
    .on("head", {
      element(head) {
        head.onEndTag((end) => {
          if (!present) end.before(tag, { html: true });
        });
      },
    })
    .transform(response);
}

export default {
  async fetch(request, env, ctx) {
    const o = options(env);
    if (!o.code) return fetch(request); // Not set up yet: the site works as before.

    let pending = null;
    try {
      pending = handleRequest(request, o);
    } catch {
      pending = null;
    }
    if (pending) ctx.waitUntil(pending);

    // WHOISLIVE_ORIGIN is for testing this Worker on its own address; on your domain's route, leave it unset.
    const upstream = env.WHOISLIVE_ORIGIN ? new Request(new URL(new URL(request.url).pathname + new URL(request.url).search, env.WHOISLIVE_ORIGIN), request) : request;
    const response = await fetch(upstream);

    if (request.method !== "GET" || !/text\/html/i.test(response.headers.get("content-type") ?? "")) return response;
    let tag;
    try {
      tag = metaTag(o.code, o.apiBase);
    } catch {
      return response; // A code that is not a site code: change nothing.
    }
    return typeof HTMLRewriter === "function" ? rewrite(response, tag) : injectMeta(response, o.code, o.apiBase);
  },
};
