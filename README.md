# FlowSense Solutions

The website at https://www.flowsensesolutions.com/. It is plain HTML, CSS and JavaScript, with no dependencies to install. To see it, open `public/index.html` in a browser.

Vercel publishes the `public` folder. Anything merged to `main` goes live, so make changes on a branch and check the Vercel preview first.

| File | What it holds |
| --- | --- |
| `public/index.html` | All the words on the home page |
| `public/privacy/`, `public/eula/` | Privacy Policy and Terms |
| `public/css/site.css` | Colors, sizes and layout |
| `public/js/site.js` | Pop-ups, tabs, the phone menu and the booking link (`BOOKING_URL`) |
| `public/assets/` | Logo, photos, tool logos, artwork and fonts |
| `vercel.json` | Tells Vercel to publish the files as they are |
| `package.json` | Sets the Node.js version for generating discovery files |

## Search and AI resources

Edit the company guide in public/for-ai/index.html. Run `node scripts/discovery.mjs` after changing the guide, home page case-study links or public case studies. Vercel runs the same command at deployment to refresh llms.txt, llms-full.txt and sitemap.xml. Check the generated text when changing case-study markup.

The home page has a plain Ask AI block under Common questions. Its question is in `public/index.html`, in the four links and the copy button. The illustrated panel is only loaded by /example-project. Its four SVG marks come from @lobehub/icons-static-svg 1.107.0 (MIT, see public/example-project/ai/LICENSE.txt). The brands belong to their respective owners.

Run `node scripts/example-stories.mjs` before previewing the example project locally. The deployment builds its four nested story pages from the public case studies.

### Our Services photography

Service card images are local WebP renditions from Unsplash. Sources are [Data Integration](https://unsplash.com/photos/PSpf_XgOM5w), [Custom Software](https://unsplash.com/photos/7wLQNYKL3Rw) and [AI & Automation](https://unsplash.com/photos/qwtCeJ5cLYs).

### Earlier design pages

The files for `/example-project` and `/studio-7m4k` are still in `public/`. `vercel.json` sends their visitors to the home page and the matching case studies. Remove those entries from `redirects` to show the pages again.
