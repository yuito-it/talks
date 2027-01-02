const fs = require("fs");
const path = require("path");

const USAGE = "使い方: node vercel.js <source> <destination>";
const args = process.argv.slice(2);
if (args.length < 2) {
  console.error(USAGE);
  process.exit(1);
}

const [source, destination] = args;
const vercelJsonPath = path.resolve(process.cwd(), "vercel.json");

function readVercelConfig() {
  if (!fs.existsSync(vercelJsonPath)) {
    return {};
  }
  return JSON.parse(fs.readFileSync(vercelJsonPath, "utf-8"));
}

function upsertRewrite(rewrites, source, destination) {
  const existing = rewrites.find((rewrite) => rewrite.source === source);
  if (existing) {
    existing.destination = destination;
  } else {
    rewrites.push({ source, destination });
  }
}

const vercelConfig = readVercelConfig();
vercelConfig.rewrites ??= [];
upsertRewrite(vercelConfig.rewrites, source, destination);

fs.writeFileSync(
  vercelJsonPath,
  `${JSON.stringify(vercelConfig, null, 2)}\n`,
  "utf-8"
);
console.log("[Success] Updated vercel.json with new redirect:", {
  source,
  destination,
});
