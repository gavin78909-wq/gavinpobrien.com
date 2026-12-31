# gavinpobrien.com

My personal site: things I built with AI and how to build your own. Plain HTML, CSS and JavaScript, nothing to install.

- `projects.js`: the words, links and prompts on each project page. Copy a block to add a project, then give it an object in `site.js` and a toy in `toys.js`.
- `toys.js`: the things people can play with. `toy-data.js`: the outfits and bars they use.
- `index.html`: the home page. `style.css`: the look. `site.js`: the shelf, the pages and the copy buttons.
- `fonts/`: Barlow, free to use (license inside).
- `404.html`, `robots.txt`, `sitemap.xml`: the wrong-link page and what Google reads.
- Add `/prompts` to a project link to open its guide, such as gavinpobrien.com/#closet/prompts.
- `guides/`: each guide on its own page, so Google can find it. They are made from `projects.js`. After changing a guide or the `?v=` number, run `node scripts/guides.mjs`. `guide.js`: the buttons on them. A guide that isn't one of my apps goes in `EXTRA_GUIDES` in `projects.js`, and gets no poster.
- `support/`: the App Store support page for Five Dollar Pint. It covers the version with sign-in (1.2.0), like the privacy policy.
- Tester signups: the form in `index.html` goes to a Google Form, and a script in its response sheet emails people and invites them in TestFlight (AIS-OS repo, `scripts/tester-signups`). A new app needs a checkbox here and a row on the sheet's Apps tab, with the same name.
- `count.js`: counts visits, guide opens, prompt copies and app taps with Google Analytics (property gavinpobrien.com). Open gavinpobrien.com/?me once on your own devices so they are not counted.
- Links you post: add `?utm_source=instagram&utm_medium=manychat&utm_campaign=closet-reel` after the address, before any `#`, and change the campaign name for each post.
- `closet/`, `dm/`, `film/`, `training/`, `pint/`, `gym/`, `prompts/`, `testers/`: short links for reels, such as gavinpobrien.com/closet.

When you change a `.js` or `.css` file, raise the `?v=` number in `index.html`, so phones do not mix old and new files.

Hosted free on GitHub Pages. A change to `main` goes live in a minute or two.

The closet prompt is `CLOSET_PROMPT` at the top of `projects.js`. Two blind test builds on December 26, 2026 made all 7 pages from it. Its scoring numbers match the closet's own rules, so test again after changing them.
