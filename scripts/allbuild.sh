#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUTPUT_DIR="$ROOT_DIR/output"
NODE_SCRIPTS_DIR="$ROOT_DIR/scripts/node"
SLIDES_DIR="$ROOT_DIR/slides"

build_slide() {
  local slide_dir="$1"
  local rel_path="${slide_dir#"$SLIDES_DIR"/}"
  local target_dir="$OUTPUT_DIR/$rel_path"

  echo "==== $rel_path ===="

  echo "Building slides..."
  (cd "$slide_dir" && pnpm exec slidev build slides.md -o "./dist" --base "/$rel_path" --download "true")

  rm -rf "$target_dir"
  mkdir -p "$target_dir"
  cp -R "$slide_dir/dist/." "$target_dir/"
  if [ -d "$slide_dir/static" ]; then
    mkdir -p "$target_dir/static"
    cp -R "$slide_dir/static/." "$target_dir/static/"
  fi
  echo "Copied to $target_dir"

  echo "Add redirect rules to vercel.json..."
  (cd "$ROOT_DIR" && node "$NODE_SCRIPTS_DIR/vercel.js" "/$rel_path/(.*)" "/$rel_path/index.html")
}

mkdir -p "$OUTPUT_DIR"

echo "Installing dependencies..."
(cd "$ROOT_DIR" && pnpm install)

for package_json in "$SLIDES_DIR"/*/*/package.json; do
  [ -f "$package_json" ] || continue
  build_slide "$(dirname "$package_json")"
done
