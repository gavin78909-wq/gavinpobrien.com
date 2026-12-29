# How gavinpobrien.com looks

Read this before changing the design.

- **For:** people who want to build with AI and have never coded, plus athletic people who like AI.
- **Idea:** a shelf of five app logos. Each one has its name in bold and the question it answers under it in regular weight. Tap it and it opens with something to play with. Everything else waits behind a row with a plus.
- **Less on screen:** the home page should stay close to one phone screen. New details go behind a row, closed by default, with a label that says what is inside.
- **Fonts:** Barlow Condensed 700 for headlines and big numbers. Barlow 400 to 600 for everything else. The `GO` tab icon is drawn from Barlow Condensed.
- **Colors:** set at the top of `style.css`. Page `#f7f7f5`, second background `#ebebe8`, text and buttons `#111`, lines `#cbcbc7`. White is only for prompts and form fields. Keep the off-white neutral, not cream.
- **App logos:** in `img/icons/`, one per project, all square and rounded by the page. One flat background color, one bold shape, no gradients, shadows or thin lines. Progressive Overload and Five Dollar Pint are the marks the apps already ship with (the gym logo, `progressive-overload.webp`, is the App Store icon exactly, at its own size and position: Gavin asked for that, so don't re-center it), so change them in the app first. The other marks are centered. Five Dollar Pint is Abe Lincoln with a pint for a hat (`pint.webp`), from `assets/icon.png` in the app repo. Orbit is its App Store icon exactly (`orbit.webp`), soft background included. The old training mark, a heartbeat that turns into mountains, is still in `training.svg`. Instagram DM Automator is a paper plane in a chat bubble (`dm.svg`), never Instagram's own logo. A new project needs its own background color. My closet uses the Laid Out app's logo, `closet.webp`, made from the same 1024 px icon as the App Store listing.
- **Photos:** only in Who's Gavin. Plain, real photos with natural light. Never paste anything on top of a photo and never use AI pictures. Pictures side by side are either all stock or all Gavin's. Stock photos are from Unsplash under its free license, which needs no credit line: `cathedral-day` by Heather Doty (xjrNWp5EwZ4) and `brownstones` by Malia Moore (Dhv_gvjW-FE). `gavin` and `profile-lake` are Gavin's own. Never let a stock photo look like it is Gavin, and crop out other people's faces and race numbers.
- **Logos:** in `img/logos/`. Use the official App Store badge as it is, at least 40 pixels tall, only for apps that are in the App Store, with Apple's trademark line. Don't redraw or recolor other companies' logos.
- **Strava:** one outlined button in Who's Gavin, with the official orange mark (`strava.svg`) as it is. The link is the profile only, never a single run, because run pages carry a map.
- **Color comes from the logos and pictures,** not from the page. No colored sections.
- **Home page top:** photo, name and the three social logos in the header, then the headline on one line (two on phones), one sentence, and the shelf. The gym app comes first.
- **Buttons:** one black button per view, for the page's main action, under the intro. A second button there is outlined. Buttons inside a toy are outlined.
- **Grid:** project pages start like an app store page: logo, name in bold, the question in regular weight, then the intro and the main button. Below that, two equal columns with 64 pixels between them.
- **Toys must be true:** they use my own data or the same rules as the app. If the app's rule changes, change `toys.js` too.
- **Motion:** one move only, the logo going from the shelf to its page.
- **Guides are starter prompts:** Claude wrote them from how each project was made. Never call them Gavin's own prompts unless they are the exact ones.
- **Voice:** first person, short sentences, plain words, no em dashes. Only real numbers and real results.
- **Pictures:** real clothes, real screens. Never show run maps, bedtimes, sizes or anything about money.
- **Keyboard outline:** black on light backgrounds, off-white on the black footer.
- **Check before publishing:** in Safari as well as Chrome, at 1280, 390 and 320 pixels wide. Pictures keep their shape, nothing scrolls sideways, every button has words that say what it does.
