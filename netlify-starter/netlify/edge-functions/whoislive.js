// Who is Live edge function for this starter site (the same code the Who is Live Netlify extension adds).
// Runs on every page: passes the request to the site, adds the whoislive meta tag to HTML pages
// (not when the page already has one), and reports agents with a WIL ID in the background.
// Settings come from the site's environment variables: WHOISLIVE_CODE (public) and WHOISLIVE_SITE_KEY (secret).
// Nothing is logged, nothing is stored, no cookies. Extension edge functions may only use URL imports.

import { handleRequest, injectMeta } from "https://cdn.jsdelivr.net/npm/whoislive@0.2.1/dist/index.js";

function env(name) {
  try {
    return globalThis.Netlify?.env?.get(name) || undefined;
  } catch {
    return undefined;
  }
}

export default async function whoislive(request, context) {
  const code = env("WHOISLIVE_CODE");
  if (!code) return; // Not set up: Netlify serves the page as if this function were not here.
  const options = { code, siteKey: env("WHOISLIVE_SITE_KEY"), apiBase: env("WHOISLIVE_API") };

  let pending = null;
  try {
    pending = handleRequest(request, options);
  } catch {
    pending = null;
  }
  if (pending && typeof context.waitUntil === "function") context.waitUntil(pending);

  const response = await context.next();
  if (request.method !== "GET" || !/text\/html/i.test(response.headers.get("content-type") ?? "")) return response;
  try {
    return injectMeta(response, code, options.apiBase);
  } catch {
    return response; // A code that is not a site code: change nothing.
  }
}

export const config = {
  path: "/*",
  excludedPath: ["/*.css", "/*.js", "/*.mjs", "/*.map", "/*.json", "/*.xml", "/*.txt", "/*.ico", "/*.png", "/*.jpg", "/*.jpeg", "/*.gif", "/*.svg", "/*.webp", "/*.avif", "/*.woff", "/*.woff2", "/*.pdf"],
  onError: "bypass",
};
