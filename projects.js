// To add a reel to a project page, give that project a line like  reel: 'DhTV2zjvFF8',  (the code in the Instagram link).
// Without one, the page has no video row.
// shot is optional: a row with one phone screenshot (label, hint, file, description).
// facts is optional: only use it for numbers that were measured.
// photo is the one picture that stands for the project. top is optional: a different picture for the project's own page. made is the "Built with" list. icon is the app's own icon. All in img/.
// toy is the thing people can play with at the top (see toys.js).
// Everything on the project pages lives here. To add a project, copy one block and change the words.
const PROJECTS = {
  gym: {
    title: 'Am I\u00a0getting stronger?',
    name: 'Progressive Overload',
    toy: 'gym',
    icon: 'overload.webp',
    photo: 'plates.webp',
    made: [['Claude Code', 'claude.svg'], ['Replit', 'replit.svg'], ['GitHub', 'github.svg']],
    intro: 'I lift, and I got tired of doing the math. So I built an iPhone app that takes your last set and tells you what to hit next time. It\'s free, with no paywall and no subscription.',
    store: 'https://apps.apple.com/app/apple-store/id6759585621?pt=128583208&amp;ct=website&amp;mt=8',
    screens: [['app-log.webp', 'Logging sets of squats in the app'], ['app-climb.webp', 'A chart of an estimated bench press max going up'], ['app-stack.webp', 'A strength score with bench press and squat levels']],
    need: 'This is a starter guide for a simple log of your own. It is not how the full app was made, and these are not the prompts I used for it. You need a computer and a paid monthly Claude plan that includes Claude Code. No coding.',
    steps: [
      ['Make a simple log', 'Install the <a href="https://claude.com/download">Claude app</a> on your computer, sign in and click Code at the top. Choose a new empty folder and paste this.', 'Build me a simple workout log that runs in my web browser on this computer. I have never coded, so explain things simply.\n\nI want to pick an exercise, type the weight and reps for each set, and see what I did last time for that exercise. Save everything on this computer so it is still there tomorrow. Add a button that downloads all of my workouts as a file.'],
      ['Teach it what comes next', 'It compares sets with an estimated one rep max, which is the most you could lift once.', 'After I log a set, tell me what to do next time.\n\nEstimate my one rep max as weight x (1 + reps / 30). Keep me between [8] and [12] reps and move the weight in steps of [5] pounds. Suggest the smallest step that still beats my last set.\n\nFor example, after 135 pounds for 9 reps, it should say 140 pounds for 8. Test that before you show me.'],
      ['See if you are stronger', 'One good day can fool you. A chart over a few months does not.', 'Add a chart for each exercise that shows my best estimated one rep max from each workout over time. Say in one line how much it has changed in the last three months. If there are not enough workouts yet, say so instead of guessing.'],
      ['Get it on your phone', 'You will probably need a free account somewhere, such as GitHub.', 'I want to use this at the gym on my phone, for free. Tell me my options in simple words, and what other people could see with each one. Wait for me to choose before you put anything online. Then help me open it on my phone and add it to my Home Screen.'],
    ],
    credit: 'App Store and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries.',
    more: [['Use it on the web', 'https://progressiveoverloadapp.com/'], ['Follow the app on Instagram', 'https://www.instagram.com/progressiveoverload_app/']],
  },
  closet: {
    title: 'What should I wear?',
    name: 'My closet',
    toy: 'closet',
    photo: 'shirts.webp',
    made: [['Claude Code', 'claude.svg'], ['GitHub', 'github.svg']],
    intro: 'I didn\'t want to think about clothes every morning. So I photographed 43 pieces I own, and now Claude picks my outfit from the weather and the day.',
    link: ['Open my closet', 'https://gavin78909-wq.github.io/closet/'],
    facts: [['29 min', 'from first message to all 43 on a working site'], ['+311', 'new strong outfits from one white oxford shirt, by its own rules']],
    need: 'These are starter prompts based on how my closet was made, not my exact messages. You need a computer, your phone camera and a paid monthly Claude plan that includes Claude Code. No coding.',
    steps: [
      ['Photograph your clothes', 'One piece per photo, front facing, in daylight, on a plain floor or bed. Put them all in one folder on your computer. Ten pieces is enough to start.', ''],
      ['Open your folder in Claude', 'Install the <a href="https://claude.com/download">Claude app</a> on your computer, sign in and click Code at the top. Under the message box, pick Local, then Open folder, and choose the folder with your photos. Every prompt from here goes in that box.', ''],
      ['Make the catalog', 'Paste this. It asks before it guesses, and it may ask to install a free tool.', 'This folder has photos of my clothes, one piece per photo. I have never coded, so explain things simply.\n\nLook at every photo. Make a list with the name, type, main color, fabric, how warm it is from 1 to 5, and how dressy it is from 1 to 5. Cut each piece out of its background with a free tool, and tell me which one before you install it. If a cutout looks bad, use my original photo instead. Never change or delete my original photos.\n\nThen build me a simple website that runs on this computer and shows every piece in a grid. If you are not sure what something is, ask me.'],
      ['Teach it to pick outfits', 'This is the part that makes it useful.', 'Add a Today page that picks one outfit for me from my own clothes.\n\nUse the weather in [YOUR CITY] from a free service that needs no key. Weekdays are for work and weekends are casual. Weather comes first, then the occasion, then colors that go together. Do not repeat an outfit from the last two weeks.\n\nShow the outfit, one line on why you picked it, and a button for another option.'],
      ['Ask what is missing', 'Now the closet can tell you what is worth buying.', 'Using the same outfit rules, work out which one piece of clothing I do not own would add the most new outfits. Try different types and colors. Show me the top five with the number of new outfits each one adds.'],
      ['Share it, if you want to', 'It only runs on your computer until you do this. You will probably need a free account somewhere, such as GitHub.', 'I want to share a view-only copy of my closet online for free. Before you publish anything, list exactly what other people would be able to see, leave out sizes, my location and notes about condition, and wait for me to say yes.'],
    ],
    wrong: ['The image tool ran out of free credits after four pieces. The other 39 were done with a free AI model running on my Mac.', 'It described a check shirt wrong and drew the wrong collar. Always compare the picture to the real thing.', 'A hoodie grew a pocket it does not have.', 'The first calendar repeated outfits 26 times in 32 days.'],
    credit: 'The first version started from an open source project by tandpfun: <a href="https://github.com/tandpfun/wardrobe">github.com/tandpfun/wardrobe</a>.',
  },
  training: {
    title: 'Train hard or take it easy?',
    name: 'My training dashboard',
    toy: 'training',
    photo: 'crosswalk-run.webp',
    top: 'triathlon-rain.webp',
    made: [['Claude Code', 'claude.svg'], ['GitHub', 'github.svg'], ['Vercel', 'vercel.svg']],
    intro: 'I do ultramarathons and Ironman 70.3s, and my numbers were spread over different apps. Now one page tells me how hard to go today.',
    link: ['Try it with sample data', 'https://train-or-rest.vercel.app/'],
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
    name: 'Five Dollar Pint (NYC\u00a0only)',
    toy: 'pint',
    icon: 'pint.webp',
    photo: 'pint-bar.webp',
    made: [['Claude Code', 'claude.svg'], ['Expo', 'expo.svg'], ['GitHub', 'github.svg']],
    intro: 'Going out in New York is expensive, and the cheap spots are buried in old lists. So I made an iPhone app that puts them on one map, with a source for every price.',
    soon: 'It is with Apple for review, so it is not in the App Store yet.',
    facts: [['679', 'places in the data'], ['555', 'with a beer at $5 or less or a cocktail at $10 or less'], ['11 days', 'from the first line of code to first sending it to Apple']],
    need: 'These are starter prompts based on how my app was made, not my exact messages. You need a computer, a phone and a paid monthly Claude plan that includes Claude Code. Trying it on your own phone is free. Putting an app on the App Store needs an Apple developer account, which is $99 a year.',
    steps: [
      ['Pick your own map', 'Copying mine is less fun than making yours. Free pickup courts, quiet coffee shops, good public bathrooms. Pick something you already hunt for.', ''],
      ['Collect the places first', 'Install the <a href="https://claude.com/download">Claude app</a> on your computer, sign in and click Code at the top. Choose a new empty folder, then paste this. The list matters more than the app.', 'I want to make a map app of [WHAT] in [CITY]. Before any app, build the list.\n\nFind 30 places. For each one save the name, address, the detail that matters, the web page you found it on, and today\'s date as the last checked date. Skip anything you cannot find a source for. Never guess a price or an hour.'],
      ['Build the first version', 'Expo is a free tool for building phone apps. Its free Expo Go app opens yours on your own phone while you build it.', 'Now build a phone app with Expo that shows these places on a map with a list underneath. I have never coded, so do the setup for me and explain any step I have to do.\n\nTapping a pin opens the place with its details, its source and when it was last checked. Add a filter for what is open right now. Then help me open it on my own phone.'],
      ['Keep it honest', 'Prices change. This is what makes people trust it. Your computer has to be on for a daily check, unless you ask Claude to run it online.', 'Set up a daily check that opens each place\'s source page and flags anything that looks different. It must never change a price or an hour by itself. Give me a short list to review.'],
    ],
    wrong: ['It started as a map of happy hours, free museums and cheap eats. It got better when it only did cheap drinks.', 'Apple asked for more information and a recording from a real iPhone.', 'The first full check flagged 44 places. I kept 37 as they were, fixed two and removed two. Three could not be confirmed.'],
    credit: 'For adults 21 and older. Please drink responsibly.',
  },
};
// The prompt guides on the home page: which project, and what you end up with.
const GUIDES = [['gym', 'A workout log that picks your next set'], ['closet', 'A closet that picks your outfit'], ['training', 'A training dashboard from your Garmin'], ['pint', 'A map app of your favorite spots']];
// Reels on the home page: the code from the Instagram link, and a short title.
const REELS = [['DhTV2zjvFF8', 'My laptop lasted one day'], ['DhMP3jzNiBg', 'My training dashboard'], ['DhJTEu8MypS', 'Know if you got stronger']];
