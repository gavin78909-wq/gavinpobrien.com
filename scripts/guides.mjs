// Writes guides/<project>/index.html from projects.js, so each guide has its own page that Google can read.
// Run it after changing a guide:  node scripts/guides.mjs
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
const {PROJECTS, GUIDES} = new Function(readFileSync('projects.js', 'utf8') + ';return {PROJECTS, GUIDES}')();
const v = readFileSync('index.html', 'utf8').match(/style\.css\?v=(\d+)/)[1];
const about = {
  closet: ['Build your own virtual closet with AI', 'Free prompts and 8 steps to build a closet that picks your outfit from the weather. No coding.', 'Photograph your clothes, and Claude builds a site that picks your outfit from the weather and the day.'],
  training: ['Build your own Garmin training dashboard with AI', 'A free template and 5 steps to turn your Garmin numbers into one page that says how hard to train today. No coding.', 'One page with your own Garmin numbers that tells you how hard to go today.'],
  pint: ['Build your own map app with AI', 'Free prompts and 6 steps to build a phone app that maps cheap drinks, or anything else, in your city. No coding.', 'A phone app that maps cheap drinks in your city, or anything else you hunt for.'],
};
const plain = s => s.replace(/<[^>]+>/g, '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const html = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
for (const [n] of GUIDES) {
  const p = PROJECTS[n], [title, desc, intro] = about[n], url = `https://gavinpobrien.com/guides/${n}/`, icon = p.icon || `${n}.svg`;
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
<link rel="icon" href="/img/icon.svg"><link rel="apple-touch-icon" href="/img/icon-180.png"><meta name="theme-color" content="#f7f7f5"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="/style.css?v=${v}"></head><body data-guide="${n}">
<header><a href="/" class="logo"><img src="/img/photos/profile-lake.webp" alt="" width="52" height="52">Gavin O'Brien</a><a href="/#${n}" class="up">See mine</a></header>
<main class="page">
<img class="thing" src="/img/icons/${icon}" alt="" width="256" height="256"><h1>${title}</h1><p class="big">${intro}</p>
<button type="button" class="btn line carry" data-send="${n}">Send this to my computer</button>
<details><summary><span>What you need<small>Read this before you start</small></span></summary><div class="in"><p>${p.need}${brackets} If you get stuck, paste the error back and ask Claude to fix it.</p></div></details>
${steps}
<form class="news"><h2>Want the next one?</h2><p>I'll email you when I make a new guide. Nothing else.</p><label for="news">Your email</label><div class="send"><input type="email" id="news" required maxlength="200" autocomplete="email" placeholder="you@example.com"><button class="btn">Email me</button></div><p role="status"></p></form>
</main>
<footer><a href="/">See what else I've built</a><a href="https://www.instagram.com/gavinpobrien_/">Instagram</a></footer>
<p id="said" class="sr" role="status"></p>
<script src="/guide.js?v=${v}"></script><script src="/count.js?v=${v}"></script></body></html>
`);
}
