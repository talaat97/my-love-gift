import fs from "node:fs/promises";
import path from "node:path";

const requestedGift = process.argv[2] || "all";
const giftsRoot = path.resolve("gifts");
const entries = await fs.readdir(giftsRoot, { withFileTypes: true });
const include = [];

for (const entry of entries) {
  if (!entry.isDirectory() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.name)) continue;
  if (requestedGift !== "all" && requestedGift !== entry.name) continue;

  const configPath = path.join(giftsRoot, entry.name, "config.json");
  let config;
  try {
    const raw = (await fs.readFile(configPath, "utf8")).replace(/^\uFEFF/, "");
    config = JSON.parse(raw);
  } catch {
    continue;
  }

  if (config.enabled !== true) continue;
  if (config.id !== entry.name) throw new Error(`Gift ID mismatch in ${configPath}`);
  if (!/^[^/]+\/[^/]+$/.test(config.deployment?.repository || "")) {
    throw new Error(`Invalid deployment.repository in ${configPath}`);
  }
  include.push({
    id: config.id,
    repository: config.deployment.repository,
    branch: config.deployment.branch || "gh-pages",
  });
}

if (include.length === 0) {
  throw new Error(requestedGift === "all"
    ? "No enabled gifts are configured."
    : `Gift "${requestedGift}" is not configured or is disabled.`);
}
console.log(JSON.stringify({ include }));
