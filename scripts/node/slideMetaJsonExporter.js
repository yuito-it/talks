const fs = require("fs");
const path = require("path");
const parseMarkdownYaml = require("./markdownYamlParser.js");

const USAGE = "使い方: node slideMetaJsonExporter.js <markdownファイル> <URL> [出力JSON]";

function readOutput(outPath) {
  if (!fs.existsSync(outPath)) {
    return { data: [] };
  }
  try {
    return JSON.parse(fs.readFileSync(outPath, "utf8"));
  } catch (e) {
    console.warn("既存のslides.jsonの読み込み失敗。新規作成します。");
    return { data: [] };
  }
}

function writeOutput(outPath, output) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(output, null, 2));
}

function createSlide(metadata, url) {
  return {
    event: metadata.event || "",
    location: metadata.location || "",
    date: metadata.date || "",
    export: {
      video: metadata.video || undefined,
      pdf: `${url}/pdf`,
      slides: url,
    },
  };
}

function addSlide(output, metadata, url) {
  const topicTitle = metadata.topic || "";
  const topicDescription = metadata.info || "";
  const slide = createSlide(metadata, url);

  let topic = output.data.find((item) => item.topic.title === topicTitle);
  if (!topic) {
    topic = {
      topic: {
        title: topicTitle,
        description: topicDescription,
      },
      slides: [],
    };
    output.data.push(topic);
  }

  const existingIndex = topic.slides.findIndex(
    (item) => item.export.slides === url
  );
  if (existingIndex >= 0) {
    topic.slides[existingIndex] = slide;
  } else {
    topic.slides.push(slide);
  }
}

function main() {
  if (process.argv.length < 4) {
    console.error(USAGE);
    process.exit(1);
  }

  const mdPath = process.argv[2];
  const url = process.argv[3];
  const outPath = process.argv[4]
    ? path.resolve(process.argv[4])
    : path.join(process.cwd(), "src", "data", "slides.json");

  const parsedData = parseMarkdownYaml(mdPath);
  const metadata = parsedData.talksSiteMetadata;
  if (!metadata) {
    console.warn(`talksSiteMetadata がないためスキップ: ${mdPath}`);
    return;
  }

  const output = readOutput(outPath);
  addSlide(output, metadata, url);
  writeOutput(outPath, output);
}

if (require.main === module) {
  main();
}

module.exports = { addSlide, createSlide, readOutput, writeOutput };
