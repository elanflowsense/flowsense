# FlowSense Solutions

The website at https://www.flowsensesolutions.com/. It is plain HTML, CSS and JavaScript, with no dependencies to install. To see it, run `python3 -m http.server 8080 --directory public` and open http://localhost:8080/.

Vercel publishes the `public` folder. Anything merged to `main` goes live, so make changes on a branch and check the Vercel preview first.

| File | What it holds |
| --- | --- |
| `public/index.html` | Homepage metadata, scripts and fallback links |
| `public/privacy/`, `public/eula/` | Privacy Policy and Terms |
| `public/studio-7m4k/styles.css`, `business.css` | Colors, sizes and layout |
| `public/studio-7m4k/site.js`, `business.js` | Navigation, sections, testimonials and email contact |
| `public/example-project/` | Hero copy in banners.js, booking link in offer.js and Ask AI |
| `public/assets/` | Logo, photos, tool logos, artwork and fonts |
| `vercel.json` | Tells Vercel to publish the files as they are |
| `package.json` | Sets the Node.js version for generating discovery files |

## Search and AI resources

Edit the company guide in public/for-ai/index.html. Run `node scripts/discovery.mjs` after changing the guide, home page case-study links or public case studies. Vercel runs the same command at deployment to refresh llms.txt, llms-full.txt and sitemap.xml. Check the generated text when changing case-study markup.

The home page uses the illustrated Ask AI panel in `public/example-project/ai/`. Its four SVG marks come from @lobehub/icons-static-svg 1.107.0 (MIT, see public/example-project/ai/LICENSE.txt). The brands belong to their respective owners.

Run `node scripts/example-stories.mjs` before previewing the example project locally. The deployment builds its four nested story pages from the public case studies.

### Our Services photography

Service card images are local WebP renditions from Unsplash. Sources are [Data Integration](https://unsplash.com/photos/PSpf_XgOM5w), [Custom Software](https://unsplash.com/photos/7wLQNYKL3Rw) and [AI & Automation](https://unsplash.com/photos/qwtCeJ5cLYs).

### Earlier design pages

The files for `/example-project` and `/studio-7m4k` are still in `public/`. `vercel.json` sends their visitors to the home page and the matching case studies. Remove those entries from `redirects` to show the pages again.

The production homepage loads files from both directories. Keep them when editing redirects. The process photograph is by [Alvaro Reyes on Unsplash](https://unsplash.com/photos/fSWOVc3e06w).
