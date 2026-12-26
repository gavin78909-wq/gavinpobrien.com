// To add a reel to a project page, give that project a line like  reel: 'DhTV2zjvFF8',  (the code in the Instagram link).
// Without one, the page has no video row.
// shot is optional: a row with one phone screenshot (label, hint, file, description).
// facts is optional: only use it for numbers that were measured.
// The logo on each tile is img/icons/<project>.svg, or the file named in icon. made is the "Built with" list (files in img/logos/).
// toy is the thing people can play with at the top (see toys.js).
// Everything on the project pages lives here. To add a project, copy one block and change the words.
// The closet prompt. Its numbers match the wardrobe repo (src/stylist/engine.js, whatif.js, scripts/press). If a rule changes there, change it here.
const CLOSET_PROMPT = `Build me a website that dresses me from my own clothes. It runs on this computer, and this folder has photos of my clothes, one piece per photo.

I have never coded. Do the work yourself, explain things in plain words, and never tell me to open Terminal or edit a file. First, without asking me anything, save this whole message word for word as PLAN.md in this folder, so nothing gets lost if the chat gets long. Keep a checklist of the stages in PROGRESS.md. If I say "keep going", read both and carry on from there.

RULES
- Never change, move or delete my original photos.
- Use free tools only, and install them inside this folder, with their caches and Python too (UV_CACHE_DIR, UV_PYTHON_INSTALL_DIR, HF_HOME, U2NET_HOME, npm_config_cache).
- Never publish anything, and never send my photos to another service.
- Never invent a logo, pocket, stripe or collar. If a photo doesn't show something, say so.
- Then check what this computer is and what it already has, send me one message, and wait. In it, ask what I wear on weekdays (office, casual or uniform) and if there is anything I never want to wear. List everything you need to install with sizes and about how long it all takes, and ask for one yes to all of it. After I answer, build to the end without more questions.

STAGE 1: THE CATALOG
Look at every photo yourself. iPhone photos are often HEIC, so make JPG copies to look at. If a photo shows two pieces, a person, or half a garment, tell me and carry on with the rest. Save one record per piece in data/closet.json:
- id, name (plain and specific, no two the same), photo, picture
- type: tee, tank, henley, polo, shirt, blouse, sweater, sweatshirt, quarter-zip, hoodie, dress, cardigan, blazer, jacket, vest, coat, jean, chino, trouser, jogger, legging, short, skirt, sneaker, boot, loafer, dress-shoe, heel, flat or sandal
- slot: top, layer (cardigan, blazer, jacket, vest, coat), bottom, shoes or dress
- color as a hex code, and colorFamily: white, cream, beige, tan, brown, burgundy, red, orange, yellow, pink, purple, olive, green, blue, navy, grey, charcoal or black
- pattern (solid, marled, stripe, check, print) and fabric. Say suede or leather when it is.
- warmth from 1 (summer tee) to 5 (winter coat). A sweater is 3.
- formality from 1 (gym) to 5 (suit). A tee or jeans is 2, a polo, chinos or oxford shirt is 3.
- press: one exact sentence on what the photo shows: color, fabric, collar, buttons, zip, pockets, stripes, and any logo and which side it is on.

STAGE 2: THE PICTURES
Also save a small copy of every picture for lists and the calendar. Every piece should end up looking like a freshly steam-pressed store photo on a see-through background, 1024 by 1024 pixels, centered, with the garment filling about 87% of the frame.

Step A, every computer: cut each piece out of its photo with rembg (free, runs here), using its isnet-general-use model. Install it with uv in its own Python 3.12 environment inside this folder, and get uv first if it's missing. With its model it takes about 700 MB. Turn photos upright first. Drop loose specks, but keep both shoes, and fill see-through holes inside shoes. To do that, ask rembg for the mask only and keep the photo's own pixels, or the holes turn black. Look at every cutout next to its photo. If floor, a hanger or a hand is left in, fix it, or tell me which photo to retake.

Step B, only on a Mac with an Apple chip, 16 GB of memory or more and 15 GB of free space: redraw each cutout as a pressed store photo with FLUX.2 klein, a free AI picture model that runs on this Mac. No account, no key, no cost. The model is about 5 GB and its tools are extra.
- Install mflux 0.25.0 with uv in its own Python 3.12 environment. Download the model Runpod/FLUX.2-klein-4B-mflux-4bit from Hugging Face into a folder here.
- Put each cutout on plain white, 1024 by 1024. In Python, load the model once: Flux2KleinEdit from mflux.models.flux2.variants, with model_config=ModelConfig.flux2_klein_4b() from mflux.models.common.config and model_path set to the downloaded folder. For each piece call generate_image with image_paths=[the picture], width and height 1024, num_inference_steps=4, guidance=1.0, seed=7.
- Prompt for clothes: the piece's press sentence, then: "Edit this into a professional online store product photo of only the garment. The garment is empty and freshly steam pressed: smooth, crisp, no wrinkles, no creases, no stains, no lint. Laid flat, straight and symmetrical, seen from directly above, (HOW IT LIES). The whole garment is visible with space around it. No person, no mannequin, no hanger. Keep exactly the same color, fabric texture, neckline, seams, details and proportions. Do not add text, pockets or logos. Soft even studio lighting. Plain light grey background."
- (HOW IT LIES) is "long sleeves straight and neatly at the sides, clean even hem", or "short sleeves flat and even, clean hem", or "both legs straight and parallel, waistband level, fly closed, both leg hems complete and even". Write one in the same style for anything else, such as a skirt or a vest.
- Prompt for shoes: the press sentence, then: "Edit this into a professional online store product photo of only this pair of shoes, freshly cleaned, laces neat, no dirt and no scuffs. Same shoes, same viewing angle, same color, material, stitching and shape. Soft even studio lighting. Plain light grey background. No floor, no text."
- Cut the result out of the grey with rembg again. The AI shifts colors, so pull the brightness and color back toward the original cutout, comparing the middle value of each.
- It takes about a minute a piece. Run it in the background while you build the site, and use the plain cutouts until each one is ready.
- Look at every result next to its cutout. If a collar, pocket, stripe, logo or shape is wrong, make the press sentence sharper and try again, twice at most. If it is still wrong, keep the plain cutout.

On Windows or an older Mac, skip step B, use the cutouts and tell me. Everything else is the same.

STAGE 3: HOW IT PICKS
Write the picker as plain code in one file that every page shares, with tests. No AI model and no key. Use these exact numbers. An outfit is a top, bottoms and shoes, with or without a layer. A dress replaces the top and bottoms. When T is under 62, a sweater or quarter-zip can also go over a button-up shirt (type shirt only). The visible top is the sweater if there is one. Score every possible outfit, starting at 60. 72 or more is a strong outfit. A small closet may have no strong outfits for hot days, and that's fine.

T is the day's temperature for every rule here: (2 x the highest feels-like + the lowest feels-like) / 3, in °F.

Color pairs that work:
6: navy+tan, navy+cream, green+tan, green+brown, brown+cream, pink+navy, burgundy+navy, yellow+navy, orange+navy
5: navy+brown, navy+beige, navy+white, blue+tan, blue+brown, blue+white, blue+beige, blue+burgundy, green+cream, green+white, olive+navy, olive+cream, olive+white, brown+beige, brown+white, black+beige, black+cream, black+white, charcoal+tan, charcoal+cream, charcoal+white, charcoal+pink, charcoal+burgundy, burgundy+tan, burgundy+grey, white+tan, white+pink, red+navy, red+blue, red+white, yellow+blue, orange+blue, purple+grey, purple+charcoal
4: navy+grey, blue+charcoal, blue+cream, blue+green, blue+olive, blue+pink, blue+purple, green+beige, olive+tan, olive+black, olive+brown, olive+charcoal, olive+grey, olive+pink, olive+burgundy, black+grey, black+tan, black+burgundy, black+pink, charcoal+beige, pink+grey, pink+tan, pink+cream, pink+beige, white+grey, cream+tan, cream+grey, grey+tan, red+black, red+grey, red+charcoal, red+cream, red+tan, yellow+grey, yellow+charcoal, yellow+white, orange+white, orange+cream, orange+brown, orange+olive, purple+black, purple+white, purple+cream
3: blue+navy, blue+grey, blue+black, green+black, green+navy, brown+grey, brown+tan, brown+charcoal, brown+burgundy, charcoal+grey, yellow+brown, yellow+olive, purple+navy
2: cream+white
1: beige+tan
Pairs that clash: navy+black -7, brown+black -5.6, burgundy+pink -5.6, green+olive -4.2, red+burgundy -4.2, red+orange -4.2, red+purple -4.2, orange+purple -4.2, navy+charcoal -2.8, yellow+pink -2.8, orange+pink -2.8
Any other pair is 0. Lightness means the L in CIELAB, from 0 to 100. Two pieces in the same color family get -7 if their lightness is less than 9 apart, or 1 if it is more or both are black.
Multiply each pair by: visible top with bottoms 1.4, layer with visible top 0.9, layer with bottoms 0.8, shirt with the sweater over it 0.7, shoes with bottoms 0.9. Sneakers get a flat 1.5 instead.
Visible top and bottoms less than 7 apart in lightness: -5. More than 20 apart: +3. More than three different colors, not counting black, charcoal, grey, white, cream and beige: -6. Two or more pieces with a pattern, not counting solid and marled: -10. A dress gets 11, or 14 with a layer, in place of all top and bottoms points, and its layer and shoes are matched to the dress.

Dress level. Take the average formality of every piece in the outfit. The target is 3.2 for Work, 2.1 for Weekend and 3.5 for Going out. Lose 8 per level away from it. Lose 6 per level that the gap between the dressiest and most casual piece is over 1.5. For Work and Going out, joggers, leggings or shorts lose 18 and a hoodie loses 10. For Work, a tee with no layer loses 6. Joggers, leggings or shorts lose 20 without sneakers, except leggings with boots and shorts with sandals. A blazer loses 25 over a hoodie, sweatshirt or quarter-zip or with joggers, and otherwise gets 4 for Work and Going out. A cardigan loses 22 over a hoodie, quarter-zip, cardigan or a sweater with a shirt. If my weekdays aren't office casual, change the Work target and tell me.

Weather. Warmth needed is (82 - T) / 5.6, kept between 1 and 9. Warmth worn is the top + 0.9 x the sweater over it + 1.3 x the layer. Lose 6 for each point too cold. Lose 5 for each point too warm after the first 0.8. T under 48 with no jacket or coat: -16. T under 38 with a layer of warmth 4 or more: +3. T over 72 with any layer: -14, and leave layers out of the search. Shorts with T under 68: -40, otherwise +5. A dress or skirt with T under 48: -10. Sandals with T under 64 or rain: -30. When rain or snow is 50% likely or more, suede shoes, leather boots and suede or leather jackets lose 60. Leather sneakers and dress shoes don't.

Rotation, used for picking a day but never for counting strong outfits. A piece worn or planned in the last 7 days costs (7 - days ago) x 6 for a top or dress, x 3 for bottoms, x 1.5 for a layer, x 0.8 for shoes. An outfit already used on another planned or worn day loses 8. Save the outfit shown each day, so the plan doesn't shift overnight. Add a random nudge between -4.5 and 4.5 to each piece, made from the date, so a day always gives the same answer.

LOCATION, DATE AND SEASON
- The first time the site opens, ask where I am before anything else: a "Use my location" button that asks the browser, or a box to type a city. Never guess. Today shows the place and lets me change it. Open-Meteo can't turn a position into a town name, so show "Your location" unless I typed a city. After my first yes, refresh the location each time the site opens.
- Round the position to 2 decimals before using it. Weather comes from Open-Meteo, free with no key: api.open-meteo.com for the forecast (daily high, low, feels-like high and low, chance of rain, weather code). Typed cities are looked up at geocoding-api.open-meteo.com. It wants the city name alone, so for "Portland, ME" search Portland and pick the match in Maine. Nothing else about me is sent.
- Use the real date in that place's own time zone, and roll over at midnight if the page is left open. The date decides the weekday, the occasion and the season. Monday to Friday is Work. Weekends, January 1 and December 25 are Weekend, and July 4 in the US. I can change any day.
- For days past the forecast, use what is normal there at that time of year: the average feels-like high and low for that week over the last three years, from archive-api.open-meteo.com. Count those days as dry. Save it so it loads once. This keeps wool out of July, and works south of the equator too. If there is no internet, use the last saved weather and say so. If there is none yet, ask me roughly how warm it is. Show °F or °C, whichever that country uses, but keep the rules in °F.

STAGE 4: THE SWIPES, SO IT LEARNS MY TASTE
The first time I open the site, right after it knows where I am, show me 12 outfits from my own clothes, one at a time, big. Make them different from each other in color, kind of clothes and dress level, across Work, Weekend and Going out, and right for this season.
- Swipe right or tap thumbs up if I like it. Swipe left or tap thumbs down if I don't. The outfit follows my finger or mouse and tilts, with a clear Like or Not for me on it. Arrow keys work too. Add Undo, Skip this one and Finish later.
- After the first 6, choose the rest to test what you are still unsure about.
- At the end, show what you learned in plain words, such as "More of: navy with tan. Less of: hoodies", then open Today. Let me do another round any time.
- Today and Calendar have the same thumbs, and they all teach the same thing. Thumbs down swaps the outfit right away, with Undo.

How it learns, in the same shared file: count thumbs up and down for each piece, for the top and bottoms color pair, and for the layer and top color pair. Each one adds MAX x (up - down) / (up + down + 2) to the score. MAX is 11 for a top, sweater, dress or the main color pair, 8 for bottoms, 7 for a layer, 5 for shoes and the layer color pair. A thumb counts fully for the same occasion and half for the others. The exact outfit gets 4 more after a thumbs up and is never picked again for anything after a thumbs down. Weather still wins: thumbs never help an outfit whose weather points are more than 15 worse than the best one that day. Keep every thumb in data/ratings.json.

STAGE 5: THE PAGES
Use React and Vite, with a small server that saves to files in data/, so nothing is lost when the browser closes. If Node is missing, put it inside this folder. It must stay quick with 100 pieces, so do the slow counting in a background worker. Pages, in this order:
1. Today: the date, the weather, Work / Weekend / Going out, the outfit laid out big, a list of the pieces with a small picture and a lock to keep each one, one or two plain reasons, Wear this, Show another, a heart to save it, the thumbs, and the week ahead. Below that, what my thumbs have taught it.
2. Calendar: five weeks of outfits, Sunday first, starting with this week's Sunday. Days before today are empty unless I wore something. The title counts the days from today on and the different outfits in them, such as "29 days. 29 outfits." A small closet will repeat some, and that's fine. Tap a day to see it large, swap it, pin it or mark it worn. A Play button runs through the days. A switch between "Picked for me" and "Steve Jobs mode", which turns every day into the same black mock turtleneck, blue jeans and grey sneakers. Draw those three yourself as simple SVG pictures. In that mode the title is "35 days. One outfit."
3. Closet: every piece in a grid with filters. Tap one to see its best outfits, and let me fix its name, color, type, warmth and dressiness. Flag pieces that get picked less than about 6 days in a normal year.
4. Looks: up to 20 good outfits with a short name and a one-line note each. Filters for Work, Weekend, Going out and Saved.
5. Pack: a city, dates, time off or work trip, and Fresh tops, Pack light or Laundry there. It finds the fewest pieces that still give a good outfit every day. Days each piece can be worn with Fresh tops: tees, polos and shirts 1, sweaters, quarter-zips, hoodies, shorts and joggers 2, dresses 2, trousers, chinos and skirts 3, jeans 4. Pack light: 2, 3, 3, 5 and 6. Laundry there is Fresh tops with a wash every 7 days. Layers and shoes have no limit. If I don't own enough for the trip, loosen the limits and say so.
6. Missing: the pictures of my clothes stacked in columns by color, with a dashed empty box and a red 0 where I own none, then the 5 pieces to buy in order, each counted on its own, one of each kind, with a drawing or color swatch, how many new strong outfits each adds, and which of my pieces it goes with. Leave out what I already own in that kind and color. End with 3 tips for wearing what I have.
7. What if: pick any kind of clothing and a color, and see a huge number such as "+311 new outfits" on a big color panel with a simple picture of the piece in that color, how many strong outfits I have now and would have, and bars comparing its colors. Count the strong outfits that need the new piece, tops also worn as the sweater over a shirt, added up over eight test days without counting an outfit twice: T of 32 work, 32 weekend, 45 out, 58 work, 58 weekend, 66 out, 78 work, 78 weekend. No taste points and no rain here. Missing uses the same count. My number depends on what I own, so don't expect 311. The kinds, as warmth/formality and the colors to offer:
- oxford shirt 2/3: white cream tan pink burgundy olive green blue navy grey black
- Chelsea boots 2/4: tan brown burgundy black
- chinos 2/3: cream beige tan brown burgundy olive green navy grey charcoal black
- jeans 2/2, or 3 for formality in navy, charcoal and black: white cream brown blue navy grey charcoal black
- wool trousers 3/4: cream beige tan brown olive navy grey charcoal black
- crew sweater 3/3, quarter-zip 3/3, polo 1/3, tee 1/2, hoodie 3/1: white cream beige brown burgundy pink olive green blue navy grey charcoal black
- wool coat 4/4: cream tan brown olive navy grey charcoal black
- light jacket 2/2, cardigan 3/3, blazer 2/5: cream beige brown burgundy olive green blue navy grey charcoal black, and tan except for the cardigan
- shorts 1/2: white beige tan olive green blue navy grey black
- If I own dresses, skirts, heels or flats, add those kinds with sensible numbers.
Colors to use: white #f1efe8, cream #ebe3cd, beige #cbbda8, tan #b98f5c, brown #6b4a3f, burgundy #6d2433, pink #c08197, olive #6b6a4a, green #2c473d, blue #5f7fa3, navy #1f2d47, grey #8f8f92, charcoal #46464a, black #17171a.

THE LOOK
Like a clothing store's catalog, not a dashboard. My original is at https://gavin78909-wq.github.io/closet/ so open it if you can, and match its layout. Page #f4f0e8, text #191919, font Instrument Sans, weight 600 headlines set big and tight, thin lines. Buttons and filters are pills: solid black when chosen or for the main action, outlined for the rest. No gradients, no emoji, no cards. An outfit is laid out like clothes on a bed: layer top left, top at the top right, bottoms under it, shoes bottom left, each big and nearly touching, with a soft shadow. With no layer, the sweater takes the top left if there is a shirt, and otherwise the top does. With a layer, sweater and shirt, put those three in a row across the top. A dress takes the whole right side. No boxes around the clothes. Behind it is one warm flat color picked to flatter the outer piece: black #d99a7c, navy #e2b26f, blue #e8bd85, brown #a8c0c6, tan #9fb9c4, green #e6b79c, olive #e3b58b, charcoal #d9a98a, grey #c3cb98, cream #96b0a2, beige #9db4ab, white #8fb0c4, pink or yellow #a9bccb, burgundy or red #c9cfae, orange #a8c0c6, purple #c3cb98. On a computer, Today is the outfit on the left and the words on the right. At phone width, use one column with a bar of icon tabs at the bottom: Today, Calendar, Closet, What if and More.

STAGE 6: CHECK IT AND HAND IT OVER
- Run the tests. Then open the site yourself, at computer and phone size, and use every page: do the swipes, check that thumbs change later picks, check a hot, a freezing and a rainy day, reload and check that everything was saved. Fix what is wrong before you tell me it's done.
- Put a "My Closet" file on my Desktop that starts the site and opens it when I double-click (My Closet.command on a Mac, My Closet.bat on Windows). Tell me a plain text window opens with it, and that it has to stay open while I use the site.
- Write CLAUDE.md in this folder so any new chat here knows how it works, and understands "import my clothes" for new photos (stages 1 and 2 for the new ones only), "what should I wear?" and "back up my closet".
- Then open the site for me, and tell me what works, which photos to retake and anything you had to guess.`;
const PROJECTS = {
  gym: {
    title: 'Am I\u00a0getting stronger?',
    name: 'Progressive Overload',
    icon: 'progressive-overload.webp',
    toy: 'gym',
    made: [['Claude Code', 'claude.svg'], ['Replit', 'replit.svg'], ['GitHub', 'github.svg']],
    intro: 'I lift, and I got tired of doing the math. So I built an iPhone app that takes your last set and tells you what to hit next time. It\'s free, with no paywall and no subscription.',
    store: 'https://apps.apple.com/app/apple-store/id6759585621?pt=128583208&amp;ct=website&amp;mt=8',
    screens: [['app-log.webp', 'Logging sets of squats in the app'], ['app-climb.webp', 'A chart of an estimated bench press max going up'], ['app-stack.webp', 'A strength score with bench press and squat levels']],
    credit: 'App Store and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries.',
    more: [['Follow the app on Instagram', 'https://www.instagram.com/progressiveoverload_app/']],
  },
  closet: {
    title: 'What should I wear?',
    name: 'My closet',
    toy: 'closet',
    made: [['Claude Code', 'claude.svg'], ['GitHub', 'github.svg']],
    intro: 'I didn\'t want to think about clothes every morning. So I photographed 43 pieces I own, and now Claude picks my outfit from the weather and the day.',
    link: ['Open my closet', 'https://gavin78909-wq.github.io/closet/'],
    facts: [['29 min', 'from first message to all 43 on a working site'], ['+311', 'new strong outfits from one white oxford shirt, by its own rules']],
    need: 'This is a starter prompt based on how my closet works, not my exact messages. You need a computer, your phone camera and a paid monthly Claude plan that includes Claude Code. No coding, and the tools it uses are free. On a Mac with an Apple chip (M1 or newer) and 16 GB of memory, a free AI also redraws your clothes as steam-pressed store photos. Other computers get clean cutouts of your real photos.',
    steps: [
      ['Photograph your clothes', 'One piece per photo, off the hanger, laid flat with the front showing. Use daylight and a plain floor or bed that isn\'t the same color as the clothes. Start with 10 to 20: some tops, some pants, a jacket and shoes. On your computer, make a folder called My Closet in your home folder and put the photos in it.', ''],
      ['Open the folder in Claude', 'Do this on the computer. Install the <a href="https://claude.com/download">Claude app</a>, sign in and click Code at the top. Under the message box, pick Local, then Open folder, and choose My Closet.', ''],
      ['Paste the prompt', 'It\'s long because it has my closet\'s outfit rules, pages and picture settings in it. Just copy it all. Claude asks two quick questions and for one yes to install the free tools, and your computer may ask you to allow a few things. A test with 20 photos took about 25 minutes, not counting the store photos, which add a big download and about a minute a piece.', CLOSET_PROMPT],
      ['If it stops', 'Long builds can hit your plan\'s limit. Wait until it resets, then paste this in the same chat. It saved the plan in your folder, so nothing is lost.', 'Keep going. Read PLAN.md and PROGRESS.md in this folder and carry on from where you stopped.'],
      ['Teach it your taste', 'When it\'s done, your closet opens. Tell it where you are, so it knows the weather. Then swipe through 12 outfits: right if you like it, left if you don\'t. The thumbs on every outfit keep teaching it. To add clothes later, put new photos in the folder and paste this.', 'Import my clothes.'],
      ['Share it, if you want to', 'It runs on your computer, not your phone, until you do this. You will probably need a free account somewhere, such as GitHub.', 'I want to share a view-only copy of my closet online for free, so I can also open it on my phone. Before you publish anything, list exactly what other people would be able to see. Leave out sizes, my location, what I wore, my ratings, my original photos and notes about condition. Wait for me to say yes.'],
    ],
    wrong: ['The image tool ran out of free credits after four pieces. The other 39 were done with a free AI model running on my Mac.', 'It described a check shirt wrong and drew the wrong collar. Always compare the picture to the real thing.', 'A hoodie grew a pocket it does not have.', 'The first calendar repeated outfits 26 times in 32 days.'],
    credit: 'The first version started from an open source project by tandpfun: <a href="https://github.com/tandpfun/wardrobe">github.com/tandpfun/wardrobe</a>.',
  },
  training: {
    title: 'Train hard or take it easy?',
    name: 'My training dashboard',
    toy: 'training',
    made: [['Claude Code', 'claude.svg'], ['GitHub', 'github.svg'], ['Vercel', 'vercel.svg']],
    intro: 'I do ultramarathons and Ironman 70.3s, and my numbers were spread over different apps. Now one page tells me how hard to go today.',
    link: ['Try it with sample data', 'https://train-or-rest.vercel.app/?sample'],
    shot: ['See my page', 'One day in December, on my phone', 'today.jpg', 'My training page on a phone. The readiness score is 84 out of 100 and it says Push.'],
    reel: 'DhMP3jzNiBg',
    need: 'You need a Garmin watch, a computer, a free GitHub account and a paid monthly Claude plan that includes Claude Code. No coding.',
    steps: [
      ['Copy my template', 'This builds a fuller version of my page, and <a href="https://gavin78909-wq.github.io/athlete-dashboard/">this is how it looks</a>. GitHub is a free site that stores project files. Open <a href="https://github.com/gavin78909-wq/athlete-dashboard">my template</a>, choose Use this template, then Create a new repository. Pick Private.', ''],
      ['Hand it to Claude', 'Go to claude.ai/code, connect GitHub, choose the copy you just made, and paste this.', 'Set up my training dashboard. Follow CLAUDE.md.'],
      ['Answer its questions', 'It asks about your time zone, your goal race, how much you run and how many days you can train. Not sure? Say so and it picks something sensible.', 'I do not have a race yet. I want general fitness and I can train [NUMBER] days a week. What do you recommend?'],
      ['Connect your watch', 'Claude shows you where to make a Garmin key, which is a long password for your own data. Save it only in the settings box Claude links to. Never paste it in the chat. If Claude asks to connect to Garmin\'s website, say yes.', ''],
      ['Make it yours', 'When it is done you get a private link. After that, just ask for changes.', 'I signed up for a new race: [NAME] on [DATE], [DISTANCE]. Update my plan, and tell me which weeks changed.'],
    ],
    wrong: ['On my phone, the menu covered the top of every screen.', 'The daily refresh stopped one morning because it had lost access to my lifting app.', 'My own Garmin key only works for me. Letting other people sign in needs a separate approval.'],
    credit: 'The numbers on my phone screen are my own, from December 2026. The page you can try uses sample data. Not affiliated with Garmin.',
  },
  pint: {
    title: 'Where can I get a\u00a0$5\u00a0beer?',
    name: 'Five Dollar Pint',
    note: '(NYC\u00a0only)',
    toy: 'pint',
    made: [['Claude Code', 'claude.svg'], ['Expo', 'expo.svg'], ['GitHub', 'github.svg']],
    intro: 'Going out in New York is expensive, and the cheap spots are buried in old lists. So I made an iPhone app that puts them on one map, with a source for every price.',
    soon: 'Apple is reviewing it now, so it isn\'t in the App Store yet.',
    facts: [['677', 'places in the data'], ['553', 'with a beer at $5 or less or a cocktail at $10 or less'], ['11 days', 'from the first line of code to first sending it to Apple']],
    need: 'These are starter prompts based on how my app was made, not my exact messages. You need a computer, a phone and a paid monthly Claude plan that includes Claude Code. Trying it on your own phone is free. Putting an app on the App Store needs an Apple developer account, which is $99 a year.',
    steps: [
      ['Pick your own map', 'Copying mine is less fun than making yours. Free pickup courts, quiet coffee shops, good public bathrooms. Pick something you already hunt for.', ''],
      ['Collect the places first', 'Install the <a href="https://claude.com/download">Claude app</a> on your computer, sign in and click Code at the top. Choose a new empty folder, then paste this. The list matters more than the app.', 'I want to make a map app of [WHAT] in [CITY]. Before any app, build the list.\n\nFind 30 places. For each one save the name, address, the detail that matters, the web page you found it on, and today\'s date as the last checked date. Skip anything you cannot find a source for. Never guess a price or an hour.'],
      ['Build the first version', 'Expo is a free tool for building phone apps. Its free Expo Go app opens yours on your own phone while you build it.', 'Now build a phone app with Expo that shows these places on a map with a list underneath. I have never coded, so do the setup for me and explain any step I have to do.\n\nTapping a pin opens the place with its details, its source and when it was last checked. Add a filter for what is open right now. Then help me open it on my own phone.'],
      ['Keep it honest', 'Prices change. This is what makes people trust it. Your computer has to be on for a daily check, unless you ask Claude to run it online.', 'Set up a daily check that opens each place\'s source page and flags anything that looks different. It must never change a price or an hour by itself. Give me a short list to review.'],
    ],
    wrong: ['It started as a map of happy hours, free museums and cheap eats. It got better when it only did cheap drinks.', 'Apple asked for more information and a recording from a real iPhone.', 'The first full check flagged 44 places. I kept 37 as they were, fixed two and removed two. Three could not be confirmed.'],
    more: [['Get help with the app', '/support/']],
    credit: 'For adults 21 and older. Please drink responsibly.',
  },
};
// The prompt guides on the home page: which project, and what you end up with.
const GUIDES = [['closet', 'A closet that picks your outfit'], ['training', 'A training dashboard from your Garmin'], ['pint', 'A map app of your favorite spots']];
// Reels on the home page: the code from the Instagram link, and a short title.
const REELS = [['DhTV2zjvFF8', 'My laptop lasted one day'], ['DhMP3jzNiBg', 'My training dashboard'], ['DhJTEu8MypS', 'Know if you got stronger']];
