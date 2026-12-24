# How gavinpobrien.com looks

Read this before changing the design.

- **For:** people who want to build with AI and have never coded, plus athletic people who like AI.
- **Idea:** a shelf of four projects. Each one is a single photo with the question it answers. Tap it and it opens with something to play with. Everything else waits behind a row with a plus.
- **Less on screen:** the home page should stay close to one phone screen. New details go behind a row, closed by default, with a label that says what is inside.
- **Fonts:** Barlow Condensed 700 for headlines and big numbers. Barlow 400 to 600 for everything else.
- **Colors:** set at the top of `style.css`. Page `#f6f3ed`, second background `#ece7dd`, text and buttons `#111`, lines `#cfc8ba`. White is only for prompts and form fields.
- **Photos:** one plain, real photo per project, with natural light and one clear subject. Never paste an object, phone or cutout on top of a photo, never use AI pictures or oversaturated, HDR-looking ones, and turn strong colors down about 15% so the set matches. App screens get their own place, never on a photo. Pictures shown side by side are either all stock or all Gavin's, except the four project photos. Stock photos are from Unsplash under its free license, which needs no credit line: `shirts` by charlesdeluvio (sWiqbPItyg8), `pint-bar` by Jonas Jacobsson (p2KA3Q2lfSw), `plates` by Nathan Dumlao (YLDBtEiOocE), `cathedral-day` by Heather Doty (xjrNWp5EwZ4), `brownstones` by Malia Moore (Dhv_gvjW-FE). Gavin's own photos: `crosswalk-run`, `triathlon-rain`, `gavin` and `profile-lake`. Never let a stock photo look like it is Gavin, and crop out other people's faces and race numbers. Swap in Gavin's own photos when there are some.
- **Logos:** in `img/logos/`. Use the official App Store badge as it is, at least 40 pixels tall, only for apps that are in the App Store, with Apple's trademark line. Don't redraw or recolor other companies' logos.
- **Color comes from the pictures,** not from the page. No colored sections.
- **Home page top:** photo, name and the three social logos in the header, then the headline on one line (two on phones), one sentence, and the shelf. The gym app comes first.
- **Buttons:** one black button per view, for the page's main action, under the intro. Buttons inside a toy are outlined.
- **Grid:** project pages use two equal columns with 64 pixels between them, for the photo row and for everything below it.
- **Toys must be true:** they use my own data or the same rules as the app. If the app's rule changes, change `toys.js` too.
- **Motion:** one move only, the picture going from the shelf to its page.
- **Guides are starter prompts:** Claude wrote them from how each project was made. Never call them Gavin's own prompts unless they are the exact ones.
- **Voice:** first person, short sentences, plain words, no em dashes. Only real numbers and real results.
- **Pictures:** real clothes, real screens. Never show run maps, bedtimes, sizes or anything about money.
- **Keyboard outline:** black on light backgrounds, off-white on the black footer.
- **Check before publishing:** in Safari as well as Chrome, at 1280, 390 and 320 pixels wide. Pictures keep their shape, nothing scrolls sideways, every button has words that say what it does.
