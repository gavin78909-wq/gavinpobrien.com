{
const $ = id => document.getElementById(id), names = Object.keys(PROJECTS);
const title = document.title, still = matchMedia('(prefers-reduced-motion:reduce)');

const logo = (file, size = 22) => `<img src="img/logos/${file}" alt="" width="${size}" height="${size}">`;
// One app logo per project. Home and the project pages share it.
const thing = n => `<img class="thing" src="img/icons/${PROJECTS[n].icon || `${n}.svg`}" alt="" width="256" height="256">`;
const shelf = list => `<ul class="shelf">${list.map(n => `<li><a href="#${n}" data-to="${n}">${thing(n)}<span class="tag"><strong>${PROJECTS[n].name}</strong><small>${PROJECTS[n].title}${PROJECTS[n].note ? ` ${PROJECTS[n].note}` : ''}</small></span></a></li>`).join('')}</ul>`;
// The picture that belongs to each project: one true thing standing in front of one huge word.
const day = new Date().toLocaleDateString('en-US', {weekday: 'long'});
const SCENES = {
  gym: ['140', '<img src="img/scene/weights.webp" alt="" width="860" height="383">'],
  closet: [day, '<img src="img/scene/outfit.webp" alt="" width="370" height="956">'],
  training: ['87', '<img src="img/scene/run.webp" alt="" width="430" height="673">'],
  pint: ['$5', '<img src="img/scene/pint.webp" alt="" width="362" height="665">'],
  dm: ['2027', '<span class="dms"><span>2027 please</span><span>Hey, thanks for the comment. You can find all the prompts here.</span></span>'],
};
const scene = n => `<span class="scene ${n}" aria-hidden="true"><b style="--n:${SCENES[n][0].length}">${SCENES[n][0]}</b>${n === 'closet' ? `<b class="short" style="--n:3">${day.slice(0, 3)}</b>` : ''}${SCENES[n][1]}</span>`;
const words = n => `<strong>${PROJECTS[n].name}</strong><small>${PROJECTS[n].title}${PROJECTS[n].note ? ` ${PROJECTS[n].note}` : ''}</small>`;
// Three looks for the home page while Gavin picks one.
const LOOK = window.LOOK || 'stage';
document.documentElement.dataset.look = LOOK;
const front = {
  stage: () => `<div class="slides" id="slides" tabindex="-1">${names.map(n => `<a class="slide w-${n}" href="#${n}" data-to="${n}">${scene(n)}<span class="cap">${words(n)}<i class="btn">Try it</i></span></a>`).join('')}</div>
<div class="dock" role="group" aria-label="Pick a project">${names.map(n => `<button type="button" data-go="${n}" aria-label="${PROJECTS[n].name.replaceAll('\u00a0', ' ')}">${thing(n)}</button>`).join('')}</div>`,
  bands: () => names.map(n => `<a class="band w-${n}" href="#${n}" data-to="${n}">${scene(n)}<span class="cap">${words(n)}<i class="btn">Try it</i></span></a>`).join(''),
  wall: () => `<div class="wall">${names.map(n => `<a class="tile w-${n}" href="#${n}" data-to="${n}">${scene(n)}<span class="cap">${words(n)}</span></a>`).join('')}</div>`,
};
const reel = (code, name) => `<iframe data-src="https://www.instagram.com/reel/${code}/embed/" title="${name}" allowfullscreen></iframe><p><a href="https://www.instagram.com/reel/${code}/">Watch it on Instagram</a></p>`;
const row = (name, hint, inside, id = '') => `<details${id && ` id="${id}"`}><summary><span>${name}${hint && `<small>${hint}</small>`}</span></summary><div class="in">${inside}</div></details>`;

const guide = (n, p) => `<button type="button" class="btn line carry" data-send="${n}">Send this to my computer</button><p>${p.need}${p.steps.some(x => /\[[A-Z]{3}/.test(x[2])) ? ' Change anything in [BRACKETS] to your own.' : ''} If you get stuck, paste the error back and ask Claude to fix it.</p>
<div class="guide">${p.steps.map(([h, t, q], i) => `<section${i ? ' hidden' : ''}><h3 tabindex="-1">${h}</h3><p>${t}</p>${q ? `<div class="prompt"><pre${q.length > 1500 ? ' tabindex="0" aria-label="The prompt"' : ''}>${q}</pre><button type="button" class="btn copy">Copy prompt</button></div>` : ''}</section>`).join('')}
<div class="turn"><button type="button" data-turn="-1" disabled>Back</button><span>Step 1 of ${p.steps.length}</span><button type="button" data-turn="1">Next</button></div></div>`;

const action = (n, p) => `<div class="act">${p.store ? `<a class="store" href="${p.store}"><img src="img/logos/app-store.svg" alt="Download on the App Store" width="180" height="60"></a>` : p.link ? `${p.lead ? `<a class="btn" href="#${n}/prompts">${p.lead}</a>` : ''}<a class="btn${p.lead ? ' line' : ''}" href="${p.link[1]}">${p.link[0]}</a>` : p.lead ? `<a class="btn" href="#${n}/prompts">${p.lead}</a>` : `<a class="btn" href="#testers">Test it before it's out</a><small>${p.soon}</small>`}</div>`;
const page = (n, p) => `<section class="lead w-${n}">${scene(n)}<div class="name"><h1 tabindex="-1">${p.name}</h1><p>${p.title}${p.note ? ` ${p.note}` : ''}</p></div><div class="intro"><p>${p.intro}</p>${action(n, p)}</div></section>
<div class="work"><section class="toy ${p.toy}" id="toy" aria-label="Try it"></section>
<section class="rest"><div class="rows">${p.steps ? row(p.guide || 'Build your own', `${p.steps.length} steps with starter prompts`, guide(n, p), 'build') : ''}${p.shot ? row(...p.shot.slice(0, 2), `<img class="shot" src="img/${p.shot[2]}" alt="${p.shot[3]}" width="560" height="1209" loading="lazy">`) : ''}${p.reel ? row('Watch the video', p.watch || 'How I made it, on Instagram', reel(p.reel, p.title)) : ''}${p.wrong ? row('What went wrong', 'The parts that broke on me', `<ul>${p.wrong.map(w => `<li>${w}</li>`).join('')}</ul>`) : ''}${p.facts ? row('The numbers', 'What came out of it', `<dl>${p.facts.map(([a, b]) => `<div><dt>${b}</dt><dd>${a}</dd></div>`).join('')}</dl>`) : ''}${(p.more || []).map(([t, u]) => `<a class="row" href="${u}">${t}</a>`).join('')}</div>
<p class="made"><span>Built with</span>${p.made.map(([t, f]) => `<span>${logo(f)}${t}</span>`).join('')}</p>
${p.credit ? `<p class="credit">${p.credit}</p>` : ''}</section></div>
${p.screens ? `<section class="screens" aria-label="Screens from the app" tabindex="0">${p.screens.map(([f, alt]) => `<img src="img/${f}" alt="${alt}" width="488" height="1060" loading="lazy">`).join('')}</section>` : ''}
<nav class="others" aria-label="Other projects"><h2>More projects</h2>${shelf(names.filter(x => x !== n))}</nav>`;

// The header matches whatever color is under it.
const paint = () => {
  const c = $('project').hidden ? $('front').className : `w-${was}`;
  document.body.dataset.w = c || '';
  // Social logos go one color on the bright pages, so they stay readable.
  document.querySelectorAll('.social img').forEach(i => { i.src = i.src.replace(/(-white)?\.svg/, c ? '-white.svg' : '.svg'); });
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--bg').trim();
};
let was = '', homeY = 0;
history.scrollRestoration = 'manual'; // so going back lands where you left the shelf
const draw = () => {
  const [id, part] = location.hash.slice(1).split('/'), p = Object.hasOwn(PROJECTS, id) && PROJECTS[id], from = was;
  if (p && !from) homeY = scrollY;
  was = p ? id : '';
  $('front').hidden = !!p; $('project').hidden = !p; $('back').hidden = !p; $('foot').hidden = !p; $('homefoot').hidden = document.querySelector('header .social').hidden = !!p; // home already has the social buttons at the top
  document.title = p ? `${p.name.replaceAll('\u00a0', ' ')} | Gavin O'Brien` : id === 'about' ? "About | Gavin O'Brien" : title;
  document.querySelectorAll('.fly').forEach(e => e.classList.remove('fly'));
  scrollTo(0, p ? 0 : from ? homeY : scrollY);
  if (LOOK === 'stage' || p) setTimeout(paint);  if (!p && LOOK !== 'stage') document.body.dataset.w = '';
  if (p) {
    $('project').innerHTML = page(id, p); TOYS[p.toy]($('toy'));
    $('project').querySelector('.lead .scene').classList.add('fly');
    if (from !== id && ready) $('project').querySelector('h1').focus({preventScroll: true});
    // #closet/prompts opens the guide straight away. Good for links in captions.
    if (part === 'prompts' && p.steps) { const b = $('build'); b.open = true; b.scrollIntoView(); if (ready) b.firstElementChild.focus({preventScroll: true}); }
    return;
  }
  if (from) { const back = $('things').querySelector(`[data-to=${from}]`); back.firstElementChild.classList.add('fly'); back.focus({preventScroll: true}); }
  const open = ['about', 'watch', 'testers', 'prompts'].includes(id) && $(id);
  if (open) { open.open = true; open.scrollIntoView(); if (from) open.querySelector('summary').focus({preventScroll: true}); }
};
// Tapping a thing on the shelf carries it to the top of its page. Older browsers just switch.
let ready = false;
const show = () => {
  const to = [...document.querySelectorAll('main:not([hidden]) [data-to]')].find(a => a.hash === location.hash);
  if (!ready || still.matches || !document.startViewTransition) return draw();
  document.querySelectorAll('.fly').forEach(e => e.classList.remove('fly'));
  (to?.firstElementChild || document.querySelector('main:not([hidden]) .lead .scene'))?.classList.add('fly');
  document.startViewTransition(draw);
};
$('things').innerHTML = front[LOOK]();
// The page takes the color of the project in the middle of the screen.
if (LOOK === 'stage') {
  const s = $('slides'), dots = [...$('things').querySelectorAll('[data-go]')];
  const go = i => s.scrollTo({left: s.children[i].offsetLeft, behavior: still.matches ? 'auto' : 'smooth'});
  const at = () => {
    const i = Math.max(0, Math.min(names.length - 1, Math.round(s.scrollLeft / (s.clientWidth || 1))));
    $('front').className = `w-${names[i]}`;
    dots.forEach((d, j) => d.setAttribute('aria-pressed', i === j));
    [...s.children].forEach((c, j) => { c.tabIndex = i === j ? 0 : -1; c.classList.toggle('on', i === j); });
    paint();
  };
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  $('things').addEventListener('keydown', e => {
    const i = dots.findIndex(d => d.getAttribute('aria-pressed') === 'true'), to = i + (e.key === 'ArrowRight') - (e.key === 'ArrowLeft');
    if (to !== i && dots[to]) { e.preventDefault(); go(to); if (dots.includes(document.activeElement)) dots[to].focus({preventScroll: true}); }
  });
  s.addEventListener('scroll', at, {passive: true}); addEventListener('resize', at); setTimeout(at);
}
$('guides').innerHTML = GUIDES.map(([n, name]) => `<a class="row" href="/guides/${n}/"><span>${name}<small>${PROJECTS[n].steps.length} steps</small></span></a>`).join('');
$('reels').innerHTML = REELS.map(([code, name]) => row(name, '', reel(code, name))).join('');
addEventListener('hashchange', show); draw(); ready = true;

addEventListener('keydown', () => document.documentElement.dataset.keys = '', true);
addEventListener('pointerdown', () => delete document.documentElement.dataset.keys, true);

// Instagram only loads once someone opens the row.
document.addEventListener('toggle', e => {
  if (e.target.open) e.target.querySelectorAll(':scope > .in > iframe[data-src]').forEach(f => { f.src = f.dataset.src; f.removeAttribute('data-src'); });
}, true);

$('project').addEventListener('click', async e => {
  const b = e.target;
  if (b.dataset.turn) {
    const steps = [...b.closest('.guide').querySelectorAll('section')], i = steps.findIndex(s => !s.hidden) + +b.dataset.turn, turn = b.parentElement;
    steps.forEach((s, j) => s.hidden = j !== i);
    turn.children[0].disabled = !i; turn.children[1].textContent = `Step ${i + 1} of ${steps.length}`; turn.children[2].disabled = i === steps.length - 1;
    const h = steps[i].querySelector('h3'); h.focus({preventScroll: true});
    if (h.getBoundingClientRect().top < 0) h.scrollIntoView();
  }
  // The guides need a computer, and most people arrive on a phone. This opens the phone's share sheet, or copies the link.
  if (b.dataset.send) {
    const url = `https://gavinpobrien.com/?utm_source=phone&utm_medium=share&utm_campaign=${b.dataset.send}#${b.dataset.send}/prompts`, words = b.textContent;
    if (navigator.share) { try { await navigator.share({title: `${PROJECTS[b.dataset.send].name}: build your own`, url}); } catch {} return; }
    try { await navigator.clipboard.writeText(url); b.textContent = 'Link copied. Paste it in an email to yourself'; $('said').textContent = 'Link copied'; }
    catch { b.textContent = 'On your computer, open gavinpobrien.com/prompts'; }
    setTimeout(() => { b.textContent = words; $('said').textContent = ''; }, 5000);
    return;
  }
  if (!b.classList.contains('copy')) return;
  const pre = b.previousElementSibling;
  try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copied'; $('said').textContent = 'Prompt copied'; }
  catch { getSelection().selectAllChildren(pre); b.textContent = 'Selected, now copy it'; }
  setTimeout(() => { b.textContent = 'Copy prompt'; $('said').textContent = ''; }, 2000);
});

// Tester signups go to a Google Form in Gavin's account. Google doesn't let the page read its reply,
// so "Sent" means it left without a connection error.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScXUW2p8305o69WRz33yfWjptN3zPXA30_olbizbyRvtEopLQ/formResponse';
$('join').addEventListener('submit', async e => {
  e.preventDefault();
  const apps = [...e.target.querySelectorAll('[name=app]:checked')].map(c => c.value), say = $('joined'), button = e.target.querySelector('button');
  if (!apps.length) { say.textContent = 'Pick at least one app first.'; return; }
  button.disabled = true; say.textContent = 'Sending...';
  try {
    await fetch(FORM, {method: 'POST', mode: 'no-cors', body: new URLSearchParams({'entry.1273487628': $('email').value.trim(), 'entry.117408343': apps.join(', ')})});
    say.textContent = "Sent, thank you. I'll email you what happens next."; $('email').value = '';
  } catch { say.textContent = "That didn't send. Check your connection and try again."; }
  button.disabled = false;
});
}
