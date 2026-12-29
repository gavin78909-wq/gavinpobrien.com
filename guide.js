// The buttons on the guide pages.
{
const said = document.getElementById('said');
document.addEventListener('click', async e => {
  const b = e.target.closest('button'), words = b?.textContent;
  if (!b) return;
  if (b.classList.contains('copy')) {
    const pre = b.previousElementSibling;
    try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copied'; said.textContent = 'Prompt copied'; }
    catch { getSelection().selectAllChildren(pre); b.textContent = 'Selected, now copy it'; }
  } else if (b.dataset.send) {
    const url = `${location.origin}${location.pathname}?utm_source=phone&utm_medium=share&utm_campaign=${b.dataset.send}`;
    if (navigator.share) { try { await navigator.share({title: document.title, url}); } catch {} return; }
    try { await navigator.clipboard.writeText(url); b.textContent = 'Link copied. Paste it in an email to yourself'; said.textContent = 'Link copied'; }
    catch { b.textContent = `On your computer, open gavinpobrien.com${location.pathname}`; }
  } else return;
  setTimeout(() => { b.textContent = words; said.textContent = ''; }, 4000);
});
}
