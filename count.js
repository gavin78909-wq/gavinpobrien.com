// Counts visits with Google Analytics. Reports: analytics.google.com, property "gavinpobrien.com".
// Never send anything a visitor types, such as an email address.
{
const ID = 'G-21V5ECDFFJ', query = new URLSearchParams(location.search);
let store = {}; try { store = localStorage; } catch {}
if (query.has('me')) store.me = '1'; // Open gavinpobrien.com/?me once on a device to stop counting it.

if (location.hostname === 'gavinpobrien.com' && !navigator.webdriver && !store.me || window.COUNT_TEST) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  // No ad tracking anywhere, and no cookies where the law wants a yes first.
  gtag('consent', 'default', {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted'});
  gtag('consent', 'default', {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', region: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH']});
  gtag('js', new Date());
  gtag('config', ID, {allow_google_signals: false, allow_ad_personalization_signals: false});

  // Short links such as /prompts/ save where the visitor came from before they forward.
  let saved = ''; try { saved = sessionStorage.came || ''; sessionStorage.removeItem('came'); } catch {}
  const from = (saved || document.referrer).split('/')[2] || '';
  // A link with no tags still says Instagram or TikTok when their app opened it.
  if (!query.has('utm_source')) {
    const app = [['instagram', /instagram/i], ['tiktok', /tiktok|musical_ly|bytedance/i]].find(([, find]) => find.test(navigator.userAgent) || find.test(from));
    if (app) { query.set('utm_source', app[0]); query.set('utm_medium', 'social'); }
    else if (saved && from !== location.hostname) { query.set('utm_source', from); query.set('utm_medium', 'referral'); }
  }
  // Google's tag reads the address by itself and counts the first page. So the tags go in the address first,
  // and come off again after, so a copied link doesn't count as the post it came from.
  const address = q => history.replaceState(null, '', location.pathname + (String(q) && `?${q}`) + location.hash);
  if (query.has('utm_source')) address(query);
  const clean = () => { const left = new URLSearchParams(location.search); [...left.keys()].filter(k => k.startsWith('utm_')).forEach(k => left.delete(k)); if (location.search.includes('utm_')) address(left); };
  const tag = document.createElement('script'); tag.async = true; tag.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  tag.onload = tag.onerror = () => setTimeout(clean, 3000);
  document.head.append(tag);

  const projects = typeof PROJECTS === 'undefined' ? {} : PROJECTS;
  const place = () => {
    if (location.pathname !== '/') return [location.pathname, document.title.split(' | ')[0]];
    const [id, part] = location.hash.slice(1).split('/');
    if (Object.hasOwn(projects, id)) { const guide = part === 'prompts' && projects[id].steps; return [`/${id}/${guide ? 'prompts/' : ''}`, projects[id].name + (guide ? ' prompts' : '')]; }
    return ({prompts: ['/prompts/', 'Copy the prompts'], watch: ['/watch/', 'Watch me build'], testers: ['/testers/', 'Test my apps'], about: ['/about/', "Who's Gavin?"]})[id] || ['/', 'Home'];
  };
  // The first page is already counted, unless it is a page inside the site, such as /#closet.
  let last = location.pathname;
  const view = () => {
    const [path, name] = place();
    if (path === last) return;
    gtag('event', 'page_view', {page_location: `https://gavinpobrien.com${path}`, page_title: name, page_referrer: `https://gavinpobrien.com${last}`});
    last = path;
  };
  view(); addEventListener('hashchange', view);

  const project = () => { const id = document.body.dataset.guide || location.hash.slice(1).split('/')[0]; return document.body.dataset.guide || Object.hasOwn(projects, id) ? id : 'none'; };
  const count = (name, item) => gtag('event', name, {project: project(), item: String(item).trim().slice(0, 90)});

  document.addEventListener('click', e => {
    const copy = e.target.closest('.copy'), link = e.target.closest('a[href]');
    const send = e.target.closest('[data-send]');
    if (send) count('send_guide', send.dataset.send);
    if (copy) count('copy_prompt', copy.closest('section')?.querySelector('h2,h3')?.textContent || 'prompt');
    if (!link) return;
    if (link.protocol === 'mailto:') count('email_tap', 'support');
    else if (link.hostname === 'apps.apple.com') count('app_store_tap', link.pathname.includes('6850057753') ? 'Orbit' : 'Progressive Overload');
    else if (link.hostname !== location.hostname) count('link_tap', link.hostname + link.pathname);
  }, true);
  document.addEventListener('toggle', e => {
    if (!e.target.open || !e.target.matches('details')) return;
    if (e.target.id === 'build') count('open_guide', projects[project()]?.name || 'guide');
    else count('open_row', e.target.querySelector('summary span').firstChild.textContent);
  }, true);
  if (document.body.dataset.guide) count('open_guide', document.title.split(' | ')[0]);
  const tried = new Set();
  document.addEventListener('click', e => { if (e.target.closest('.toy button') && !tried.has(project())) { tried.add(project()); count('try_it', project()); } }, true);
  document.getElementById('join')?.addEventListener('submit', e => {
    const apps = [...e.target.querySelectorAll('[name=app]:checked')].map(c => c.value);
    if (apps.length) count('tester_signup', apps.join(', '));
  });
}
}
