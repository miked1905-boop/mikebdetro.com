'use strict';

// Use normal anchors for external destinations, including when scripts are disabled.
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  toggleNav(open);
  if (open) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleNav(false);
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) toggleNav(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleNav(false);
    menu.focus();
  }
});
window.matchMedia('(min-width: 761px)').addEventListener?.('change', () => toggleNav(false));

const toast = document.querySelector('#toast');
let toastTimer;
async function copyDiscord() {
  clearTimeout(toastTimer);
  try {
    await navigator.clipboard.writeText('return3');
    toast.textContent = 'Copied Discord username · return3';
  } catch {
    toast.textContent = 'Discord · @return3';
  }
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 3600);
}
document.querySelectorAll('[data-discord]').forEach(button => button.addEventListener('click', copyDiscord));

// Never fetch third-party posts until the visitor asks for proof.
const viewer = document.querySelector('#receipt');
const proofBody = viewer.querySelector('.proof-body');
if (typeof viewer.showModal === 'function') {
  document.querySelectorAll('[data-receipt]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const { source, heading, period } = link.dataset;
      const media = document.createElement(source ? 'img' : 'iframe');
      viewer.querySelector('#receipt-title').textContent = heading;
      viewer.querySelector('#receipt-date').textContent = period;
      viewer.querySelector('#original').href = link.href;
      if (source) {
        media.alt = 'Original dashboard for ' + heading + ' · ' + period;
        media.src = source;
      } else {
        media.title = 'Original OFM Printery post · ' + heading;
        media.referrerPolicy = 'no-referrer';
        media.src = link.href + '?embed=1&mode=tme&dark=1';
      }
      proofBody.replaceChildren(media);
      viewer.showModal();
      event.preventDefault();
    });
  });
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => proofBody.replaceChildren());
}

// Keep the title and watch link usable if a YouTube preview is unavailable.
document.querySelectorAll('.poster img, .mini-film img').forEach(img => {
  function fallback() {
    if (img.src.includes('/maxresdefault.jpg')) {
      img.src = img.src.replace('/maxresdefault.jpg', '/hqdefault.jpg');
    } else if (img.src.includes('i.ytimg.com')) {
      img.src = 'assets/mike-hoodie.jpg';
    } else {
      img.hidden = true;
    }
  }
  img.addEventListener('error', fallback);
  if (img.complete && !img.naturalWidth) fallback();
});
