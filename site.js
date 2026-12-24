{
const $ = id => document.getElementById(id), names = Object.keys(PROJECTS);
$('board').innerHTML = DEALS.map(([p, n, d]) => `<li><b>${p}</b><span><strong>${n}</strong><small>${d}</small></span></li>`).join('') + `<li class="note">${DEALS_CHECKED}</li>`;

const reel = (code, title) => `<figure><iframe src="https://www.instagram.com/reel/${code}/embed/" title="${title}" loading="lazy" allowfullscreen></iframe><figcaption><a href="https://www.instagram.com/reel/${code}/">${title}: watch on Instagram</a></figcaption></figure>`;
$('reels').innerHTML = REELS.map(r => reel(...r)).join('');

const page = p => `
<section class="top ${p.band}"><div><h1>${p.title}</h1><p>${p.intro}</p><div class="btns">
${p.link ? `<a class="btn" href="${p.link[1]}">${p.link[0]}</a>` : `<strong>${p.soon}</strong>`}<button type="button" id="jump">Get the prompts</button></div>
</div>
<div class="art">${p.reel ? reel(p.reel, p.title) : p.art}</div></section>
<dl class="facts">${p.facts.map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')}</dl>
<section class="steps" id="steps"><h2>Steal this</h2><p class="need">${p.need} Change anything in [BRACKETS] to your own. I adapted these from what I used, so if you get stuck, paste the error back and ask Claude to fix it.</p>
${p.steps.map(([h, t, q]) => `<div class="step"><div><h3>${h}</h3><p>${t}</p></div>${q ? `<div class="prompt"><pre>${q}</pre><button type="button" class="copy">Copy prompt</button></div>` : ''}</div>`).join('')}</section>
<section class="wrong"><h2>What went wrong for me</h2><ul>${p.wrong.map(w => `<li>${w}</li>`).join('')}</ul><p>${p.credit}</p></section>
<nav class="next" aria-label="Other projects">${names.filter(n => PROJECTS[n] !== p).map(n => `<a class="${n}" href="#${n}">${PROJECTS[n].title}</a>`).join('')}</nav>`;

const show = () => {
  const id = location.hash.slice(1), p = Object.hasOwn(PROJECTS, id) && PROJECTS[id];
  document.querySelectorAll('header nav a').forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('home').hidden = !!p || id === 'about'; $('project').hidden = !p; $('about').hidden = id !== 'about';
  if (p) $('project').innerHTML = page(p);
  scrollTo(0, 0);
};
addEventListener('hashchange', show); show();

$('project').addEventListener('click', async e => {
  if (e.target.id === 'jump') $('steps').scrollIntoView();
  if (!e.target.classList.contains('copy')) return;
  const pre = e.target.previousElementSibling;
  try { await navigator.clipboard.writeText(pre.textContent); e.target.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren(pre); e.target.textContent = 'Selected, now copy it'; }
  setTimeout(() => e.target.textContent = 'Copy prompt', 2000);
});
}
