# FlowSense Solutions

The website at https://www.flowsensesolutions.com/. It is plain HTML, CSS and JavaScript, so there is nothing to install or build. To see it, open `public/index.html` in a browser.

Vercel publishes the `public` folder. Anything merged to `main` goes live, so make changes on a branch and check the Vercel preview first.

| File | What it holds |
| --- | --- |
| `public/index.html` | All the words on the home page |
| `public/privacy/`, `public/eula/` | Privacy Policy and Terms |
| `public/css/site.css` | Colors, sizes and layout |
| `public/js/site.js` | Pop-ups, tabs, the phone menu and the booking link (`BOOKING_URL`) |
| `public/assets/` | Logo, photos, tool logos, artwork and fonts |
| `vercel.json` | Tells Vercel to publish the files as they are |
| `package.json` | Sets a Node.js version Vercel still supports. The site itself doesn't use Node.js |
