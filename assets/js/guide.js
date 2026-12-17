(function () {
  'use strict';
  var root = document.querySelector('[data-guide]');
  if (!root) return;
  var all = function (selector, scope) { return Array.prototype.slice.call((scope || root).querySelectorAll(selector)); };
  var KEY = 'jungian16-guide-read';

  /* 已讀記號：只存在讀者自己的瀏覽器 */
  var read = [];
  try { read = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  if (!Array.isArray(read)) read = [];
  var checks = all('button[data-read]');
  function drawRead() {
    checks.forEach(function (button) {
      var on = read.indexOf(button.dataset.read) >= 0;
      button.setAttribute('aria-pressed', String(on));
    });
    all('[data-done]')[0].textContent = checks.filter(isRead).length;
    all('[data-station]').forEach(function (station) {
      var items = all('button[data-read]', station);
      all('[data-count]', station)[0].textContent = items.filter(isRead).length + ' / ' + items.length;
    });
  }
  function isRead(button) { return button.getAttribute('aria-pressed') === 'true'; }
  checks.forEach(function (button) {
    button.addEventListener('click', function () {
      var key = button.dataset.read, at = read.indexOf(key);
      if (at >= 0) read.splice(at, 1); else read.push(key);
      try { localStorage.setItem(KEY, JSON.stringify(read)); } catch (e) {}
      drawRead();
    });
  });
  drawRead();

  /* 三條路線：像分頁一樣，一次只顯示一條。#quiz、#mbti、#s1 至 #s6 會打開所屬的分頁 */
  var html = document.documentElement, tabs = all('[data-tab]'), panels = all('[data-panel]');
  function showTab(name) {
    var changed = html.getAttribute('data-gd-tab') !== name;
    html.setAttribute('data-gd-tab', name);
    tabs.forEach(function (tab) {
      var on = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    if (changed) panels.forEach(function (panel) { panel.classList.toggle('gd-in', panel.dataset.panel === name); });
  }
  function chooseTab(tab) {
    showTab(tab.dataset.tab);
    try { history.replaceState(null, '', location.pathname + (tab.dataset.tab === 'route' ? '' : location.search + '#' + tab.dataset.tab)); } catch (e) {}
  }
  all('[data-tabs]')[0].setAttribute('role', 'tablist');
  tabs.forEach(function (tab, index) {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', tab.dataset.tab);
    tab.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault(); /* 原地切換，頁面不跳動 */
      chooseTab(tab);
    });
    tab.addEventListener('keydown', function (event) {
      var step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (event.key === ' ') { event.preventDefault(); chooseTab(tab); }
      if (!step) return;
      event.preventDefault();
      var next = tabs[(index + step + tabs.length) % tabs.length];
      next.focus();
      chooseTab(next);
    });
  });
  panels.forEach(function (panel) {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', 'tab-' + panel.dataset.panel);
  });
  showTab(html.getAttribute('data-gd-tab') || 'route');
  window.addEventListener('hashchange', function () {
    var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (location.hash === '' || target === root) return showTab('route');
    var panel = target && target.closest('[data-panel]');
    if (!panel) return;
    showTab(panel.dataset.panel);
    target.scrollIntoView();
  });

  /* 手機摺疊：同一組一次只展開一項 */
  function setOpen(box, open) {
    box.classList.toggle('is-open', open);
    var button = box.querySelector('[data-fold]');
    if (button) button.setAttribute('aria-expanded', String(open));
  }
  function siblings(box) { return all(box.hasAttribute('data-station') ? '[data-station]' : '.gd-q'); }
  all('[data-fold]').forEach(function (button) {
    button.addEventListener('click', function () {
      var box = button.closest('[data-station],.gd-q'), open = !box.classList.contains('is-open');
      var before = button.getBoundingClientRect().top;
      siblings(box).forEach(function (other) { setOpen(other, other === box && open); });
      window.scrollBy(0, button.getBoundingClientRect().top - before); /* 上方收起時，按鈕留在原位 */
    });
  });
  function openFromHash() {
    var target = /^#s\d+$/.test(location.hash) && document.getElementById(location.hash.slice(1));
    if (!target) return;
    siblings(target).forEach(function (other) { setOpen(other, other === target); });
    if (window.matchMedia('(max-width:760px)').matches) target.scrollIntoView();
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();

  /* 類型短路線；/guide/?type=Ti#quiz 或 ?type=IT 會直接選好 */
  var types = all('[data-type]');
  function pick(code) {
    types.forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.type === code)); });
    all('[data-path]').forEach(function (path) { path.hidden = path.dataset.path !== code; });
  }
  types.forEach(function (button) { button.addEventListener('click', function () { pick(button.dataset.type); }); });
  var wanted = new URLSearchParams(location.search).get('type');
  types.forEach(function (button) { if (wanted && (button.dataset.type === wanted || button.dataset.fn === wanted)) pick(button.dataset.type); });

  /* 電腦版滾動浮現：只處理畫面以下的內容，首屏不會閃動 */
  if (!('IntersectionObserver' in window) || !window.matchMedia('(min-width:761px) and (prefers-reduced-motion:no-preference)').matches) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var element = entry.target;
      observer.unobserve(element);
      element.classList.add('gd-show');
      element.classList.remove('gd-wait');
      setTimeout(function () { element.classList.remove('gd-show'); }, 1500);
    });
  }, { rootMargin: '100000px 0px -3% 0px' }); /* 上方留大邊界：跳到錨點時，略過的內容也會顯示 */
  all('[data-reveal]').forEach(function (element) {
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    element.classList.add('gd-wait');
    observer.observe(element);
  });
})();
