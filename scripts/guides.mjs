// Writes guides/<project>/index.html from projects.js, so each guide has its own page that Google can read.
// Run it after changing a guide:  node scripts/guides.mjs
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
const {PROJECTS, EXTRA_GUIDES, GUIDES} = new Function(readFileSync('projects.js', 'utf8') + ';return {PROJECTS, EXTRA_GUIDES, GUIDES}')();
const v = readFileSync('index.html', 'utf8').match(/style\.css\?v=(\d+)/)[1];
const css = readFileSync('style.css', 'utf8'), colors = Object.fromEntries(GUIDES.map(([n]) => [n, css.match(new RegExp(`w-${n}\\]\\{--bg:(#\\w+)`))[1]])); // each project's color
const about = {
  film: ['Make a launch video with AI', 'A free prompt and 7 steps to make a 3D launch video for your app with Claude. No coding and no video editor.', 'I made this for my app, Orbit, without opening a video editor. Claude wrote it as code, and the first version took about 30 minutes.'],
  closet: ['Build your own virtual closet with AI', 'Free prompts and 8 steps to build a closet that picks your outfit from the weather. No coding.', 'Photograph your clothes, and Claude builds a site that picks your outfit from the weather and the day.'],
  dm: ['Build your own ManyChat with AI', 'A free prompt and 6 steps to send people your link when they comment a word on Instagram. No coding.', 'Someone comments your word on Instagram, and Claude\'s script sends them your link. No monthly fee on top of Claude.'],
  training: ['Build your own Garmin training dashboard with AI', 'A free template and 5 steps to turn your Garmin numbers into one page that says how hard to train today. No coding.', 'One page with your own Garmin numbers that tells you how hard to go today.'],
  pint: ['Build your own map app with AI', 'Free prompts and 6 steps to build a phone app that maps cheap drinks, or anything else, in your city. No coding.', 'A phone app that maps cheap drinks in your city, or anything else you hunt for.'],
};
// The same picture and huge word each project has on the home page (SCENES in site.js).
const scenes = {
  // The film itself sits where the others have a picture.
  closet: ['', 5, '<img src="/img/scene/outfit.webp" alt="" width="370" height="956">'],
  dm: ['2027', 4, '<span class="dms"><span>2027 please</span><span>Hey, thanks for the comment. You can find all the prompts here.</span></span>'],
  training: ['87', 2, '<img src="/img/scene/run.webp" alt="" width="430" height="673">'],
  pint: ['$5', 2, '<img src="/img/scene/pint.webp" alt="" width="362" height="665">'],
};
const weekday = `<script>{const d=new Date().toLocaleDateString('en-US',{weekday:'long'}),[a,b]=document.querySelectorAll('.scene>b');a.textContent=d;a.style.setProperty('--n',d.length);b.textContent=d.slice(0,3)}</script>`; // the closet's word is today
const scene = n => n === 'film' ? `<video class="film" controls playsinline preload="none" poster="/img/film/orbit.jpg" width="1280" height="720" aria-label="The Orbit launch video. Sound effects and on-screen words, no talking."><source src="/img/film/orbit.mp4" type="video/mp4"></video>` : `<span class="scene ${n}" aria-hidden="true"><b style="--n:${scenes[n][1]}">${scenes[n][0]}</b>${n === 'closet' ? '<b class="short" style="--n:3"></b>' : ''}${scenes[n][2]}</span>${n === 'closet' ? weekday : ''}`;
const plain = s => s.replace(/<[^>]+>/g, '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const html = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
for (const [n] of GUIDES) {
  const p = PROJECTS[n] || EXTRA_GUIDES[n], [title, desc, intro] = about[n], url = `https://gavinpobrien.com/guides/${n}/`;
  if (!desc.includes(` ${p.steps.length} steps`)) throw new Error(`${n}: the description has the wrong number of steps`);
  const brackets = p.steps.some(s => /\[[A-Z]{3}/.test(s[2])) ? ' Change anything in [BRACKETS] to your own.' : '';
  const steps = p.steps.map(([h, t, q], i) => `<section id="step-${i + 1}"><h2><span>${i + 1}</span>${h}</h2><p>${t}</p>${q ? `<div class="prompt"><pre${q.length > 1500 ? ' tabindex="0" aria-label="The prompt"' : ''}>${html(q)}</pre><button type="button" class="btn copy">Copy prompt</button></div>` : ''}</section>`).join('\n');
  mkdirSync(`guides/${n}`, {recursive: true});
  writeFileSync(`guides/${n}/index.html`, `<!DOCTYPE html>
<!-- Made by scripts/guides.mjs from projects.js. Change it there. -->
<html lang="en"><head><meta charset="utf-8"><title>${title} | Gavin O'Brien</title>
<meta name="description" content="${plain(desc)}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${plain(desc)}">
<meta property="og:image" content="https://gavinpobrien.com/img/share/${n}.jpg"><meta name="twitter:card" content="summary_large_image">
<meta property="og:url" content="${url}"><link rel="canonical" href="${url}">
<link rel="icon" href="/img/icon.svg"><link rel="apple-touch-icon" href="/img/icon-180.png"><meta name="theme-color" content="${colors[n]}"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="/style.css?v=${v}"></head><body data-guide="${n}" data-w="w-${n}">
<header><a href="/" class="logo"><img src="/img/photos/profile-lake.webp" alt="" width="52" height="52">Gavin O'Brien</a><a href="/#${PROJECTS[n] ? n : 'training'}" class="up">See ${PROJECTS[n] ? 'mine' : 'Orbit'}</a></header>
<main>
<section class="lead w-${n}">${scene(n)}<div class="name"><h1>${title}</h1></div><div class="intro"><p>${intro}</p>
<button type="button" class="btn line carry" data-send="${n}">Send this to my computer</button></div></section>
<div class="neutral"><div class="page">
<details><summary><span>What you need<small>Read this before you start</small></span></summary><div class="in"><p>${p.need}${brackets} If you get stuck, paste the error back and ask Claude to fix it.</p></div></details>
${steps}
</div></div>
</main>
<footer><a href="/">See what else I've built</a><a href="https://www.instagram.com/gavinpobrien_/">Instagram</a></footer>
<p id="said" class="sr" role="status"></p>
<script src="/guide.js?v=${v}"></script><script src="/count.js?v=${v}"></script></body></html>
`);
}
