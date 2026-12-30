// To add a reel to a project page, give that project a line like  reel: 'DhTV2zjvFF8',  (the code in the Instagram link).
// Without one, the page has no video row.
// shot is optional: a row with one phone screenshot (label, hint, file, description).
// facts is optional: only use it for numbers that were measured.
// lead is optional: a main button that opens the guide, for pages where most people come to build. The link becomes the second button.
// watch is optional: the small line under Watch the video.
// guide is optional: the name of the prompts row, when the prompts build something other than the app on the page.
// The logo on each tile is img/icons/<project>.svg, or the file named in icon. made is the "Built with" list (files in img/logos/).
// toy is the thing people can play with at the top (see toys.js).
// Everything on the project pages lives here. To add a project, copy one block and change the words.
// The closet prompt. Its numbers match the wardrobe repo (src/stylist/engine.js, whatif.js, scripts/press). If a rule changes there, change it here.
const CLOSET_PROMPT = `Build me a website that dresses me from my own clothes. It runs on this computer, in this folder. Photos of my clothes are in my Google Drive, in a folder called My Closet, one piece per photo.

I have never coded. Do the work yourself, explain things in plain words, and never tell me to open Terminal or edit a file. First, without asking me anything, save this whole message word for word as PLAN.md in this folder, so nothing gets lost if the chat gets long. Keep a checklist of the stages in PROGRESS.md. If I say "keep going", read both and carry on from there.

RULES
- Never change, move, share or delete my original photos, here or in Google Drive.
- Use free tools only, and install them inside this folder, with their caches and Python too (UV_CACHE_DIR, UV_PYTHON_INSTALL_DIR, HF_HOME, U2NET_HOME, npm_config_cache).
- Never publish anything, and never send my photos to another service.
- Never invent a logo, pocket, stripe or collar. If a photo doesn't show something, say so.
- Then check what this computer is and what it already has, send me one message, and wait. In it, ask what I wear on weekdays (office, casual or uniform) and if there is anything I never want to wear. List everything you need to install with sizes and about how long it all takes, and ask for one yes to all of it. After I answer, build to the end without more questions.

GET MY PHOTOS
Do this right after you save PLAN.md, before you ask me anything else.
- If this folder already has photos of clothes in it, use those and skip the rest of this part.
- Otherwise use the Google Drive connector. Find the folder called My Closet, list everything in it, page after page until there is no more, and download every photo at full size into a folder here called photos, with the same names. The download tool saves each file on this computer, so copy that saved file. Never type out what is in it.
- If Google Drive isn't connected, tell me exactly where to click in the Claude app to connect it, then wait until I say done. If the download tool can't be used, tell me how to download the folder from drive.google.com and drop it in here.
- If there are two folders with that name, or none, ask me which one to use.
- Check that you have as many photos as the Drive folder does and that every one opens. Tell me the number.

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

Step B, only on a Mac with an Apple chip, macOS 14 or newer, 16 GB of memory or more and 15 GB of free space: redraw each cutout as a pressed store photo with FLUX.2 klein, a free AI picture model that runs on this Mac. No account, no key, no cost. The model is about 5 GB and its tools are extra.
- Install mflux 0.25.0 with uv in its own Python 3.12 environment. Download the model Runpod/FLUX.2-klein-4B-mflux-4bit from Hugging Face into a folder here.
- Put each cutout on plain white, 1024 by 1024. In Python, load the model once: Flux2KleinEdit from mflux.models.flux2.variants, with model_config=ModelConfig.flux2_klein_4b() from mflux.models.common.config and model_path set to the downloaded folder. For each piece call generate_image with image_paths=[the picture], width and height 1024, num_inference_steps=4, guidance=1.0, seed=7.
- Prompt for clothes: the piece's press sentence, then: "Edit this into a professional online store product photo of only the garment. The garment is empty and freshly steam pressed: smooth, crisp, no wrinkles, no creases, no stains, no lint. Laid flat, straight and symmetrical, seen from directly above, (HOW IT LIES). The whole garment is visible with space around it. No person, no mannequin, no hanger. Keep exactly the same color, fabric texture, neckline, seams, details and proportions. Do not add text, pockets or logos. Soft even studio lighting. Plain light grey background."
- (HOW IT LIES) is "long sleeves straight and neatly at the sides, clean even hem", or "short sleeves flat and even, clean hem", or "both legs straight and parallel, waistband level, fly closed, both leg hems complete and even". Write one in the same style for anything else, such as a skirt or a vest.
- Prompt for shoes: the press sentence, then: "Edit this into a professional online store product photo of only this pair of shoes, freshly cleaned, laces neat, no dirt and no scuffs. Same shoes, same viewing angle, same color, material, stitching and shape. Soft even studio lighting. Plain light grey background. No floor, no text."
- Cut the result out of the grey with rembg again. The AI shifts colors, so pull the brightness and color back toward the original cutout, comparing the middle value of each.
- It takes about a minute a piece. Run it in the background while you build the site, and use the plain cutouts until each one is ready.
- Look at every result next to its cutout. If a collar, pocket, stripe, logo or shape is wrong, make the press sentence sharper and try again, twice at most. If it is still wrong, keep the plain cutout.

On Windows or an older Mac, or if these tools won't install, skip step B, use the cutouts and tell me. Everything else is the same.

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

Dress level. Take the average formality of every piece in the outfit. The target is 3.2 for Work, 2.1 for Weekend and 3.5 for Going out. Lose 8 per level away from it. Lose 6 per level that the gap between the dressiest and most casual piece is over 1.5. For Work and Going out, joggers, leggings or shorts lose 18 and a hoodie loses 10. For Work, a tee with no layer loses 6. Joggers, leggings or shorts lose 20 without sneakers, except leggings with boots and shorts with sandals. A blazer loses 25 over a hoodie, sweatshirt or quarter-zip or with joggers, and otherwise gets 4 for Work and Going out. A vest loses 6 over a top of warmth 1. A cardigan loses 22 over a hoodie, quarter-zip, cardigan or a sweater with a shirt. If my weekdays aren't office casual, change the Work target and tell me.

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
- Write CLAUDE.md in this folder so any new chat here knows how it works, and understands "import my clothes" for new photos (get the ones in the Google Drive folder that aren't here yet, then stages 1 and 2 for those only), "what should I wear?" and "back up my closet".
- Then open the site for me, and tell me what works, which photos to retake and anything you had to guess.`;
// The Instagram DM prompt. It describes how my own script works (AIS-OS repo, scripts/instagram-replies).
const DM_PROMPT = `Build me a free replacement for ManyChat that runs on my own computer. I can't code, so explain things simply and do as much as you can yourself.

What it does: when someone comments my word on any of my Instagram posts, it sends them one DM with my link, then leaves a short reply under their comment.

First ask me for: my Instagram username, my second account's username for testing, my word, my link, the DM text, the short reply, and whether I'm on Mac or Windows.

Rules:
- Use only Instagram's official API. Never ask for my Instagram password and never automate the website or app.
- A plain Python script that checks for new comments every minute. No AI while it runs and no paid services.
- One DM per person per post. Save each send before it happens. If it's unclear whether a DM went out, don't send it again.
- Only answer comments made after I turn it on. Skip my own comments. Don't miss my word when it's a reply under someone else's older comment.
- Stop at 200 DMs an hour.
- Keep the key in my computer's password store. Never put it in a file, a log or this chat.
- Start in a practice mode that sends nothing. Then a test mode that only answers my second account. Go live only when I say so.
- Give me commands for status, pause and resume.
- Make it start by itself when I log in. Keep it out of Desktop, Documents and Downloads, because a Mac can block background programs there.

Test it against a pretend Instagram first. Don't contact the real Instagram at all until those tests pass and I say I'm ready.

Then walk me through Meta's setup one click at a time. Check Meta's current docs first, because the screens change. I need a creator or business account, a Meta developer app with the Instagram use case, and a key that can read my posts and comments, reply, and send messages. It's only for my own account.

Before going live, remind me to turn off ManyChat or any other auto-reply, so nobody gets two DMs. Then have me comment from a second account and check that the DM arrived.`;
// The launch video prompt. It comes from how the Orbit film was made, plus a test film for Progressive Overload on December 30, 2026.
const FILM_PROMPT = `Make me a launch video for my app, like the ones big tech companies put out: 3D, fast, polished, no voiceover. You'll build it as code. Make a 3D web page that can draw any moment of the film, take a picture of every frame, and join the pictures into a video. I can't code, so do all of it yourself and explain things in plain words.

START HERE
Look at everything in this folder: real screenshots of my app, maybe screen recordings of it, my logo, and maybe a video whose style I like (called style). If there is one, pull frames from it and work out what makes it good: how long each shot lasts, how things move, how few words it uses. Copy its energy, never its words, logo or pictures.
Then send me one message and wait. Ask me:
- what the app is called, who it's for, and the one thing it does for them
- the last line of the video, such as "Free on the App Store"
- tall for Instagram, wide for a computer or YouTube, or both
In the same message, list the free tools you need to install in this folder, with sizes, and ask for one yes.

RULES
- Only real screens. Never invent a screen, a number, a feature or a review. If a screenshot doesn't fit the story, ask me for a better one.
- If a screenshot shows a real name, email, location or anything private, stop and tell me.
- Use no other company's logo unless I put it in this folder.
- Free tools only. Never post or upload anything.
- Save this message as PLAN.md and keep a checklist in PROGRESS.md, so you can carry on if the chat stops.

STAGE 1: THE STORY
Write a shot list for 20 to 30 seconds, 6 to 9 shots. For each one: the time, the words, which screen, what moves, and how it turns into the next shot.
- The first 2 seconds show a problem people know or the best thing the app does. Something is already moving. By 5 seconds, a stranger knows what the app is for.
- Say what each feature does for the person, not what it's called. "Know when to push", not "Charts". If people can already get it somewhere else, say what is better here.
- Five words on screen at most, and one place to look at a time.
- Quick but not frantic. Every line stays up long enough to read twice.
- My app's logo and name come last.
- Put the big moments on a 120 beats a minute grid (a beat every half second), so a song will fit later.
Show me the list as a table and wait for my yes.

STAGE 2: THE LOOK
- Turn my logo into the world of the film. Take its shape and colors, make them solid 3D objects, and use them everywhere: something to fly through, something that spins behind the phone, something that comes together as the logo at the end.
- Put my full screens on a 3D phone with a metal edge, round corners and a band of light that slides over the glass. If I gave you screen recordings, play them on the phone, so it looks used and not frozen. Cut single cards and numbers out of my screenshots and float them in front.
- A dark background with slow color in it, my app's own font or one bold clean one, and soft reflections on the 3D objects.
- Build the shots as places in one 3D space, and fly the camera between them so it feels like a single take. One move carries each shot into the next: fly through the ring, dive into the screen, turn the phone into the next object. No slides, no fades to black.
- Everything starts fast and lands softly. Nothing moves at one steady speed and nothing stands completely still.

STAGE 3: BUILD IT
- Use three.js, with one function that draws the exact picture for any second. No clocks and no unseeded randomness, so the same second always looks the same.
- Take the pictures with Playwright and Chromium, and join them with FFmpeg (the ffmpeg-static package). 30 frames a second, H.264, yuv420p, 1080 by 1920 for tall and 1920 by 1080 for wide. Lay out tall and wide separately. Don't crop one to make the other.
- Motion blur makes it look expensive. Draw each frame as the average of at least 8 moments spread over about 60% of the frame's time, and more when the camera moves fast, or you'll see separate copies.
- A number that counts up changes once per frame, never inside the blur, or it smears.
- Put a soft glow on the brightest reflections only. Words never glow.
- Nothing bright passes behind words.
- In tall, keep words and logos out of the top 15%, the bottom 35% and the outer 10% on each side, where Instagram puts its buttons.
Before any full render, draw one still from every shot, look at each one and fix what you see. It saves a lot of waiting. Then make the first 9 seconds at full quality, check it with the list in stage 5, open it for me and wait for my notes before you build the rest.

STAGE 4: THE SOUND
Make the sound effects yourself in code, from noise and simple tones, so there is nothing to license: a whoosh on camera moves, a low hit when something lands, soft ticks while a number counts, a rise before the logo. Line each one up with the exact frame. Keep them quiet and leave out cheap dings. No music, because I'll add a song.

STAGE 5: CHECK YOUR OWN WORK
Do this on the finished video file, every time, before you show me. Pull two frames a second into one picture and look at it. Then look at every shot with words at full size. Fix anything on this list and check again:
- words that are blurry, cut off, misspelled, too small, or covering each other or the phone
- something bright or busy behind words
- a card that hides the part of the screen that matters
- a stretched phone, a fuzzy screenshot, or a picture that is out of focus
- a jump in brightness where one shot turns into the next
- an empty frame, a flash that hurts, or a first frame that is black
- a shot that sits still, or one that's gone before you can read it
Tell me what you found and fixed.

HAND IT OVER
Save launch-tall.mp4 and launch-wide.mp4 in this folder, plus one good still for the cover. Write NOTES.md so a new chat can change a word, a color or a shot without starting over. Then open the video for me.`;
const PROJECTS = {
  gym: {
    title: 'Am I\u00a0getting stronger?',
    name: 'Progressive Overload',
    icon: 'progressive-overload.webp',
    toy: 'gym',
    made: [['Claude Code', 'claude.svg'], ['Replit', 'replit.svg'], ['GitHub', 'github.svg']],
    intro: 'I lift, and I got tired of doing the math. So I built an iPhone app that takes your last set and tells you what to hit next time. It\'s free, with no paywall and no subscription.',
    store: 'https://apps.apple.com/app/apple-store/id6759585621?pt=128583208&amp;ct=website&amp;mt=8',
    screens: [['app-today.webp', 'Leg day in the app: the muscles that are ready, and what to lift for each exercise'], ['app-log.webp', 'Logging sets of squats, with the goal above them'], ['app-exercises.webp', 'The exercise list, with a 3D figure for each lift']],
    credit: 'App Store and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries.',
    more: [['Test new versions first', '#testers'], ['Follow the app on Instagram', 'https://www.instagram.com/progressiveoverload_app/']],
  },
  closet: {
    title: 'What should I wear?',
    name: 'My closet',
    toy: 'closet',
    icon: 'closet.webp',
    made: [['Claude Code', 'claude.svg'], ['GitHub', 'github.svg']],
    intro: 'I didn\'t want to think about clothes every morning. So I photographed 43 pieces I own, and now Claude picks my outfit from the weather and the day.',
    link: ['Open my closet', 'https://gavin78909-wq.github.io/closet/'],
    lead: 'Build your own',
    reel: 'DhiuKabBcit',
    watch: 'How to build your own, on Instagram',
    facts: [['29 min', 'from first message to all 43 on a working site'], ['+311', 'new strong outfits from one white oxford shirt, by its own rules']],
    need: 'This is a starter prompt based on how my closet works, not my exact messages. You need a computer, your phone camera, a free Google account and a paid monthly Claude plan that includes Claude Code. No coding. The prompt has Claude install free software that turns your photos into clean store pictures. On a Mac with an Apple chip (M1 or newer), macOS 14 or newer and 16 GB of memory, a free AI also redraws your clothes as steam-pressed store photos. Other computers get clean cutouts of your real photos.',
    steps: [
      ['Photograph your clothes', 'One piece per photo, off the hanger, laid flat with the front showing. Use daylight and a plain floor or bed that isn\'t the same color as the clothes. Start with 10 to 20: some tops, some pants, a jacket and shoes.', ''],
      ['Upload them to Google Drive', 'In the Google Drive app on your phone, tap the plus and make a folder called My Closet. Open it, tap the plus again, choose Upload, and pick your photos. Keep the folder private. You don\'t need to share it.', ''],
      ['Give Claude access', 'Do this on the computer. Install the <a href="https://claude.com/download">Claude app</a> and sign in. Then open <a href="https://claude.com/connectors/google-drive">Google Drive for Claude</a>, click Add to Claude, and sign in with the same Google account.', ''],
      ['Open Claude Code', 'In the Claude app, click Code at the top. Under the message box, pick Local, then Open folder. Make a new empty folder called My Closet and choose it. Your closet gets built in there.', ''],
      ['Paste the prompt', 'It\'s long because it has my closet\'s outfit rules, pages and picture settings in it. Just copy it all. Claude gets your photos from Google Drive, asks two quick questions and wants one yes to install the free tools, and your computer may ask you to allow a few things. A test with 20 photos took about 25 minutes, not counting the store photos, which add a big download and about a minute a piece.', CLOSET_PROMPT],
      ['If it stops', 'Long builds can hit your plan\'s limit. Wait until it resets, then paste this in the same chat. It saved the plan in your folder, so nothing is lost.', 'Keep going. Read PLAN.md and PROGRESS.md in this folder and carry on from where you stopped.'],
      ['Teach it your taste', 'When it\'s done, your closet opens. Tell it where you are, so it knows the weather. Then swipe through 12 outfits: right if you like it, left if you don\'t. The thumbs on every outfit keep teaching it. To add clothes later, put new photos in the Google Drive folder and paste this.', 'Import my clothes.'],
      ['Share it, if you want to', 'It runs on your computer, not your phone, until you do this. You will probably need a free account somewhere, such as GitHub.', 'I want to share a view-only copy of my closet online for free, so I can also open it on my phone. Before you publish anything, list exactly what other people would be able to see. Leave out sizes, my location, what I wore, my ratings, my original photos and notes about condition. Wait for me to say yes.'],
    ],
    wrong: ['The image tool ran out of free credits after four pieces. The other 39 were done with a free AI model running on my Mac.', 'It described a check shirt wrong and drew the wrong collar. Always compare the picture to the real thing.', 'A hoodie grew a pocket it does not have.', 'The first calendar repeated outfits 26 times in 32 days.'],
    more: [['Test Laid Out, my iPhone closet app', '#testers']],
    credit: 'The first version started from an open source project by tandpfun: <a href="https://github.com/tandpfun/wardrobe">github.com/tandpfun/wardrobe</a>.',
  },
  training: {
    title: 'Train hard or take it easy?',
    name: 'Orbit',
    icon: 'orbit.webp',
    toy: 'training',
    made: [['Claude Code', 'claude.svg'], ['GitHub', 'github.svg']],
    intro: 'I do ultramarathons and Ironman 70.3s, and my numbers were spread over different apps. So I built an iPhone app that puts them on one screen and tells you how hard to go today. It\'s free, and works with any watch or ring that syncs to Apple Health.',
    store: 'https://apps.apple.com/app/apple-store/id6850057753?pt=128583208&amp;ct=website&amp;mt=8',
    screens: [['orbit-today.webp', 'The Today screen with sample data: readiness 87 out of 100, Ready'], ['orbit-train.webp', 'A week of training in the app, with four of six sessions done'], ['orbit-health.webp', 'Sleep and heart rate variability charts in the app']],
    reel: 'DhMP3jzNiBg',
    watch: 'The dashboard Orbit started as',
    guide: 'Build your own dashboard',
    need: 'Orbit started as a web page of my own Garmin numbers. These steps build that page for you, not the app. You need a Garmin watch, a computer, a free GitHub account and a paid monthly Claude plan that includes Claude Code. No coding. You get the same page I use, filled with your own numbers. The lifting cards need an app Claude can read, and my page also has a street map behind the route, which I left out of yours for privacy.',
    steps: [
      ['Copy my template', 'This is the page I use, without my data. <a href="https://gavin78909-wq.github.io/athlete-dashboard/demo/">Here it is with made-up numbers</a>. GitHub is a free site that stores project files. Open <a href="https://github.com/gavin78909-wq/athlete-dashboard">my template</a>, choose Use this template, then Create a new repository. Pick Private.', ''],
      ['Hand it to Claude', 'Go to claude.ai/code, connect GitHub, choose the copy you just made, and paste this.', 'Set up my training dashboard. Follow CLAUDE.md.'],
      ['Answer its questions', 'It asks for your first name, time zone, goal race, how much you run and how many days you can train. Not sure? Say so and it picks something sensible.', 'I do not have a race yet. I want general fitness and I can train [NUMBER] days a week. What do you recommend?'],
      ['Connect your watch', 'Claude shows you where to make a Garmin key, which is a long password for your own data. If Garmin asks how long the key should last, pick a year. Save it only in the settings box Claude links to. Never paste it in the chat. If Claude asks to connect to Garmin\'s website, say yes.', ''],
      ['Make it yours', 'When it is done you get a private link, and it updates every morning. If your watch is new, it needs about 30 nights to learn what is normal for you. After that, just ask for changes.', 'I signed up for a new race: [NAME] on [DATE], [DISTANCE]. Update my plan, and tell me which weeks changed.'],
    ],
    more: [['Test new versions first', '#testers']],
    credit: 'The app screens show sample data. Orbit is a training aid, not a medical device. App Store and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries. Not affiliated with Garmin.',
  },
  pint: {
    title: 'Where can I get a\u00a0$5\u00a0beer?',
    name: 'Five Dollar Pint',
    note: '(NYC\u00a0only)',
    icon: 'pint.webp',
    toy: 'pint',
    made: [['Claude Code', 'claude.svg'], ['Expo', 'expo.svg'], ['GitHub', 'github.svg']],
    intro: 'Going out in New York is expensive, and the cheap spots are buried in old lists. So I made an iPhone app that puts them on one map, with a source for every price.',
    soon: 'Apple is reviewing it now, so it isn\'t in the App Store yet.',
    facts: [['611', 'places on the map, each with a beer at $5 or less or a cocktail or mixed drink at $10 or less'], ['11 days', 'from the first line of code to first sending it to Apple']],
    need: 'These prompts build an app that works like mine, for your city. They were written from my finished app and are not my exact messages. My list of New York places is not included, so Claude builds yours first. You need a computer, a phone and a paid monthly Claude plan that includes Claude Code. Trying it on your own phone is free, but an iPhone needs a free Expo account. Putting an app on the App Store needs an Apple developer account, which is $99 a year.',
    steps: [
      ['Build your list of bars', 'Install the <a href="https://claude.com/download">Claude app</a> on your computer, sign in and click Code at the top. Choose a new empty folder, then paste this with your city in it. The list matters more than the app, and it takes the longest. Not into drinks? Look at the last step first.', 'I want to make a phone app like Five Dollar Pint: a map of cheap drinks in [YOUR CITY]. The rule is beer for $5 or less and cocktails for $10 or less, happy hours included. A well drink (house spirit and mixer) counts as a cocktail. I have never coded, so do the work for me and explain things simply.\n\nBefore any app, build the list. Find 30 bars that fit. Check each bar\'s own website or menu first, then local happy hour guides. If they disagree, the bar\'s own site wins. Save them in data/deals.json. For each bar save:\n- a short id, the name, the neighborhood and the street address\n- latitude and longitude, looked up from the address with a free service that needs no key, such as OpenStreetMap\'s Nominatim. Go one at a time and check that each one lands in the right city\n- the deal times: which days, start and end in 24-hour time. An end earlier than the start means it runs past midnight. If the price is good all day, use the opening hours and mark it as all day\n- each drink: its name, its kind (beer, cocktail, well, wine, combo or food), its price, and its own days or hours if they are shorter. Wine, combos and food are extras: a bar needs a beer or cocktail that fits the rule\n- the name and link of the page you found it on, the exact words on that page that show the price and the times (copied, not rewritten; if the hours are on a second page, save that link too), and today\'s date as last checked\n\nRules:\n- Never guess a price, a day or an hour. No source means no bar. If a page gives no end time for a deal, leave that deal out and tell me.\n- Leave out bars that have closed for good.\n- If you find fewer than 30, tell me. Do not loosen the rule or add weak ones to fill the list.\n\nWhen you are done, show me the list as a table and tell me what you skipped and why.'],
      ['Build the map', 'Paste this in the same chat, with a name for your app. Expo is a free tool for building phone apps, and its free Expo Go app opens yours on your own phone. It only opens while your computer is on and running it. On an iPhone, sign in to the same free Expo account on the computer and in Expo Go.', 'Now build the app with Expo and Expo Router, in TypeScript, using data/deals.json. Call it [APP NAME]. Do all the setup for me. Read the current Expo docs first instead of going from memory, and use the newest Expo version that the Expo Go app in the App Store can open (its App Store page shows the version). Use react-native-maps, which needs no key in Expo Go. No accounts and no server: everything is saved on the phone.\n\nFirst open: ask "Are you 21 or older?" (use my country\'s drinking age). No means the app stays closed, with a way back if I tapped it by mistake. Then ask for location, with a skip button, then a short tour.\n\nMap screen:\n- A full-screen map. Every bar with a deal on right now shows its best price in a pin, like $4. Best means a Super deal first, then the lowest price, counting only beer and cocktails. Orange pin with dark text: a Super deal, which is beer under $5 or a cocktail under $8. Blue pin with white text: on now. Small white dot: starts later today. Pins never cover each other: the best deals get the price and the rest become small dots until I zoom in. Add a small key that explains the colors.\n- At the top: the day and the time, which start at Now. Tapping them lets me pick another day and time, and the whole app updates. Under that, a search box for a bar, an area or a drink, and a Filters button: beer, cocktails or both, Super deals only, and sort by best deal, nearest or ends first.\n- A sheet I can pull up from the bottom, titled like "12 bars with a deal now". Each card has the price in big type next to a drawn pint glass that empties as the deal runs out, the drink, the bar, the area, the time left, how long it takes to walk or ride there, and a + button that adds the bar to my plan for the night I picked (the plan screen comes in my next message). After those, a "Starting next" list for the next 7 days.\n- Tapping a pin shows that bar\'s card.\n- A button that takes me to my location.\n\nBar page:\n- A big price at the top, then whether the deal is on, until when and how long is left.\n- The seven days of the week to tap through, with each day\'s hours and drinks.\n- Where the price came from, as a link, and the date it was last checked. If that is more than 90 days ago, say the price may be old.\n- A small map, the address, walking, biking and transit times, and buttons for directions, Uber, Lyft, share and save (a heart).\n- Up to three other bars close by.\n\nGet the times right: deals that run past midnight belong to the night they started (the night lasts until 6 AM), and a drink with its own hours only counts during those hours. Work out time in the city\'s own time zone. Write tests for this.\n\nLook: a light theme. White cards on #F1F4F7, dark text #14202B, blue #006BB6 for on now and anything I can tap, orange #FF8200 only for Super deals. Barlow Condensed for prices and titles, the phone\'s own font for everything else. Simple line icons and no emoji.\n\nWhen it is built, run the type check and the tests, and check that it bundles for iPhone and Android with no errors. Then help me open it on my own phone with Expo Go, one step at a time. On an iPhone I need a free Expo account, signed in on both my computer and the Expo Go app, so walk me through that too.'],
      ['Add plans, points and alerts', 'This adds the other tabs: a plan for the night, points for checking prices, the neighborhood map and reminders.', 'Add the rest of the app. Put four tabs at the bottom: Discover (the map), Plan, Rewards and Profile. Keep everything on the phone.\n\nPlan:\n- Bars I add with + land here for that night, in the order their deals start, with the walk or ride between each one. If a bar has no deal that night, say so. Let me remove bars, clear the plan and share it as a text message.\n- A second list with the bars I saved with the heart.\n\nRewards:\n- On each bar page ask "Is this deal still right?" Yes earns 5 points. No asks what changed and earns 10 if I type the new price or hours. Once per bar per day. Save my answers, but never change the list from them.\n- A Check in button on the bar page. It reads my location once and only counts within 150 meters of the bar. The first check-in at each bar earns 5 points.\n- Show my points, my level (level 2 at 50 points, 3 at 150, 4 at 300) and a few badges, such as first check-in and prices confirmed.\n- A map of the city\'s neighborhoods that fills in as I check in: 1 check-in is Spark, 3 different bars is Regular, 6 different bars is Local (or every bar there, if my list has 3 to 5). Deeper blue for each level, orange for Local, the only other use of orange. Get the neighborhood shapes from the city\'s free open data site and save them in the app, with the credit their license asks for. If there are none, show the neighborhoods as a list with the same levels.\n\nProfile:\n- Alerts 30 minutes before a bar on my plan, and for at most one saved bar a day. Set them on the phone, with no push server. Ask permission only when I turn them on.\n- Suggest a bar: I type the name and the deal, and it opens the share sheet so I can send it. Also replay the tour, and delete everything saved on this phone.\n\nOnly read my location while the app is open. Run the type check and the tests again, fix anything that broke, and tell me what to try on my phone.'],
      ['Keep the prices honest', 'Prices change. This is what makes people trust it. Your computer has to be on for the morning check.', 'Set up a check that keeps the prices honest. Make one command that opens each bar\'s source page and looks for the bar\'s name, its prices, its days and its times. Read PDF menus too.\n\n- If they are all still there, move that bar\'s last checked date to today.\n- If something is different or the page will not open, put it on a short list for me to review, with the old words and what the page says now.\n- It must never change a price, a day or an hour by itself.\n- Go slowly: wait two seconds between pages, and skip a site whose robots.txt says no.\n\nAlso search the news for any bar on my list that has closed, because old guides keep listing closed bars. Use a free source that needs no key, such as GDELT.\n\nRun it once now and show me the list. Then set it up to run every morning on this computer, and tell me plainly what has to be on for that to work.'],
      ['If it stops', 'Long builds can hit your plan\'s limit. Wait until it resets, then paste this in the same chat.', 'Keep going from where you stopped. Look at the files in this folder first, and tell me what is done and what is left.'],
      ['Make it yours', 'It doesn\'t have to be drinks. The same map works for anything you already hunt for, like free basketball courts or quiet coffee shops. Paste this before the first prompt.', 'I am about to paste prompts for a cheap drinks app. I want the same app for [WHAT] in [CITY] instead. Change the rule, the kinds, the prices and the words to fit, leave out the age question if it does not apply, and tell me what you changed.'],
    ],
    wrong: ['It started as a map of happy hours, free museums and cheap eats. It got better when it only did cheap drinks.', 'Apple asked for more information and a recording from a real iPhone.', 'The first full check flagged 44 places. I kept 37 as they were, fixed two and removed two. Three could not be confirmed.'],
    more: [['Test new versions first', '#testers'], ['Get help with the app', '/support/']],
    credit: 'For adults 21 and older. Please drink responsibly.',
  },
  dm: {
    title: 'Can my DMs send themselves?',
    name: 'Instagram DM Automator',
    toy: 'dm',
    made: [['Claude Code', 'claude.svg'], ['GitHub', 'github.svg']],
    intro: 'When someone comments a word on my videos, they get a DM with the link. I used ManyChat for that, but its free plan covers 25 people a month and then it\'s $17 a month. So I had Claude build my own.',
    lead: 'Build your own',
    facts: [['41 sec', 'from the first stranger\'s comment to the DM in their inbox'], ['$0', 'a month, on top of the Claude plan I already have']],
    need: 'This is a starter prompt based on how mine works, not my exact messages. You need a computer that can stay on, a paid monthly Claude plan that includes Claude Code, a free creator or business Instagram account, a Facebook login for Meta\'s site, and a second Instagram account to test with. No coding. It does one job: someone comments a word, and they get your link. It doesn\'t do ManyChat\'s longer chats.',
    steps: [
      ['Switch your Instagram', 'It has to be a creator or business account, which is free. In the Instagram app, open Settings, then Account type and tools. If you already see your views and insights, you\'re set.', ''],
      ['Open Claude Code', 'Install the <a href="https://claude.com/download">Claude app</a> on your computer, sign in and click Code at the top. Under the message box, pick Local, then Open folder. Make a new empty folder called DM Automator and choose it.', ''],
      ['Paste the prompt', 'Claude asks for your two usernames, your word, your link and what to say. Then it builds everything and tests it on a pretend Instagram, so nobody gets a message yet.', DM_PROMPT],
      ['Get your key from Meta', 'This is the annoying part. Meta owns Instagram, and it wants you to sign in, make an app and copy a key, which is a long password for your own account. Claude tells you what to click. Never paste the key in the chat.', 'I\'m ready to connect Instagram. Walk me through Meta\'s setup one click at a time, and wait for me after each one.'],
      ['Test it, then turn it on', 'Turn off ManyChat or any other auto-reply first, or people get two DMs. Then comment your word from your second account.', 'Turn on test mode for my second account. I\'ll comment the word now. Check that the DM arrived, then ask me before you go live.'],
      ['Leave your computer on', 'It only works while your computer is on, awake and online. To stop it for a while, paste this.', 'Pause the replies, and tell me how to start them again.'],
    ],
    wrong: ['Claude built the sign-in the old way first. Meta had changed it for new apps, so that part had to be redone.', 'I had it answer every comment with AI at first. I took that out, so now it only answers one word and I answer the rest myself.'],
    credit: 'Not affiliated with Instagram, Meta or ManyChat. ManyChat prices checked in December 2026.',
  },
};
// Guides that aren't an app of mine, so they have no poster and no project page. Same fields as a project's guide.
const EXTRA_GUIDES = {
  film: {
    name: 'Launch video',
    need: 'This is a starter prompt based on how my Orbit video was made, not my exact messages. You need a computer, a paid monthly Claude plan that includes Claude Code, and an app, website or product with real pictures of it. No coding and no video editor. Claude installs free tools in your folder.',
    steps: [
      ['Get your screens', 'Take 4 to 8 screenshots of your app, looking its best. Use made-up data, with no real names, emails or places. A screen recording or two of you tapping around is even better, because then the phone in the video moves. Add your logo as a picture, the biggest one you have. Put it all in a new folder on your computer called Launch Video.', ''],
      ['Find a video you love', 'This is the step that matters most. My whole first message was "Make a launch video like this for orbit" with a link to <a href="https://www.instagram.com/reel/Dhhxrs7OSXS/">this reel</a>, which was my inspiration. Record your screen while yours plays, and save the recording in the same folder with the name style. Claude studies how it moves and makes something new for you.', ''],
      ['Open Claude Code', 'Install the <a href="https://claude.com/download">Claude app</a> on your computer, sign in and click Code at the top. Under the message box, pick Local, then Open folder, and choose your Launch Video folder.', ''],
      ['Paste the prompt', 'Claude looks at your screens, asks a few questions and writes the story shot by shot. Read that part slowly. Changing a line in a table takes a second, and changing it in a finished video takes a lot longer.', FILM_PROMPT],
      ['Be picky', 'Claude shows you the first 9 seconds before it makes the rest. Your taste is the part it can\'t do. These are the notes that made mine better, so start here and add your own.', 'Watch it again like someone who has never heard of my app, and fix these:\n- Show what I get out of it sooner.\n- For each feature, say what it does for me, in fewer words.\n- Give me one place to look at a time.\n- Keep it quick, but not frantic.\n- Save the logo for the very end.\nThen tell me the weakest shot and make it better.'],
      ['Add a song', 'The video comes with sound effects and no music. Add a song when you post it, in Instagram or any editing app. The big moments are timed for songs at 120 beats a minute, so pick one around that speed and slide it until the first drop lands on a big moment.', ''],
      ['If it stops', 'Long builds can hit your plan\'s limit. Wait until it resets, then paste this in the same chat.', 'Keep going. Read PLAN.md and PROGRESS.md in this folder and carry on from where you stopped.'],
    ],
  },
};
// The prompt guides on the home page: which project, and what you end up with.
const GUIDES = [['film', 'A launch video for your app'], ['closet', 'A closet that picks your outfit'], ['dm', 'DMs that send your link by themselves'], ['training', 'A training dashboard from your Garmin'], ['pint', 'A map app of cheap drinks in your city']];
// Reels on the home page: the code from the Instagram link, and a short title.
const REELS = [['DhiuKabBcit', 'Build your own closet'], ['Dhbo8lHh9V_', 'Claude picks my outfits'], ['DhTV2zjvFF8', 'My laptop lasted one day'], ['DhMP3jzNiBg', 'My training dashboard'], ['DhJTEu8MypS', 'Know if you got stronger']];
