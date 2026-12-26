// The page shell. Change the CSS here to make every page your own.

export function page({ title = "Untitled", description = "", body = "" }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${description ? `<meta name="description" content="${description}">` : ""}
<style>
  :root {
    --text: #1b1c1e;
    --muted: #5d6168;
    --line: #e4e5e8;
    --code: #f5f5f7;
    --link: #0b62d6;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --text: #e7e8ea;
      --muted: #a0a4ab;
      --line: #2a2c30;
      --code: #16181b;
      --link: #74a6ff;
    }
    body { background: #0e1013; }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 3rem 1.25rem 5rem;
    color: var(--text);
    background: #fff;
    font: 17px/1.65 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }
  main { max-width: 42rem; margin: 0 auto; }
  h1, h2, h3, h4, h5, h6 { line-height: 1.25; margin: 2.2rem 0 0.6rem; }
  h1 { font-size: 2.1rem; margin-top: 0; letter-spacing: -0.02em; }
  h2 { font-size: 1.45rem; }
  h3 { font-size: 1.15rem; }
  p, ul, ol, blockquote, pre, table { margin: 1rem 0; }
  a { color: var(--link); text-underline-offset: 0.15em; }
  code {
    background: var(--code);
    padding: 0.15em 0.35em;
    border-radius: 4px;
    font-size: 0.9em;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }
  pre {
    background: var(--code);
    padding: 1rem;
    border-radius: 8px;
    overflow-x: auto;
  }
  pre code { background: none; padding: 0; font-size: 0.88rem; }
  blockquote {
    margin-left: 0;
    padding-left: 1rem;
    border-left: 3px solid var(--line);
    color: var(--muted);
  }
  hr { border: 0; border-top: 1px solid var(--line); margin: 2.5rem 0; }
  img { max-width: 100%; height: auto; }
  table { border-collapse: collapse; width: 100%; font-size: 0.95rem; }
  th, td { border: 1px solid var(--line); padding: 0.5rem 0.7rem; text-align: left; }
  th { background: var(--code); }
  li { margin: 0.35rem 0; }
</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`;
}
