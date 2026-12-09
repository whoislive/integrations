// Who is Live for Express and Connect-style servers.
//
//   import { whoislive } from "whoislive/express";
//   app.use(whoislive({ code: process.env.WHOISLIVE_CODE, siteKey: process.env.WHOISLIVE_SITE_KEY }));
//
// It reports agents with a WIL ID, and adds the meta tag to HTML sent with res.send(). Pages written another way can
// put res.locals.whoisliveMeta (the whole tag) in their template's <head>.

import { guessPathKind, metaTag, readId, report, type Options } from "./index.js";

interface Req {
  method: string;
  originalUrl?: string;
  url: string;
  protocol?: string;
  headers: Record<string, string | string[] | undefined>;
  get?(name: string): string | undefined;
}
interface Res {
  locals: Record<string, unknown>;
  send: (body?: unknown) => unknown;
  get(name: string): string | undefined;
}

export function whoislive(options: Options) {
  const tag = metaTag(options.code, options.apiBase);
  return function whoisliveMiddleware(req: Req, res: Res, next: (err?: unknown) => void): void {
    res.locals.whoisliveMeta = tag;
    if (options.siteKey && options.report !== false && req.method === "GET") {
      const host = (typeof req.headers.host === "string" ? req.headers.host : "") || "localhost";
      const url = `${req.protocol ?? "https"}://${host}${req.originalUrl ?? req.url}`;
      const headers = { get: (n: string) => {
        const v = req.headers[n.toLowerCase()];
        return Array.isArray(v) ? v[0] ?? null : v ?? null;
      } };
      const found = readId({ headers, url });
      if (found) {
        void report({ siteKey: options.siteKey, id: found.id, source: found.source, pathKind: (options.pathKind ?? guessPathKind)(new URL(url)), apiBase: options.apiBase });
      }
    }
    if (options.meta !== false) {
      const send = res.send.bind(res);
      res.send = (body?: unknown) => {
        if (typeof body === "string" && /text\/html/i.test(res.get("content-type") ?? "text/html") && /<\/head\s*>/i.test(body) && !body.includes('name="whoislive"')) {
          body = body.replace(/<\/head\s*>/i, (m) => tag + m);
        }
        return send(body);
      };
    }
    next();
  };
}
