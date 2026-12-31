# How gavinpobrien.com looks

Read this before changing the design.

- **For:** people who want to build with AI and have never coded, plus athletic people who like AI.
- **Idea:** five posters, one per project, overlapping like a hand of cards. Each has its own color, one huge word and one true picture standing in front of it. Tap one and its page opens in that color with something to play with. Everything else waits behind a row with a plus.
- **No project leads.** All five posters are always the same size. Gavin asked for this on 2026-12-29: "I don't want one app to be the main focus." A new project gets a poster of the same size.
- **Not flat:** tilt, overlap, shadows and objects that break out of the word. Gavin rejected flat and uniform pages.
- **Less on screen:** new details go behind a row, closed by default, with a label that says what is inside.
- **Fonts:** Barlow Condensed 700 for headlines and big numbers. Barlow 400 to 600 for everything else. The `GO` tab icon is drawn from Barlow Condensed.
- **Colors:** set at the top of `style.css`. Page `#f7f7f5`, second background `#ebebe8`, text and buttons `#111`, lines `#cbcbc7`. White is only for prompts and form fields. Keep the off-white neutral, not cream.
- **App logos:** under More projects and in the tester form. In `img/icons/`, one per project, all square and rounded by the page. One flat background color, one bold shape, no gradients, shadows or thin lines. Progressive Overload and Five Dollar Pint are the marks the apps already ship with (the gym logo, `progressive-overload.webp`, is the App Store icon exactly, at its own size and position: Gavin asked for that, so don't re-center it), so change them in the app first. The other marks are centered. Five Dollar Pint is Abe Lincoln with a pint for a hat (`pint.webp`), from `assets/icon.png` in the app repo. Orbit is its App Store icon exactly (`orbit.webp`), soft background included. The old training mark, a heartbeat that turns into mountains, is still in `training.svg`. Instagram DM Automator is a paper plane in a chat bubble (`dm.svg`), never Instagram's own logo. A new project needs its own background color. My closet uses the Laid Out app's logo, `closet.webp`, made from the same 1024 px icon as the App Store listing.
- **Photos in Who's Gavin:** Plain, real photos with natural light. Never paste anything on top of a photo and never use AI pictures. Pictures side by side are either all stock or all Gavin's. Stock photos are from Unsplash under its free license, which needs no credit line: `cathedral-day` by Heather Doty (xjrNWp5EwZ4) and `brownstones` by Malia Moore (Dhv_gvjW-FE). `gavin` and `profile-lake` are Gavin's own. Never let a stock photo look like it is Gavin, and crop out other people's faces and race numbers.
- **Logos:** in `img/logos/`. Use the official App Store badge as it is, at least 40 pixels tall, only for apps that are in the App Store, with Apple's trademark line. Don't redraw or recolor other companies' logos.
- **Strava:** one outlined button in Who's Gavin, with the official orange mark (`strava.svg`) as it is. The link is the profile only, never a single run, because run pages carry a map.
- **Project colors:** in `style.css` under "One color world per project", taken from each logo. Teal, yellow, navy, blue and red-orange. They fill the posters and the top of each project, guide and support page. Reading parts, forms and prompts stay on the neutral page color.
- **Posters:** `SCENES` in `site.js`, with the pictures in `img/scene/`. The guide pages have their own copy in `scripts/guides.mjs`. No 3D models on the home page (Gavin, 2026-12-29). `outfit` is made from the closet's own pictures. `run` is Gavin, with the race number blanked. `weights` (rawpixel 5944299, CC0) and `pint` (Unsplash p2KA3Q2lfSw, Jonas Jacobsson, free license) are stock and can be swapped for Gavin's own.
- **Launch video guide:** near-black `#101012`, with the real film where the other guides have a picture. It has no poster on the home page, because it isn't an app.
- **Share pictures:** `img/preview.jpg` and `img/share/` show the same posters. Make new ones when a poster changes.
- **Home page top:** photo, name and the three social logos in the header, then the headline on one line (two on phones), one sentence, and the posters.
- **Buttons:** one black button per view, for the page's main action, under the intro. A second button there is outlined. Buttons inside a toy are outlined.
- **Grid:** project pages open with the name, question, intro and main button on the project's color, with its picture beside them (above them on phones). The toy lifts over the edge of the color. Below that, two equal columns with 64 pixels between them.
- **Toys must be true:** they use my own data or the same rules as the app. If the app's rule changes, change `toys.js` too.
- **Motion:** the picture goes from its poster to its page, and a poster straightens and lifts when a mouse is over it. Nothing moves for people who turn motion off.
- **Guides are starter prompts:** Claude wrote them from how each project was made. Never call them Gavin's own prompts unless they are the exact ones.
- **Voice:** first person, short sentences, plain words, no em dashes. Only real numbers and real results.
- **Pictures:** real clothes, real screens. Never show run maps, bedtimes, sizes or anything about money.
- **Keyboard outline:** black on light backgrounds, off-white on the black footer.
- **Check before publishing:** in Safari as well as Chrome, at 1280, 390 and 320 pixels wide. Pictures keep their shape, nothing scrolls sideways, every button has words that say what it does.
