// "Play first": the small experiment at the top of an open door's dialog.
//
// Each door's experiment lives in site/experiments/door-NN.js and registers itself with
// AdventExp.add(n, { title, lead, guess, html, init }). The build bundles only the open
// doors' files into experiments-doors.js, so a locked door's experiment never ships.
// main.js calls AdventExp.mount() every time a door's dialog opens; the dialog content is a
// fresh copy of the door's <template>, so every opening starts the experiment from scratch.
//
// Nothing here is stored or sent anywhere. All results are computed in the page.
(() => {
  const defs = {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const R = Math.random;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const cell = (c, t, title) => `<div class="x-c ${c}"${title ? ` title="${title}"` : ''}>${t || ''}</div>`;

  // A row of toggle buttons; exactly one is pressed (or none, when val matches no option).
  function seg(host, opts, val, cb) {
    host.innerHTML = '';
    host.className = 'x-row';
    for (const [v, label] of opts) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'x-seg';
      b.textContent = label;
      b.setAttribute('aria-pressed', String(v === val));
      b.onclick = () => {
        $$('button', host).forEach((x) => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        cb(v);
      };
      host.append(b);
    }
  }

  // A list of checkboxes; cb gets the indexes of the ticked ones.
  function chks(host, items, on, cb) {
    host.innerHTML = items.map((t, i) => `<label class="x-chk"><input type="checkbox" data-i="${i}"${on.includes(i) ? ' checked' : ''}><span>${t}</span></label>`).join('');
    $$('input', host).forEach((x) => {
      x.onchange = () => cb($$('input', host).filter((y) => y.checked).map((y) => +y.dataset.i));
    });
  }

  // The green answer box under an experiment. No html hides it.
  function ans(r, html) {
    const a = $('.x-ans', r);
    if (!html) { a.hidden = true; return; }
    a.hidden = false;
    $('span', a).innerHTML = html;
  }

  // After a re-render, put the keyboard focus back on the button that was used.
  function refocus(r, sel) { const f = $(sel, r); if (f) f.focus(); }

  // Checks or stages against problems: which ones does each catch, and what slips through?
  // checks: labels ('Name <small>what it is</small>'); items: [problem, [indexes of checks that catch it]].
  function matrix(r, checks, items, on, final) {
    const out = document.createElement('div');
    const host = $('.x-q', r);
    host.after(out);
    chks(host, checks, on, (a) => { on = a; draw(); });
    function draw() {
      let slip = 0;
      const head = checks.map((c, i) => `<th${on.includes(i) ? '' : ' class="x-off"'}>${c.split(' <small')[0]}</th>`).join('');
      const rows = items.map(([text, by]) => {
        const caught = by.some((k) => on.includes(k));
        if (!caught) slip++;
        const cells = checks.map((_, i) => `<td>${!on.includes(i) ? '<span class="x-mute">?</span>' : by.includes(i) ? '<span class="x-tag good">catches it</span>' : '<span class="x-mute">misses it</span>'}</td>`).join('');
        return `<tr><td>${text}</td>${cells}<td><span class="x-tag ${caught ? 'good' : 'bad'}">${caught ? 'caught' : 'slips through'}</span></td></tr>`;
      }).join('');
      out.innerHTML = `<div class="x-wrap"><table class="x-table"><thead><tr><th>Problem</th>${head}<th>Result</th></tr></thead><tbody>${rows}</tbody></table></div><p class="x-score">${slip} of ${items.length} problems slip through</p>`;
      if (final) final(on);
    }
    draw();
  }

  const h = { $, $$, R, esc, cell, seg, chks, ans, refocus, matrix };

  window.AdventExp = {
    add(n, def) { defs[n] = def; },
    mount(el, n) {
      const d = defs[n];
      if (!d) { el.remove(); return; }
      el.innerHTML = `<p class="x-kicker">Play first · about 2 minutes</p>
<h3 class="x-title" id="x-title-${n}">${d.title}</h3>
<p class="x-lead">${d.lead}</p>
<p class="x-guess"><b>Guess first</b><span>${d.guess}</span></p>
${d.html}
<p class="x-ans" hidden><b>Answer</b><span></span></p>
<p class="x-after">Now run the door yourself, below.</p>`;
      el.setAttribute('aria-labelledby', `x-title-${n}`);
      d.init(el, h);
    },
  };
})();
