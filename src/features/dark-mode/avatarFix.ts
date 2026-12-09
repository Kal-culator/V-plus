const AVATAR_ATTR = 'data-vh-avatar';

function tagAvatar(): void {
  const nav = document.querySelector('nav#vtopHeader');
  if (!nav || nav.querySelector(`img[${AVATAR_ATTR}]`)) {
    return;
  }
  for (const img of nav.querySelectorAll('img')) {
    const r = img.getBoundingClientRect();
    if (r.width >= 20 && r.left > window.innerWidth / 2) {
      img.setAttribute(AVATAR_ATTR, 'true');
      return;
    }
  }
}

let timer: number | undefined;
let started = false;
function schedule(): void {
  window.clearTimeout(timer);
  timer = window.setTimeout(tagAvatar, 80);
}

function start(): void {
  if (started || !document.body) {
    return;
  }
  started = true;
  schedule();
  window.addEventListener('load', schedule);
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
