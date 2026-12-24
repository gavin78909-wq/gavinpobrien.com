// To add a reel to a project page, give that project a line like  reel: 'DhTV2zjvFF8',  (the code in the Instagram link).
// Without one, the page says the video is coming soon.
// Everything on the project pages lives here. To add a project, copy one block and change the words.
const PROJECTS = {
  closet: {
    title: 'A closet that dresses me',
    band: 'closet',
    intro: 'I photographed my clothes. Claude turned the photos into clean store pictures, learned what goes with what, and now picks my outfit from the weather and the day.',
    link: ['Open my closet', 'https://gavin78909-wq.github.io/closet/'],
    art: '<img src="img/zip.webp" alt="Navy quarter-zip"><img src="img/chinos.webp" alt="Khaki chinos"><img src="img/boots.webp" alt="Brown suede boots">',
    facts: [['43', 'pieces of my own clothing in it'], ['29 min', 'from first message to all 43 on a working site'], ['+311', 'new strong outfits from one white oxford shirt, by its own rules']],
    need: 'You need a computer, your phone camera and a paid Claude plan that includes Claude Code. No coding.',
    steps: [
      ['Photograph your clothes', 'One piece per photo, front facing, in daylight, on a plain floor or bed. Put them all in one folder on your computer. Ten pieces is enough to start.', ''],
      ['Make the catalog', 'Open Claude Code in that folder and paste this. It asks before it guesses.', 'This folder has photos of my clothes, one piece per photo. I have never coded, so explain things simply.\n\nLook at every photo. Make a list with the name, type, main color, fabric, how warm it is from 1 to 5, and how dressy it is from 1 to 5. Cut each piece out of its background. Never change or delete my original photos.\n\nThen build me a simple website that runs on this computer and shows every piece in a grid. If you are not sure what something is, ask me.'],
      ['Teach it to pick outfits', 'This is the part that makes it useful.', 'Add a Today page that picks one outfit for me from my real clothes.\n\nUse the weather in [YOUR CITY] from a free service that needs no key. Weekdays are for work and weekends are casual. Weather comes first, then the occasion, then colors that go together. Do not repeat an outfit from the last two weeks.\n\nShow the outfit, one line on why you picked it, and a button for another option.'],
      ['Ask what is missing', 'Now the closet can tell you what is worth buying.', 'Using the same outfit rules, work out which one piece of clothing I do not own would add the most new outfits. Try different types and colors. Show me the top five with the number of new outfits each one adds.'],
      ['Share it, if you want to', 'It only runs on your computer until you do this.', 'I want to share a view-only copy of my closet online for free. Before you publish anything, list exactly what other people would be able to see, leave out sizes, my location and notes about condition, and wait for me to say yes.'],
    ],
    wrong: ['The image tool ran out of free credits after four pieces. The other 39 were done with a free AI model running on my Mac.', 'It described a check shirt wrong and drew the wrong collar. Always compare the picture to the real thing.', 'A hoodie grew a pocket it does not have.', 'The first calendar repeated outfits 26 times in 32 days.'],
    credit: 'The first version started from an open source project by tandpfun: <a href="https://github.com/tandpfun/wardrobe">github.com/tandpfun/wardrobe</a>.',
  },
  training: {
    title: 'Train hard or take it easy?',
    band: 'training',
    intro: 'My sleep, heart rate, runs and lifts were spread over different apps. Now one page puts them together, tells me how hard to go, and keeps my race plan up to date.',
    link: ['Try it with sample data', 'https://train-or-rest.vercel.app/'],
    art: '<img class="phone" src="img/today.jpg" alt="My Today screen: readiness 84 out of 100, push">',
    reel: 'DhMP3jzNiBg',
    facts: [['1 page', 'for sleep, heart rate, runs, lifts and the race'], ['Daily', 'is how often it is built to update'], ['30 min', 'is the setup time to plan for, using my template']],
    need: 'You need a Garmin watch, a computer, a free GitHub account and a paid Claude plan that includes Claude Code. No coding.',
    steps: [
      ['Copy my template', 'GitHub is a free site that stores project files. Open <a href="https://github.com/gavin78909-wq/athlete-dashboard">my template</a>, choose Use this template, then Create a new repository. Pick Private.', ''],
      ['Hand it to Claude', 'Go to claude.ai/code, connect GitHub, choose the copy you just made, and paste this.', 'Set up my training dashboard. Follow CLAUDE.md.'],
      ['Answer its questions', 'It asks about your time zone, your goal race, how much you run and how many days you can train. Not sure? Say so and it picks something sensible.', 'I do not have a race yet. I want general fitness and I can train [NUMBER] days a week. What do you recommend?'],
      ['Connect your watch', 'Claude shows you where to make a Garmin key, which is a long password for your own data. Save it only in the settings box Claude links to. Never paste it in the chat.', ''],
      ['Make it yours', 'When it is done you get a private link. After that, just ask for changes.', 'I signed up for a new race: [NAME] on [DATE], [DISTANCE]. Update my plan, and tell me which weeks changed.'],
    ],
    wrong: ['On my phone, the menu covered the top of every screen.', 'The daily refresh stopped one morning because it had lost access to my lifting app.', 'My own Garmin key only works for me. Letting other people sign in needs a separate approval.'],
    credit: 'The numbers in the picture are my own, from December 2026. The page you can try uses sample data. Not affiliated with Garmin.',
  },
  pint: {
    title: 'Every $5 beer I could find in New York',
    band: 'pint',
    intro: 'Going out here is expensive, and the cheap spots are buried in old lists. So I made an iPhone app that puts them on one map, with a source for every price.',
    soon: 'Coming to the App Store. It is with Apple for review.',
    art: '<img src="img/pint-icon.svg" class="icon" alt="Five Dollar Pint app icon, a beer glass with a city skyline for foam">',
    facts: [['679', 'places in the data'], ['555', 'with a beer at $5 or less or a cocktail at $10 or less'], ['11 days', 'from the first line of code to first sending it to Apple']],
    need: 'You need a computer, a phone and a paid Claude plan that includes Claude Code. Trying it on your own phone is free. Putting an app on the App Store needs a paid Apple developer account.',
    steps: [
      ['Pick your own map', 'Copying mine is less fun than making yours. Free pickup courts, quiet coffee shops, good public bathrooms. Pick something you already hunt for.', ''],
      ['Collect the places first', 'The list matters more than the app. Make Claude show where every fact came from.', 'I want to make a map app of [WHAT] in [CITY]. Before any app, build the list.\n\nFind 30 places. For each one save the name, address, the detail that matters, the web page you found it on, and today\'s date as the last checked date. Skip anything you cannot find a source for. Never guess a price or an hour.'],
      ['Build the first version', 'Expo is a free tool that lets you open your app on your own phone while you build it.', 'Now build a phone app with Expo that shows these places on a map with a list underneath. I have never coded, so do the setup for me and explain any step I have to do.\n\nTapping a pin opens the place with its details, its source and when it was last checked. Add a filter for what is open right now. Then help me open it on my own phone.'],
      ['Keep it honest', 'Prices change. This is what makes people trust it.', 'Set up a daily check that opens each place\'s source page and flags anything that looks different. It must never change a price or an hour by itself. Give me a short list to review.'],
    ],
    wrong: ['It started as a map of happy hours, free museums and cheap eats. It got better when it only did cheap drinks.', 'Apple asked for more information and a recording from a real iPhone.', 'The first full check flagged 44 places. I kept 37 as they were, fixed two and removed two. Three could not be confirmed.'],
    credit: 'For adults 21 and older. Please drink responsibly.',
  },
};
// Real entries from the app's data, with the date each was last checked.
const DEALS = [['$2', 'Heavy Woods, Bushwick', 'High Life cans, every day 3 to 8 PM'], ['$3', 'Break Bar and Billiards, Astoria', 'Bottled beer, every day 4 to 8 PM'], ['$3', 'Inwood Bar & Grill, Inwood', 'Drafts, Tuesday to Friday 3 to 7 PM'], ['$3', 'High Dive, Park Slope', 'PBR, weekdays 3 to 8 PM']];
const DEALS_CHECKED = 'Last checked December 20, 2026. Prices change, so ask before you order.';

// Reels on the home page: the code from the Instagram link, and a short title.
const REELS = [['DhTV2zjvFF8', 'My laptop lasted one day'], ['DhMP3jzNiBg', 'My training dashboard'], ['DhJTEu8MypS', 'Know if you got stronger']];
