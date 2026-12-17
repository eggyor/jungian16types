/* 電腦版的文章預覽窗：點文章連結時先看重點，再決定要不要前往正文。
   內容與理論文章字典相同（/article-previews.json）。手機維持原本的做法。
   適用：文章正文的站內文章連結（.article-body）、煉金工房的延伸閱讀（#articles）。 */
(() => {
  const script = document.currentScript;
  const wide = matchMedia('(min-width:901px)');
  const scope = '.article-body a[href], #articles a.card[href]';
  if (!document.querySelector('.article-body, #articles')) return;
  let data = null, dialog = null, opener = null;

  const clean = p => decodeURI(p).replace(/index\.html$/, '');
  const load = () => data || (data = fetch(script.dataset.src).then(r => { if (!r.ok) throw new Error('previews'); return r.json(); }).then(json => {
    const map = new Map();
    const add = it => { const k = clean(new URL(it.url, location.origin).pathname); if (!map.has(k)) map.set(k, []); map.get(k).push(it); };
    (function walk(o) {
      if (Array.isArray(o)) o.forEach(walk);
      else if (o && typeof o === 'object') { if (o.url && o.pv) add(o); else Object.values(o).forEach(walk); }
    })(json.dictionary);
    json.posts.forEach(add);
    return map;
  }).catch(e => { data = null; throw e; }));

  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'apv'; dialog.setAttribute('aria-labelledby', 'apv-title');
    dialog.innerHTML = '<div class="apv-top"><span class="apv-where"></span><button type="button" class="apv-x" aria-label="關閉預覽">×</button></div>'
      + '<h2 id="apv-title"></h2><p class="apv-en"></p><div class="apv-meta"></div><div class="apv-text"></div>'
      + '<div class="apv-act"><button type="button" class="apv-close">關閉</button><a class="apv-read">閱讀全文 →</a></div>';
    document.body.append(dialog);
    dialog.querySelectorAll('button').forEach(b => b.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { document.documentElement.classList.remove('apv-lock'); if (opener) opener._quietUntil = performance.now() + 500; });
  }
  function show(it, link) {
    if (!dialog) build();
    const q = s => dialog.querySelector(s);
    q('.apv-where').textContent = it.where || '';
    q('h2').textContent = it.t;
    q('.apv-en').textContent = it.en || ''; q('.apv-en').hidden = !it.en;
    q('.apv-meta').replaceChildren(...(it.meta || []).map(m => { const s = document.createElement('span'); s.textContent = m; return s; }));
    q('.apv-meta').hidden = !(it.meta && it.meta.length);
    q('.apv-text').replaceChildren(...it.pv.map(l => { const p = document.createElement('p'); p.textContent = l; if (/^(・|\d+\.\s)/.test(l)) p.className = 'li'; return p; }));
    const read = q('.apv-read'); read.href = link.href;
    if (link.target) { read.target = link.target; read.rel = 'noopener'; } else { read.removeAttribute('target'); read.removeAttribute('rel'); }
    opener = link; link._quietUntil = Infinity;   /* 預覽窗開著時，不顯示滑過的小窗 */
    document.documentElement.classList.add('apv-lock');
    dialog.showModal(); dialog.scrollTop = 0; read.focus({preventScroll: true});
  }
  const same = link => link.origin === location.origin && !(clean(link.pathname) === clean(location.pathname)) && !link.querySelector('img');
  document.addEventListener('pointerover', e => { if (wide.matches && e.target.closest?.(scope)) load().catch(() => {}); }, {passive: true});
  document.addEventListener('click', e => {
    const link = e.target.closest?.(scope);
    if (!link || !wide.matches || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !same(link)) return;
    if (link.closest('.ax, .mp')) return;
    e.preventDefault();
    const go = () => { if (link.target) window.open(link.href, link.target, 'noopener'); else location.href = link.href; };
    load().then(map => {
      const list = map.get(clean(link.pathname));
      if (!list) return go();
      const word = (link._term ? link._term.term : link.textContent).replace(/\s/g, '');
      show(list.find(it => [it.t, ...(it.b || [])].some(w => w.replace(/\s/g, '') === word)) || list[0], link);
    }).catch(go);
  });
})();
