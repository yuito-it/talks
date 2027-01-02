const fs = require("fs");
const path = require("path");
const parseMarkdownYaml = require("./markdownYamlParser.js");
const { addSlide, writeOutput } = require("./slideMetaJsonExporter.js");

const ROOT_DIR = path.resolve(__dirname, "..", "..");
const SLIDES_DIR = path.join(ROOT_DIR, "slides");
const OUT_PATH = path.join(ROOT_DIR, "src", "data", "slides.json");

function listSlideMarkdowns() {
  const results = [];
  for (const year of fs.readdirSync(SLIDES_DIR, { withFileTypes: true })) {
    if (!year.isDirectory()) continue;
    const yearDir = path.join(SLIDES_DIR, year.name);
    for (const slide of fs.readdirSync(yearDir, { withFileTypes: true })) {
      if (!slide.isDirectory()) continue;
      const mdPath = path.join(yearDir, slide.name, "slides.md");
      if (fs.existsSync(mdPath)) results.push(mdPath);
    }
  }
  return results.sort();
}

const output = { data: [] };
let exported = 0;
const skipped = [];

for (const mdPath of listSlideMarkdowns()) {
  const relPath = path
    .relative(SLIDES_DIR, path.dirname(mdPath))
    .split(path.sep)
    .join("/");
  const parsedData = parseMarkdownYaml(mdPath);
  const metadata = parsedData.talksSiteMetadata;
  if (!metadata) {
    console.warn(`talksSiteMetadata がないためスキップ: ${relPath}`);
    skipped.push(relPath);
    continue;
  }
  addSlide(output, metadata, relPath);
  exported += 1;
}

writeOutput(OUT_PATH, output);
console.log(
  `${exported} 件のスライドを ${path.relative(ROOT_DIR, OUT_PATH)} に書き出しました（スキップ ${skipped.length} 件）`
);
