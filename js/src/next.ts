// Who is Live for Next.js.
//
// Next.js middleware runs before the page and cannot change its HTML, so the two parts go in two places:
//
//   // middleware.ts: reports agents with a WIL ID
//   import { whoisliveMiddleware } from "whoislive/next";
//   export default whoisliveMiddleware({ code: process.env.WHOISLIVE_CODE!, siteKey: process.env.WHOISLIVE_SITE_KEY });
//
//   // app/layout.tsx: the meta tag on every page
//   import { whoisliveMetadata } from "whoislive/next";
//   export const metadata = { title: "...", ...whoisliveMetadata(process.env.WHOISLIVE_CODE!) };
//
// To combine with middleware you already have, call whoisliveVisit(request, event, options) inside it.

import { handleRequest, metaContent, type Options } from "./index.js";

interface NextEvent {
  waitUntil(p: Promise<unknown>): void;
}

/** For the root layout's metadata: renders <meta name="whoislive" content="..."> on every page. */
export function whoisliveMetadata(code: string, apiBase?: string): { other: Record<string, string> } {
  return { other: { whoislive: metaContent(code, apiBase) } };
}

/** Reports the visit, if the request carries a WIL ID. Never delays the page. */
export function whoisliveVisit(request: Request, event: NextEvent | undefined, options: Options): void {
  const pending = handleRequest(request, options);
  if (pending) event?.waitUntil(pending);
}

/** A ready middleware. It lets every request through unchanged. */
export function whoisliveMiddleware(options: Options) {
  return function middleware(request: Request, event?: NextEvent): undefined {
    whoisliveVisit(request, event, options);
    return undefined; // Next.js continues as if there were no middleware.
  };
}
