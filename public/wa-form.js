/* Bam Bam Hooks: order forms that finish in WhatsApp. Plain JS so it works on every page. */
(function () {
  var MAX_COLOURS = 3;
  function q(el, s) { return [].slice.call(el.querySelectorAll(s)); }
  function skipped(el) { return !!el.closest('[data-skip="true"]'); }
  function cat(f) { var i = f.querySelector('input[name=item]:checked'); return i ? i.getAttribute('data-cat') : ''; }
  function groupValues(g) {
    var v = [];
    q(g, 'input[type=radio]:checked,input[type=checkbox]:checked,input[type=hidden]').forEach(function (i) { v.push(i.value); });
    q(g, 'input[type=text],textarea').forEach(function (i) { var t = i.value.trim(); if (t) v.push(t); });
    return v;
  }
  function collect(f) {
    var out = [];
    q(f, '[data-field]').forEach(function (g) {
      if (skipped(g)) return;
      var v = groupValues(g);
      if (v.length) out.push([g.getAttribute('data-label'), v.join(', ')]);
    });
    return out;
  }
  function missing(scope) {
    var bad = null;
    q(scope, '[data-field][data-required]').forEach(function (g) { if (!bad && !skipped(g) && !groupValues(g).length) bad = g; });
    return bad;
  }
  function applyCat(f) {
    var c = cat(f);
    q(f, '[data-only]').forEach(function (s) {
      s.setAttribute('data-skip', (c && s.getAttribute('data-only').split(',').indexOf(c) > -1) ? 'false' : 'true');
    });
    q(f, '[data-size]').forEach(function (g) {
      var isClothes = g.getAttribute('data-size') === 'clothes';
      var skip = c ? (isClothes !== (c === 'clothes')) : !isClothes;
      g.setAttribute('data-skip', skip ? 'true' : 'false'); g.hidden = skip;
    });
  }
  function active(f) { return q(f, '[data-step]').filter(function (s) { return s.getAttribute('data-skip') !== 'true'; }); }
  function setError(scope, msg) {
    var e = scope.querySelector('[data-error]'); if (!e) return;
    e.textContent = msg || ''; e.hidden = !msg;
  }
  function summary(f) {
    var box = f.querySelector('[data-summary]'); if (!box) return;
    box.innerHTML = '';
    collect(f).forEach(function (r) {
      var row = document.createElement('div'); row.className = 'flex justify-between gap-6 border-b border-black/10 py-3 text-sm';
      var a = document.createElement('span'); a.className = 'text-black/55'; a.textContent = r[0];
      var b = document.createElement('span'); b.className = 'text-right font-normal'; b.textContent = r[1];
      row.appendChild(a); row.appendChild(b); box.appendChild(row);
    });
  }
  function show(f, i) {
    var a = active(f); if (!a.length) return;
    i = Math.max(0, Math.min(i, a.length - 1)); f.setAttribute('data-cur', i);
    q(f, '[data-step]').forEach(function (s) { s.hidden = s !== a[i]; });
    var last = i === a.length - 1, pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var c = f.querySelector('[data-count]'); if (c) c.textContent = 'Step ' + pad(i + 1) + ' / ' + pad(a.length);
    var b = f.querySelector('[data-bar]'); if (b) b.style.width = ((i + 1) / a.length * 100) + '%';
    var back = f.querySelector('[data-back]'); if (back) back.hidden = i === 0;
    var nx = f.querySelector('[data-next]'); if (nx) nx.hidden = last;
    var sd = f.querySelector('[data-send]'); if (sd) sd.hidden = !last;
    setError(a[i], ''); if (last) summary(f);
    if (i > 0 || f.getAttribute('data-touched')) { var top = f.getBoundingClientRect().top; if (top < 0) window.scrollBy(0, top - 90); }
  }
  function curIndex(f) { return parseInt(f.getAttribute('data-cur') || '0', 10); }
  function next(f) {
    var a = active(f), i = curIndex(f), bad = missing(a[i]);
    if (bad) { setError(a[i], 'Please choose: ' + bad.getAttribute('data-label')); return; }
    f.setAttribute('data-touched', '1'); show(f, i + 1);
  }
  function send(f) {
    var rows = collect(f), lines = [f.getAttribute('data-intro') || 'Hello Bam Bam Hooks,', ''];
    rows.forEach(function (r) { lines.push('• ' + r[0] + ': ' + r[1]); });
    lines.push('', 'Thank you!');
    var url = 'https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(lines.join('\n'));
    if (!window.open(url, '_blank')) window.location.href = url;
  }
  document.addEventListener('click', function (e) {
    var t = e.target, f = t.closest && t.closest('[data-wa-form]'); if (!f) return;
    if (t.closest('[data-next]')) { e.preventDefault(); next(f); }
    else if (t.closest('[data-back]')) { e.preventDefault(); show(f, curIndex(f) - 1); }
  });
  document.addEventListener('change', function (e) {
    var t = e.target, f = t.closest && t.closest('[data-wa-form]'); if (!f) return;
    if (t.name === 'item') { applyCat(f); show(f, curIndex(f)); }
    if (t.name === 'colour' && t.type === 'checkbox' && q(f, 'input[name=colour]:checked').length > MAX_COLOURS) {
      t.checked = false; var st = t.closest('[data-step]') || f; setError(st, 'You can choose up to ' + MAX_COLOURS + ' colours.');
    } else { var s2 = t.closest('[data-step]') || f; setError(s2, ''); }
  });
  document.addEventListener('submit', function (e) {
    var f = e.target.closest && e.target.closest('[data-wa-form]'); if (!f) return;
    e.preventDefault();
    if (f.querySelector('[data-step]')) {
      var a = active(f), i = curIndex(f);
      if (i < a.length - 1) { next(f); return; }
      for (var k = 0; k < a.length; k++) { var bad = missing(a[k]); if (bad) { show(f, k); setError(a[k], 'Please choose: ' + bad.getAttribute('data-label')); return; } }
    } else {
      var bad2 = missing(f); if (bad2) { setError(f, 'Please choose: ' + bad2.getAttribute('data-label')); return; }
    }
    send(f);
  });
})();
