{
const $ = id => document.getElementById(id), names = Object.keys(PROJECTS);
const title = document.title, still = matchMedia('(prefers-reduced-motion:reduce)');

// The four things on the shelf. Home and the project pages share them.
const THINGS = {
  closet: '<img src="img/shelf-boots.webp" alt="" width="620" height="539">',
  training: '<img src="img/today.jpg" alt="" width="560" height="1209">',
  pint: '<svg viewBox="0 0 120 178" aria-hidden="true"><path d="M12 14H108L94 170Q93 178 84 178H36Q27 178 26 170Z" fill="#d9d2c4"/><path d="M17 42H103L91 164Q90 170 83 170H37Q30 170 29 164Z" fill="#ff9a1f"/><path d="M78 42H103L91 164Q90 170 83 170H70Z" fill="#e07800"/><path d="M14 24Q14 12 28 14Q36 4 50 11Q62 2 74 11Q88 5 94 15Q107 14 106 26V44Q98 54 88 46Q78 56 66 47Q52 57 42 47Q28 55 16 44Z" fill="#fff"/><path d="M32 62L39 150" stroke="#ffd08a" stroke-width="6" stroke-linecap="round"/></svg>',
  gym: '<svg viewBox="0 0 200 120" aria-hidden="true"><rect x="40" y="48" width="120" height="24" fill="#12a78a"/><rect width="44" height="120" x="8" rx="20" fill="#1fdcb8"/><path d="M36 2Q52 6 52 22V98Q52 114 36 118Z" fill="#12a78a"/><rect width="44" height="120" x="148" rx="20" fill="#1fdcb8"/><path d="M176 2Q192 6 192 22V98Q192 114 176 118Z" fill="#12a78a"/></svg>',
};
const shelf = list => `<ul class="shelf">${list.map(n => `<li><a href="#${n}" data-to="${n}"><span class="thing ${n}">${THINGS[n]}</span><span class="tag"><strong>${PROJECTS[n].title}</strong><small>${PROJECTS[n].name}</small></span></a></li>`).join('')}</ul>`;
const reel = (code, name) => `<iframe data-src="https://www.instagram.com/reel/${code}/embed/" title="${name}" allowfullscreen></iframe><p><a href="https://www.instagram.com/reel/${code}/">Watch it on Instagram</a></p>`;
const row = (name, hint, inside, id = '') => `<details${id && ` id="${id}"`}><summary><span>${name}<small>${hint}</small></span></summary><div class="in">${inside}</div></details>`;

const guide = p => `<p>${p.need} Change anything in [BRACKETS] to your own. If you get stuck, paste the error back and ask Claude to fix it.</p>
<div class="guide">${p.steps.map(([h, t, q], i) => `<section${i ? ' hidden' : ''}><h3 tabindex="-1">${h}</h3><p>${t}</p>${q ? `<div class="prompt"><pre>${q}</pre><button type="button" class="btn copy">Copy prompt</button></div>` : ''}</section>`).join('')}
<div class="turn"><button type="button" data-turn="-1" disabled>Back</button><span>Step 1 of ${p.steps.length}</span><button type="button" data-turn="1">Next</button></div></div>`;

const page = (n, p) => `<section class="lead"><div class="thing ${n}">${THINGS[n]}</div><div><h1 tabindex="-1">${p.title}</h1><p>${p.intro}</p></div></section>
<div class="work"><section class="toy ${p.toy}" id="toy" aria-label="Try it"></section>
<section class="rest"><div class="btns">${p.link ? `<a class="btn" href="${p.link[1]}">${p.link[0]}</a>` : `<p>${p.soon}</p><a class="btn" href="#testers">Test it before it's out</a>`}</div>
<div class="rows">${p.steps ? row('Build your own', `${p.steps.length} steps with prompts to copy`, guide(p), 'build') : ''}${p.reel ? row('Watch the video', 'How I made it, on Instagram', reel(p.reel, p.title)) : ''}${p.wrong ? row('What went wrong', 'The parts that broke on me', `<ul>${p.wrong.map(w => `<li>${w}</li>`).join('')}</ul>`) : ''}${p.facts ? row('The numbers', 'What came out of it', `<dl>${p.facts.map(([a, b]) => `<div><dt>${b}</dt><dd>${a}</dd></div>`).join('')}</dl>`) : ''}${(p.more || []).map(([t, u]) => `<a class="row" href="${u}">${t}</a>`).join('')}</div>
${p.credit ? `<p class="credit">${p.credit}</p>` : ''}</section></div>
<nav class="others" aria-label="Other projects"><h2>What else is on the shelf</h2>${shelf(names.filter(x => x !== n))}</nav>`;

let was = '';
const draw = () => {
  const id = location.hash.slice(1), p = Object.hasOwn(PROJECTS, id) && PROJECTS[id], from = was;
  was = p ? id : '';
  $('front').hidden = !!p; $('project').hidden = !p; $('back').hidden = !p;
  document.title = p ? `${p.title} | Gavin O'Brien` : id === 'about' ? "About | Gavin O'Brien" : title;
  document.querySelectorAll('.fly').forEach(e => e.classList.remove('fly'));
  scrollTo(0, 0);
  if (p) {
    $('project').innerHTML = page(id, p); TOYS[p.toy]($('toy'));
    $('project').querySelector('.lead .thing').classList.add('fly');
    if (from !== id && ready) $('project').querySelector('h1').focus({preventScroll: true});
    return;
  }
  if (from) { const back = $('things').querySelector(`[data-to=${from}]`); back.firstElementChild.classList.add('fly'); back.focus({preventScroll: true}); }
  const open = ['about', 'watch', 'testers'].includes(id) && $(id);
  if (open) { open.open = true; open.scrollIntoView(); }
};
// Tapping a thing on the shelf carries it to the top of its page. Older browsers just switch.
let ready = false;
const show = () => {
  const to = [...document.querySelectorAll('main:not([hidden]) [data-to]')].find(a => a.hash === location.hash);
  if (!ready || still.matches || !document.startViewTransition) return draw();
  document.querySelectorAll('.fly').forEach(e => e.classList.remove('fly'));
  (to?.firstElementChild || document.querySelector('main:not([hidden]) .lead .thing'))?.classList.add('fly');
  document.startViewTransition(draw);
};
$('things').innerHTML = shelf(names);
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
  if (!b.classList.contains('copy')) return;
  const pre = b.previousElementSibling;
  try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren(pre); b.textContent = 'Selected, now copy it'; }
  setTimeout(() => b.textContent = 'Copy prompt', 2000);
});

// Tester signups go to a Google Form in Gavin's account. Google doesn't let the page read its reply,
// so "You're in" means the email was sent without a connection error.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScXUW2p8305o69WRz33yfWjptN3zPXA30_olbizbyRvtEopLQ/formResponse';
$('join').addEventListener('submit', async e => {
  e.preventDefault();
  const apps = [...e.target.querySelectorAll('[name=app]:checked')].map(c => c.value), say = $('joined'), button = e.target.querySelector('button');
  if (!apps.length) { say.textContent = 'Pick at least one app first.'; return; }
  button.disabled = true; say.textContent = 'Sending...';
  try {
    await fetch(FORM, {method: 'POST', mode: 'no-cors', body: new URLSearchParams({'entry.1273487628': $('email').value.trim(), 'entry.117408343': apps.join(', ')})});
    say.textContent = "You're in. I'll email you when there's a version to try."; $('email').value = '';
  } catch { say.textContent = "That didn't send. Check your connection and try again."; }
  button.disabled = false;
});
}
