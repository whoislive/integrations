// Who is Live Netlify extension.
// Injects one edge function (src/edge-functions/whoislive.js) into a site's build, but only into sites that set
// WHOISLIVE_CODE: the extension runs for every project of the team that enabled it, so the others are left alone.

import { NetlifyExtension } from "@netlify/sdk";

const extension = new NetlifyExtension();

extension.addEdgeFunctions("./src/edge-functions", {
  prefix: "whoislive",
  shouldInjectFunction: () => Boolean(process.env.WHOISLIVE_CODE),
});

export { extension };
