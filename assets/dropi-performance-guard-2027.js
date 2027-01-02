/* DROPI — performance & image resilience layer (non-destructive) */
(() => {
  'use strict';
  if (window.__dropiPerformanceGuard2027) return;
  window.__dropiPerformanceGuard2027 = true;

  const PRIORITY = 5;
  const processed = new WeakSet();

  function tuneImages(root = document) {
    const images = root.querySelectorAll ? root.querySelectorAll('img') : [];
    let index = 0;
    images.forEach(img => {
      if (processed.has(img)) return;
      processed.add(img);
      index += 1;
      img.decoding = 'async';
      const isPriority = img.hasAttribute('fetchpriority') &&
        img.getAttribute('fetchpriority') === 'high';
      const inHero = !!img.closest('.hero, .af27-hero, .dropi-world-hero, #dropi-splash');
      if (!isPriority && !inHero && index > PRIORITY) {
        img.loading = 'lazy';
        if (!img.hasAttribute('fetchpriority')) img.setAttribute('fetchpriority', 'low');
      }
      img.addEventListener('error', () => {
        img.classList.add('dropi-image-unavailable');
        const parent = img.parentElement;
        if (parent) parent.classList.add('dropi-has-image-error');
      }, { once: true });
      img.addEventListener('load', () => {
        img.classList.remove('dropi-image-unavailable');
        if (img.parentElement) img.parentElement.classList.remove('dropi-has-image-error');
      }, { once: true });
    });
  }

  function installStyles() {
    if (document.getElementById('dropi-performance-guard-styles')) return;
    const style = document.createElement('style');
    style.id = 'dropi-performance-guard-styles';
    style.textContent = [
      '.dropi-has-image-error{background-color:#eeeae2!important;background-image:linear-gradient(135deg,#f3f0e9,#e4e8e2)!important}',
      'img.dropi-image-unavailable{opacity:0!important}',
      '@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}}'
    ].join('');
    document.head.appendChild(style);
  }

  function start() {
    installStyles();
    tuneImages();
    if ('MutationObserver' in window) {
      const observer = new MutationObserver(records => {
        records.forEach(record => record.addedNodes.forEach(node => {
          if (node.nodeType === 1) {
            if (node.matches && node.matches('img')) tuneImages(node.parentElement || document);
            else tuneImages(node);
          }
        }));
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener('pageshow', () => tuneImages(), { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else start();
})();
