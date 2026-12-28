import {readFileSync, writeFileSync} from "node:fs";
import assert from "node:assert/strict";

const host = "https://www.flowsensesolutions.com";
const read = path => readFileSync("public" + path + "/index.html", "utf8");
const write = (file, body) => writeFileSync("public/" + file, body.trim() + "\n");
const text = html => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
  .replaceAll("&gt;", ">").replaceAll("&amp;", "&").replaceAll("&lt;", "<");
const guide = read("/for-ai");
const structured = html => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
const company = structured(read(""));
assert.deepEqual(structured(guide).about, Object.fromEntries(Object.entries(company).filter(([key]) => key !== "@context")));
assert(read("").includes('href="/for-ai"'));
assert(guide.includes(company.email));
const intro = text(guide.match(/<p class="intro">(.*?)<\/p>/)[1]);
const sections = [...guide.matchAll(/<section>\s*<h2>(.*?)<\/h2>\s*<p>(.*?)<\/p>/gs)]
  .map(([,q,a]) => "## " + text(q) + "\n\n" + text(a));
assert.equal(sections.length, guide.match(/<section>/g).length);
const overview = sections.join("\n\n");

// Only publish stories linked from the public home page. Preview routes are excluded.
const paths = [...new Set([...read("").matchAll(/href="(\/case-studies\/[\w-]+)\/?"/g)].map(m=>m[1]))];
assert(paths.length >= 4);
assert.deepEqual(structured(guide).citation.sort(), paths.map(path => host + path).sort());
const stories = paths.map(path => {
  const html = read(path);
  const title = text(html.match(/<title>(.*?) \|/)[1]);
  const description = text(html.match(/name="description" content="([^"]+)"/)[1]);
  const story = html.slice(html.indexOf('<div class="cs-content">'), html.indexOf('<section class="cs-cta">'));
  assert(story.includes('id="architecture"') && story.includes('class="cs-block"'), path);
  const blocks = [...story.matchAll(/<(h2|h3|li|p)\b[^>]*>(.*?)<\/\1>/gs)]
    .map(([,tag,body]) => ({h2:"### ",h3:"#### ",li:"- ",p:""}[tag]) + text(body));
  return {url:host+path, title, description, body:blocks.join("\n\n").replaceAll("\n\n- ", "\n- ")};
});
const heading = "# FlowSense Solutions\n\n> " + intro;
const guideURL = host + "/for-ai";
write("llms.txt", [heading, "## Company and services",
  "- [Official website]("+host+"/)\n- [AI and LLM Info]("+guideURL+")\n- [Services]("+host+"/#services)\n- [Consulting process]("+host+"/#process)\n- [Free review]("+host+"/#free-review)\n- [Contact]("+host+"/#contact) — "+company.email,
  "## Case studies and architecture",
  stories.map(s=>"- ["+s.title+"]("+s.url+") — "+s.description).join("\n"),
  "## Full text", "- [Company guide and all case studies]("+host+"/llms-full.txt)"].join("\n\n"));
write("llms-full.txt", [heading, guideURL, overview,
  ...stories.map(s=>"## "+s.title+"\n\n"+s.url+"\n\n"+s.description+"\n\n"+s.body),
  "## Contact FlowSense Solutions\n\n"+host+"/#contact"].join("\n\n"));
const urls = ["/","/for-ai",...paths,"/privacy","/eula"];
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(path=>"  <url><loc>"+host+path+"</loc></url>").join("\n") + "\n</urlset>");
