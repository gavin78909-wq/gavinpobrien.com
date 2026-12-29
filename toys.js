// The things people can play with. Each one gets an empty box and fills it.
const TOYS = {
  // Outfits from my closet. The pictures and notes are in toy-data.js.
  closet(box) {
    const kinds = [...new Set(LOOKS.map(l => l[0]))], at = {};
    let kind = kinds[0];
    box.innerHTML = `<div class="pick" role="group" aria-label="Where are you going?">${kinds.map(k => `<button type="button" data-kind="${k}">${k}</button>`).join('')}</div>
<div class="lay"></div><div class="say" role="status"></div><button type="button" class="btn line go">Show me another outfit</button>`;
    const draw = () => {
      const list = LOOKS.filter(l => l[0] === kind), [, temp, name, note, pieces] = list[(at[kind] || 0) % list.length];
      const pics = spot => pieces.filter(p => p[0] === spot).map(([, pic, alt, w, h]) => `<img src="img/closet/${pic}.webp" alt="${alt}" width="${w}" height="${h}">`).join('');
      box.querySelector('.lay').innerHTML = `<div class="tops n${pieces.filter(p => p[0] === 'top').length}">${pics('top')}</div><div class="low">${pics('pants')}${pics('shoes')}</div>`;
      box.querySelector('.say').innerHTML = `<strong>${name}, for about\u00a0${temp}°F</strong><p>${note}</p>`;
      box.querySelectorAll('[data-kind]').forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === kind));
    };
    box.addEventListener('click', e => {
      if (e.target.dataset.kind) kind = e.target.dataset.kind;
      else if (e.target.classList.contains('go')) at[kind] = (at[kind] || 0) + 1;
      else return;
      draw();
    });
    draw();
  },

  // The same scoring Orbit uses (orbit-app, Shared/Engine.swift, readiness). If the app's rule changes, change it here.
  training(box) {
    const signs = [['Heart rate variability', 3, 0], ['Resting heart rate', 2, 0], ['Sleep', 3, 2], ['Recent training', 2, 0]];
    const words = ['Good', 'Watch', 'Poor'], points = [100, 55, 15];
    const lines = {'Ready': 'A hard session is fine today.', 'Maintain': 'Train as planned, nothing extra.', 'Train easy': 'Keep it short and easy.', 'Rest': 'Rest, or move very lightly.'};
    box.innerHTML = `<div class="score"><b></b><div role="status"><strong></strong><p></p></div></div>
<ul class="signs">${signs.map(([n], i) => `<li><button type="button" data-i="${i}"><span>${n}</span><em></em><i aria-hidden="true"><u></u><u></u><u></u></i></button></li>`).join('')}</ul><p class="hint">Three short nights, and everything else looks good. Tap any line to change it. The app uses the same scoring.</p>`;
    const draw = () => {
      const score = Math.round(signs.reduce((t, s) => t + s[1] * points[s[2]], 0) / signs.reduce((t, s) => t + s[1], 0));
      const verdict = score >= 80 ? 'Ready' : score >= 65 ? 'Maintain' : score >= 45 ? 'Train easy' : 'Rest';
      box.querySelector('b').textContent = score;
      box.querySelector('strong').textContent = verdict;
      box.querySelector('.score p').textContent = lines[verdict];
      box.querySelectorAll('.signs button').forEach((b, i) => { b.dataset.level = signs[i][2]; b.querySelector('em').textContent = words[signs[i][2]]; });
    };
    box.addEventListener('click', e => {
      const b = e.target.closest('.signs button');
      if (b) { signs[b.dataset.i][2] = (signs[b.dataset.i][2] + 1) % 3; draw(); }
    });
    draw();
  },

  // A few bars per neighborhood from the app's data. The list is in toy-data.js.
  pint(box) {
    let n = 0;
    box.innerHTML = `<label for="hood">Where are you?</label><select id="hood">${Object.keys(BARS).map(a => `<option${a === 'Bushwick' ? ' selected' : ''}>${a}</option>`).join('')}</select>
<div class="tab" role="status"></div><button type="button" class="btn line go">Find another one</button><p class="hint">A small sample from the app, checked in December 2026. Prices change, so ask before you order.</p>`;
    const hood = box.querySelector('select'), go = box.querySelector('.go');
    const draw = () => {
      const list = BARS[hood.value], [price, place, beer, when] = list[n % list.length];
      box.querySelector('.tab').innerHTML = `<b>${price}</b><div><strong>${place}</strong><p>${beer}<br>${when}</p></div>`;
      go.hidden = list.length < 2;
    };
    hood.addEventListener('change', () => { n = 0; draw(); });
    go.addEventListener('click', () => { n++; draw(); });
    draw();
  },

  // The same rule my script uses (AIS-OS, scripts/instagram-replies): only the whole word counts. Nothing typed here is sent or saved.
  dm(box) {
    const replies = ['Sent! Check your DMs.', 'Just messaged you the link.', 'Check your messages, it\'s there.'];
    let n = 0;
    box.innerHTML = `<form><label for="comment">Comment 2027 on my video</label><input id="comment" maxlength="60" autocomplete="off" value="2027 please"><button class="btn line go">Post the comment</button></form>
<div class="chat" role="status"></div><p class="hint">This is a copy to play with. Nothing is posted, sent or saved.</p>`;
    const chat = box.querySelector('.chat'), input = box.querySelector('input');
    const draw = () => {
      const hit = /\b2027\b/.test(input.value);
      chat.innerHTML = hit ? `<span>The reply under it</span><p>${replies[n++ % replies.length]}</p><span>The DM</span><p>Hey, thanks for the comment. You can find all the prompts here. <b>Get the prompts</b></p>`
        : '<span>No DM</span><p class="none">It only answers the word 2027. I read this one myself.</p>';
    };
    box.querySelector('form').addEventListener('submit', e => { e.preventDefault(); draw(); });
    draw();
  },

  // A small copy of the app's own rule, for 8 to 12 reps and 5 lb steps:
  // the least extra work that still beats your last set.
  gym(box) {
    const val = {weight: 135, reps: 9}, step = {weight: 5, reps: 1}, max = {weight: 500, reps: 12}, min = {weight: 45, reps: 5};
    box.innerHTML = `<p class="ask">What did you lift last time?</p>${['weight', 'reps'].map(k => `<div class="dial"><span>${k === 'weight' ? 'Pounds' : 'Reps'}</span><button type="button" data-k="${k}" data-d="-1" aria-label="${k === 'weight' ? 'Less weight' : 'Fewer reps'}">−</button><output id="${k}"></output><button type="button" data-k="${k}" data-d="1" aria-label="More ${k}">+</button></div>`).join('')}
<div class="next-set" role="status"><span>Next time</span><b></b><p>The smallest step that still beats your last set.</p></div>`;
    const draw = () => {
      const [w, r] = nextSet(val.weight, val.reps);
      for (const k in val) {
        box.querySelector('#' + k).textContent = val[k];
        box.querySelectorAll(`[data-k=${k}]`).forEach(b => b.disabled = b.dataset.d > 0 ? val[k] >= max[k] : val[k] <= min[k]);
      }
      box.querySelector('b').textContent = `${w} lb for ${r}`;
    };
    box.addEventListener('click', e => {
      const {k, d} = e.target.dataset;
      if (k) { val[k] = Math.min(max[k], Math.max(min[k], val[k] + d * step[k])); draw(); }
    });
    draw();
  },
};

function nextSet(lastW, lastR) {
  const e1rm = (w, r) => w * (1 + r / 30), last = e1rm(lastW, lastR), tiny = 1e-9;
  const beat = w => { let r = Math.max(8, Math.ceil(30 * (last / w - 1))); while (e1rm(w, r) <= last + tiny) r++; return r; };
  const near = [lastW];
  for (let w = Math.max(5, Math.ceil(lastW * .9 / 5 - tiny) * 5); w <= lastW * 1.1 + tiny; w += 5) if (w !== lastW) near.push(w);
  const least = sets => sets.reduce((best, s) => {
    const e = e1rm(...s), b = best && e1rm(...best);
    if (e <= last + tiny) return best;
    return !best || e < b - tiny || (Math.abs(e - b) <= tiny && Math.abs(s[0] - lastW) < Math.abs(best[0] - lastW)) ? s : best;
  }, null);
  const inRange = near.map(w => [w, beat(w)]).filter(s => s[1] <= 12);
  if (lastR < 12) inRange.push([lastW, lastR + 1]);
  return least(inRange) || least([...near.filter(w => w > lastW), lastW + 5].map(w => [w, beat(w)]));
}
