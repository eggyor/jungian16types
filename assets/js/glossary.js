/* 術語一句話解釋：資料在 _data/glossary.yml。
   手機：點術語在底部顯示一條解釋（最高佔畫面六分之一）；電腦：沿用滑過連結的小窗。 */
(() => {
  const source = document.getElementById('glossary-data');
  const body = document.querySelector('.article-body');
  if (!source || !body) return;
  const terms = JSON.parse(source.textContent);
  const norm = s => (s || '').replace(/[\s*]/g, '').replace(/\(/g, '（').replace(/\)/g, '）');
  const byText = new Map();
  terms.forEach(t => [t.term, ...(t.also || [])].forEach(w => byText.set(norm(w), t)));
  const find = text => {
    const k = norm(text);
    return byText.get(k) || byText.get(k.replace(/^((?:內|外)傾(?:邏輯|情感|感覺|直覺))（?([TFSN][ei])）?$/, '$1（$2）'));
  };
  const here = location.pathname.replace(/index\.html$/, '');

  body.querySelectorAll('a[href]').forEach(a => {
    const t = find(a.textContent);
    if (t && a.hostname === location.hostname && !a.querySelector('img')) a._term = t;
  });

  /* 文章沒有替核心術語加連結時，在第一次出現的地方補上 */
  const linked = new Set([...body.querySelectorAll('a')].map(a => a._term).filter(Boolean));
  const path = t => new URL(t.url, location.origin).pathname;
  const todo = terms.filter(t => t.auto && !linked.has(t) && path(t) !== here).sort((a, b) => b.term.length - a.term.length);
  let left = 6;
  /* 避免切開長詞，例如「外傾邏輯」「無意識地」「次弱勢功能」 */
  const partial = (text, i, w) => {
    const before = text[i - 1] || '', after = text.slice(i + w.length, i + w.length + 3);
    if (w === '弱勢功能' && before === '次') return true;
    if (/傾$/.test(w)) return /^(?:邏輯|情感|感覺|直覺|思考|感知|理性|非理性|型|者|類|判斷|接收|主導)/.test(after) || /[內外雙全]/.test(before);
    if (w === '無意識') return /^(?:地|間|的地)/.test(after);
    if (w === '非理性') return /^(?:類型|功能|主導|型)/.test(after);
    if (w === '主體' || w === '客體') return /^(?:性|化|層面)/.test(after);
    return false;
  };
  const skip = 'a,h1,h2,h3,h4,h5,h6,button,table,svg,canvas,script,style,.ax,.mp,.mp-source,details,figure';
  if (todo.length) {
    const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) if (!walker.currentNode.parentElement.closest(skip)) nodes.push(walker.currentNode);
    const done = new Set();
    for (let node of nodes) {
      while (node && left > 0) {
        const text = node.data;
        let hit = null;
        for (const t of todo) {
          if (done.has(t)) continue;
          let i = text.indexOf(t.term);
          while (i >= 0 && partial(text, i, t.term)) i = text.indexOf(t.term, i + 1);
          if (i >= 0 && (!hit || i < hit.i)) hit = {t, i};
        }
        if (!hit) break;
        const word = node.splitText(hit.i);
        const rest = word.splitText(hit.t.term.length);
        const a = document.createElement('a');
        a.href = hit.t.url; a.className = 'gloss-auto'; a._term = hit.t;
        word.replaceWith(a); a.append(word);
        done.add(hit.t); left -= 1; node = rest;
      }
      if (!left) break;
    }
  }

  /* 手機：底部解釋列 */
  const small = matchMedia('(max-width:900px)');
  const bar = document.createElement('aside');
  bar.className = 'gloss-bar'; bar.hidden = true; bar.setAttribute('aria-live', 'polite');
  bar.innerHTML = '<p class="gloss-head"><strong></strong><a>看全文</a><button type="button" aria-label="關閉解釋">×</button></p><p class="gloss-def"></p>';
  document.body.append(bar);
  const more = bar.querySelector('a');
  let current = null, openedAt = 0;
  const close = () => { if (current) current.classList.remove('is-gloss'); current = null; bar.hidden = true; };
  body.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || !a._term || !small.matches || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (a === current) return;                       /* 同一個詞再點一次就前往文章 */
    e.preventDefault(); close();
    current = a; a.classList.add('is-gloss'); openedAt = scrollY;
    bar.querySelector('strong').textContent = a._term.term;
    bar.querySelector('.gloss-def').textContent = a._term.def;
    more.href = a.href; bar.hidden = false; bar.scrollTop = 0;
  });
  bar.querySelector('button').addEventListener('click', close);
  document.addEventListener('click', e => { if (current && !bar.contains(e.target) && !e.target.closest('a')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  addEventListener('scroll', () => { if (current && Math.abs(scrollY - openedAt) > 160) close(); }, {passive: true});
})();
