// Keep the example pages in sync with the public stories without duplicating media.
import {mkdirSync, readFileSync, writeFileSync} from "node:fs";
import assert from "node:assert/strict";

const root = "/example-project";
const pages = {forecast:"forecast", inventory:"inventory", attendance:"education", lending:"lending"};
for (const [slug, slide] of Object.entries(pages)) {
  const path = "/case-studies/" + slug;
  const output = "public" + root + path;
  const html = readFileSync("public" + path + "/index.html", "utf8")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "")
    .replace("<head>", `<head>
  <meta name="robots" content="noindex, nofollow, noarchive">`)
    .replace("</head>", '  <link rel="stylesheet" href="/example-project/story.css">\n</head>')
    .replaceAll("../../#work", root + "#case-" + slide)
    .replaceAll("../../#contact", root + "#contact")
    .replaceAll("../../#top", root)
    .replaceAll("../../", "/")
    .replace(/href="\/case-studies\/([\w-]+)\/?"/g, (_, related) => {
      assert(Object.hasOwn(pages, related), related);
      return 'href="' + root + '/case-studies/' + related + '"';
    });
  assert(html.includes(root + "#case-" + slide) && html.includes(root + "#contact"));
  mkdirSync(output, {recursive:true});
  writeFileSync(output + "/index.html", html);
}
