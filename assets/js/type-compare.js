(() => {
  const $ = s => document.querySelector(s), root = $('.tc'), cols = [...document.querySelectorAll('.tc-col')];
  const a = $('#tc-a'), b = $('#tc-b'), rel = $('#tc-rel'), col = fn => cols.find(c => c.dataset.fn === fn);
  const base = document.title, OPP = {T: 'F', F: 'T', S: 'N', N: 'S'};
  root.classList.add('is-two'); document.querySelectorAll('.tc [hidden]').forEach(e => { e.hidden = false; });
  function relation(x, y) {
    const same = x.dataset.f === y.dataset.f, att = x.dataset.at === y.dataset.at, opp = OPP[x.dataset.f] === y.dataset.f;
    if (same) return '功能相同，態度不同。外傾看事物本身，內傾看它在心中留下了什麼。';
    if (opp && !att) return '兩者是同一條功能對軸的兩端。其中一個成為主導，另一個就會受到壓抑。';
    if (opp) return '態度相同，功能相對。兩者很難同時在意識中強勢。';
    if (att) return '態度相同，功能不相對。兩者可以互為主導和輔助。';
    return '態度和功能都不同，但不在同一條對軸上。';
  }
  function show(push) {
    if (a.value === b.value) b.value = cols.find(c => c.dataset.f === col(a.value).dataset.f && c.dataset.fn !== a.value).dataset.fn;
    const x = col(a.value), y = col(b.value);
    cols.forEach(c => { c.classList.toggle('on', c === x || c === y); c.style.order = c === x ? 1 : c === y ? 2 : 3; });
    rel.textContent = relation(x, y);
    document.querySelectorAll('[data-pair]').forEach(p => { const on = p.dataset.pair.split(',').sort().join() === [a.value, b.value].sort().join(); p.setAttribute('aria-pressed', on); });
    document.title = a.value + ' 和 ' + b.value + ' 怎麼分？' + '｜' + base.split('｜').pop();
    if (push) history.replaceState(null, '', '?a=' + a.value + '&b=' + b.value);
  }
  const q = new URLSearchParams(location.search), valid = v => v && col(v);
  a.value = valid(q.get('a')) ? q.get('a') : 'Ni';
  b.value = valid(q.get('b')) ? q.get('b') : a.value;
  let lastA = a.value, lastB;
  show(false); lastB = b.value;
  /* 選了和另一邊相同的類型時，兩邊對調 */
  a.addEventListener('change', () => { if (a.value === b.value) b.value = lastA; show(true); lastA = a.value; lastB = b.value; });
  b.addEventListener('change', () => { if (a.value === b.value) a.value = lastB; show(true); lastA = a.value; lastB = b.value; });
  $('#tc-swap').addEventListener('click', () => { [a.value, b.value] = [b.value, a.value]; show(true); lastA = a.value; lastB = b.value; });
  document.querySelectorAll('[data-pair]').forEach(p => p.addEventListener('click', () => { [a.value, b.value] = p.dataset.pair.split(','); show(true); lastA = a.value; lastB = b.value; }));
  if (!q.get('a')) document.title = base;
})();
