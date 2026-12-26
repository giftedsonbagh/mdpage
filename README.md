# mdpage

**One Markdown file in. One clean HTML page out. No dependencies.**

`mdpage` turns a `.md` file into a single `.html` file you can email, upload, or open from your disk. It uses plain Node.js. It installs nothing. The output has no scripts and no external files.

> Read a file, get a page. That is all.

---

## Try it in 30 seconds

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/giftedsonbagh/mdpage.git
cd mdpage
node bin/mdpage.js examples/hello.md -o hello.html
open hello.html        # macOS. Use "start" on Windows, "xdg-open" on Linux.
```

Then change `examples/hello.md` and run the command again. The page follows the file.

Prefer to install it? No need to publish it:

```bash
npm install -g .
mdpage notes.md
```

## Use it

```bash
mdpage <file.md> [options]

  -o, --out <file>    Write here (default: input name with .html)
  -t, --title <text>  Page title (default: first heading, else file name)
  -h, --help          Show the help
```

Use it inside a script:

```js
import { toHtml } from "mdpage";
import { page } from "mdpage/src/template.js";

const body = toHtml("# Hi\n\nThis is **Markdown**.");
console.log(page({ title: "Hi", body }));
```

## What it handles

| Markdown | Yes |
| --- | --- |
| Headings `#` to `######` | :white_check_mark: |
| **Bold**, *italic*, ~~strike~~, `code` | :white_check_mark: |
| Links and images | :white_check_mark: |
| Lists, ordered and unordered | :white_check_mark: |
| Fenced code blocks with a language name | :white_check_mark: |
| Tables | :white_check_mark: |
| Quotes, rules, paragraphs | :white_check_mark: |
| Dark mode (it follows the reader's setting) | :white_check_mark: |
| Nested lists, footnotes, raw HTML | :x: (open a PR) |

## How it is built

Small files, each with one job. Read all of it in ten minutes.

```
bin/mdpage.js     the command line: reads arguments, writes the file
src/convert.js    Markdown to HTML, block by block
src/template.js   the page shell and all the CSS
examples/         a file to copy and change
```

## Build on it

Here are changes that would make it better. Each one is a good first pull request.

- [ ] Nested lists (indent inside a list item)
- [ ] Footnotes
- [ ] Front matter for title and description (`---` block at the top)
- [ ] A `--watch` flag that rebuilds when the file changes
- [ ] A second template: a two-column page, or a set of pages from one folder
- [ ] Publish the package to npm under a new name
- [ ] A live demo page on GitHub Pages

Pick one, open an issue to claim it, and send a pull request. Small changes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Want the whole idea instead?

Copy this repository and make it yours. Change the CSS in `src/template.js`, rename the command, and use it as the base for your own tool. You do not need to keep the name.

## License

[MIT](LICENSE). Use it, change it, sell it. Keep the copyright line.
