#!/usr/bin/env node
// mdpage: one Markdown file in, one HTML page out.

import { readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { toHtml } from "../src/convert.js";
import { page } from "../src/template.js";

const USAGE = `mdpage <file.md> [options]

Options:
  -o, --out <file>    Write here (default: input name with .html)
  -t, --title <text>  Page title (default: first heading, else file name)
  -h, --help          Show this help`;

function parseArgs(argv) {
  const args = { input: null, out: null, title: null, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") args.help = true;
    else if (arg === "-o" || arg === "--out") args.out = argv[++i];
    else if (arg === "-t" || arg === "--title") args.title = argv[++i];
    else if (!arg.startsWith("-") && !args.input) args.input = arg;
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return args;
}

function firstHeading(markdown) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : null;
}

async function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    console.error(USAGE);
    process.exit(1);
  }

  if (args.help || !args.input) {
    console.log(USAGE);
    process.exit(args.input ? 0 : 1);
  }

  const inputPath = resolve(args.input);
  const markdown = await readFile(inputPath, "utf8");

  const outPath = args.out
    ? resolve(args.out)
    : join(dirname(inputPath), `${basename(inputPath, ".md")}.html`);

  const title = args.title || firstHeading(markdown) || basename(inputPath, ".md");
  const body = toHtml(markdown);
  const html = page({ title, body, description: title });

  await writeFile(outPath, html, "utf8");
  console.log(`${inputPath} -> ${outPath}`);
}

main().catch((error) => {
  console.error(`mdpage: ${error.message}`);
  process.exit(1);
});
