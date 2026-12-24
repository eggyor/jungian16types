// 〈從榮格八維過渡到經典榮格〉互動區。文字全部在 _data/bridge.yml。
(function () {
  var root = document.getElementById('br'), src = document.getElementById('br-data');
  if (!root || !src) return;
  var D = JSON.parse(src.textContent), type = '', picks = [];
  var ORDER = ['INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ', 'INFP', 'ENFJ', 'ENFP', 'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP'];
  var step = function (n) { return root.querySelector('[data-step="' + n + '"]'); };
  var by = function (list, key, v) { return list.filter(function (x) { return x[key] === v; })[0]; };
  var typeBox = root.querySelector('.br-types'), whyBox = root.querySelector('.br-why'), out = step('out');

  // 數每個主導類型被多少個理由指到。有理由寫明輔助功能時，只列出那些輔助。
  function tally(reasons) {
    var map = {};
    reasons.forEach(function (r) {
      var seen = {};
      r.to.forEach(function (code) {
        var dom = code.slice(0, 2), g = map[dom] || (map[dom] = { code: dom, count: 0, exact: [] });
        if (!seen[dom]) { seen[dom] = 1; g.count++; }
        if (code.length > 2 && g.exact.indexOf(code) < 0) g.exact.push(code);
      });
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.count - a.count; });
  }

  function el(tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }
  function link(url, text) { var a = el('a', text); a.href = url; return a; }

  function card(g, label) {
    var info = by(D.fns, 'code', g.code), box = el('div', '', 'br-fn'), h = el('h4', g.code + '　' + info.name + '主導（' + info.fn + '）'), dl = el('dl');
    if (label) h.appendChild(el('small', label));
    box.appendChild(h);
    box.appendChild(el('p', '目標：' + by(D.goals, 'fn', info.fn).text));
    D.pairs.forEach(function (p) {
      if (p.dominant !== info.fn || (g.exact.length && g.exact.indexOf(p.code) < 0)) return;
      var dt = el('dt'); dt.appendChild(link('/metaphor-auxiliary-function/?type=' + p.code, p.code + '（' + p.four + '）'));
      dl.appendChild(dt); dl.appendChild(el('dd', p.dominant + '-' + p.auxiliary + '，' + p.lead));
    });
    box.appendChild(dl);
    var p = el('p', '驗證方法：看看自己是不是長期忽略 ' + info.inferior + '。');
    p.appendChild(link(info.type_url, '讀' + info.name + '類型')); box.appendChild(p);
    out.appendChild(box);
  }

  function result() {
    var T = D.types[type];
    out.textContent = '';
    if (T.same) {
      out.appendChild(el('h3', '在經典榮格，你有可能是……'));
      out.appendChild(el('p', '在站主的經驗中，八維的 ' + type + ' 比較少出現誤判，可以先由這個類型讀起。'));
      card({ code: T.same.slice(0, 2), exact: [T.same] });
      foot([]);
      return;
    }
    var rs = picks.map(function (i) { return T.reasons[i]; }), list = tally(rs);
    out.appendChild(el('h3', list.length ? '在經典榮格，你有可能是……' : '單憑這些還無從判斷'));
    var ul = el('ul');
    rs.forEach(function (r) {
      var li = el('li'); li.appendChild(el('b', r.text + '：')); li.appendChild(document.createTextNode(r.say + ' '));
      if (r.url) li.appendChild(link(r.url, '看詳細'));
      ul.appendChild(li);
    });
    out.appendChild(ul);
    if (!list.length) { out.appendChild(el('p', '在上面加選其他像你的理由，再看一次。', 'br-note')); return; }
    var useful = rs.filter(function (r) { return r.to.length; }).length;
    var top = list.filter(function (g) { return g.count === list[0].count; }), rest = list.slice(top.length);
    if (top.length > 2) out.appendChild(el('p', '範圍還很闊，多選幾個像你的理由可以收窄。'));
    top.forEach(function (g) { card(g, useful > 1 ? g.count + ' 個理由指向這裡' : ''); });
    if (rest.length) out.appendChild(el('p', '也有理由指向：' + rest.map(function (g) { return g.code + '（' + by(D.fns, 'code', g.code).name + '）'; }).join('、') + '。'));
    foot(list);
  }

  function foot(list) {
    var note = el('p', '這是討論的起點，不是判型結果。這裡的四字母也跟八維的不同，請以功能疊為準。', 'br-note');
    if (list.length > 1) {
      var a = by(D.fns, 'code', list[0].code).fn, b = by(D.fns, 'code', list[1].code).fn;
      note.appendChild(document.createTextNode(' '));
      note.appendChild(link('/theory/types/compare/?a=' + a + '&b=' + b, '並排比較 ' + a + ' 和 ' + b));
    }
    out.appendChild(note);
  }

  function render() {
    typeBox.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.type === type); });
    whyBox.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', picks.indexOf(+b.dataset.why) >= 0); });
    var T = D.types[type];
    step('why').hidden = !T || !T.reasons;
    out.hidden = !T || (!T.same && !picks.length);
    if (!out.hidden) result();
  }

  function choose(t) {
    type = t; picks = []; whyBox.textContent = '';
    var T = D.types[t];
    step('why').querySelector('h3').textContent = '2. 你當初為什麼覺得自己是 ' + t + '？';
    step('why').querySelector('.br-hint').textContent = (T.note || '') + '選出像你的理由，可以選多於一個。';
    (T.reasons || []).forEach(function (r, i) {
      var b = el('button', r.text); b.type = 'button'; b.dataset.why = i; whyBox.appendChild(b);
    });
  }

  ORDER.forEach(function (t) {
    if (!D.types[t]) return;
    var b = el('button', t); b.type = 'button'; b.dataset.type = t; typeBox.appendChild(b);
  });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.type) { if (b.dataset.type !== type) choose(b.dataset.type); }
    else { var n = +b.dataset.why, i = picks.indexOf(n); if (i >= 0) picks.splice(i, 1); else picks.push(n); }
    render();
  });
  var from = (new URLSearchParams(location.search).get('type') || '').toUpperCase();
  if (D.types[from]) choose(from);
  step('type').hidden = false;
  render();
})();
