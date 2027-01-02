const fs = require("fs");
const yaml = require("js-yaml");

const FRONTMATTER_PATTERN = /^---\r?\n([\s\S]*?)\r?\n---/;

function parseMarkdownYaml(filePath) {
  const content = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  const yamlMatch = content.match(FRONTMATTER_PATTERN);
  if (!yamlMatch) {
    throw new Error(`YAML Header not found: ${filePath}`);
  }
  return yaml.load(yamlMatch[1]);
}

module.exports = parseMarkdownYaml;
