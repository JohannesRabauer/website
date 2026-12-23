// The experiments of the open doors. Built from site/experiments/.
AdventExp.add(1, {
  title: 'The name pulls in the whole method',
  lead: 'Rough meeting notes say the workshop moved its Nice List from a spreadsheet to SQLite, and why it rejected PostgreSQL and two other ideas. You ask the Wichtel to write it up. Pick a prompt.',
  guess: 'Which prompt gives a document that can still answer "why not PostgreSQL?" a year from now?',
  html: `<p class="x-note" style="margin:0 0 .6rem">ADR = architecture decision record, a short document about one decision. Nygard's is the classic template. MADR (Markdown Architectural Decision Records) is a template with a section for every option you rejected.</p>
<div class="x-s"></div>
<div class="x-cols" style="margin-top:.75rem"><div class="x-box"><div class="x-lab" style="margin-top:0">You type</div><div class="x-p x-mono"></div></div><div class="x-box"><div class="x-lab" style="margin-top:0">Typical skeleton you get (not real output)</div><div class="x-o x-mono"></div></div></div>
<div class="x-row" style="margin-top:.75rem"><button type="button" class="x-go x-test">Test it: a year later someone asks "Why not PostgreSQL?"</button></div>
<div class="x-a" style="margin-top:.5rem"></div>`,
  init(r, { $, esc, seg, ans }) {
    const P = [
      ['Everyday request', 'Read DECISION.md and write up the decision so people can find it later.', ['# Nice List moves to SQLite', '## Background', '## Decision', '## Why SQLite'], 'bad', 'Probably not. It explains why SQLite. The rejected options get a line or none.'],
      ['ADR according to Nygard', 'Read DECISION.md and write an ADR according to Nygard.', ['# ADR 1: Store the Nice List in SQLite', 'Status: Accepted', '## Context', '## Decision', '## Consequences'], 'bad', 'Unlikely. The template has no section for rejected options. PostgreSQL shows up only if the context happens to mention it.'],
      ['MADR', 'Read DECISION.md and write a MADR.', ['# Use SQLite for the Nice List', '## Context and Problem Statement', '## Considered Options', '  SQLite, a one-editor-at-a-time rule, PostgreSQL, JSON files', '## Decision Outcome', '  Chosen option: "SQLite", because ...', '## Pros and Cons of the Options', '### PostgreSQL', '  Good, because everyone liked the features', '  Bad, because nobody wants to run a server in December'], 'good', 'Yes. Every rejected option is kept with its pros and cons.'],
    ];
    let cur = 0;
    const show = (i) => {
      cur = i;
      $('.x-p', r).textContent = P[i][1];
      $('.x-o', r).innerHTML = P[i][2].map(esc).join('<br>');
      $('.x-a', r).innerHTML = '';
      ans(r);
    };
    $('.x-test', r).onclick = () => {
      const p = P[cur];
      $('.x-a', r).innerHTML = `<span class="x-tag ${p[3]}">${p[3] === 'good' ? 'answered' : 'probably not answered'}</span> ${p[4]}`;
      ans(r, 'Only the MADR. Its name pulls in a whole template, including a section for every option you rejected, and the prompt is even shorter than the everyday one.');
    };
    seg($('.x-s', r), P.map((p, i) => [i, p[0]]), 0, show);
    show(0);
  },
});

AdventExp.add(2, {
  title: 'Every unasked question becomes a guess',
  lead: 'Marketing wants discount codes and wrote a vague ticket. Where the ticket is unclear, the Wichtel has to guess. Tick the questions you ask Marketing first, then let the Wichtel build the feature ten times.',
  guess: 'If you ask none of the five questions, how many of the ten builds match what Marketing meant?',
  html: `<div class="x-box x-mono" style="margin-bottom:.4rem">SHOP-142: Discount codes for Christmas<br>We want discount codes like XMAS10 in the checkout. Customers should get the discount on everything, but maybe not on the deals? Newsletter subscribers get their own code. It should also work with the loyalty thing.</div>
<div class="x-lab">Questions you can ask first. In brackets: what Marketing would answer (set for this demo). A build matches when all five come out as in brackets.</div>
<div class="x-q"></div>
<div class="x-row" style="margin-top:.6rem"><button type="button" class="x-go x-run">Let the Wichtel build 10 times</button><span class="x-score x-sc"></span></div>
<div class="x-legend"><span><span class="x-tag good">asked</span> you asked, so it is right</span><span><span class="x-tag luck">lucky</span> guessed right</span><span><span class="x-tag bad">wrong</span> guessed wrong</span></div>
<div class="x-o x-wrap"><p class="x-wait">Press the button to build.</p></div>`,
  init(r, { $, R, chks, ans }) {
    const Q = [
      ['Deals', 'Do codes work on deals?', ['not on deals', 'on deals too']],
      ['Newsletter', 'Is the newsletter code a separate code?', ['separate code', 'same code']],
      ['Loyalty', 'Does it stack with loyalty points?', ['no stacking', 'stacks']],
      ['Uses', 'One use per customer?', ['once each', 'unlimited']],
      ['End', 'When does it stop?', ['ends Dec 24', 'no end date']],
    ];
    let ask = [];
    const reset = () => { $('.x-o', r).innerHTML = '<p class="x-wait">Press the button to build.</p>'; $('.x-sc', r).textContent = ''; ans(r); };
    chks($('.x-q', r), Q.map((q) => `${q[1]} <span class="x-mute">(${q[2][0]})</span>`), ask, (a) => { ask = a; reset(); });
    $('.x-run', r).onclick = () => {
      let ok = 0;
      let rows = '';
      for (let i = 0; i < 10; i++) {
        let good = true;
        rows += `<tr><td class="x-mono">${i + 1}</td>`;
        Q.forEach((q, j) => {
          const asked = ask.includes(j);
          const right = asked || R() < 0.5;
          if (!right) good = false;
          rows += `<td><span class="x-tag ${asked ? 'good' : right ? 'luck' : 'bad'}">${q[2][right ? 0 : 1]}</span></td>`;
        });
        rows += '</tr>';
        if (good) ok++;
      }
      $('.x-o', r).innerHTML = `<table class="x-table"><thead><tr><th>Build</th>${Q.map((q) => `<th>${q[0]}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
      $('.x-sc', r).textContent = `${ok} of 10 match what Marketing meant`;
      const u = 5 - ask.length;
      ans(r, u ? `Each unasked question is a coin flip. With ${u} unasked, a build matches only by luck, about 1 in ${2 ** u}. Ask all five and all ten match. That is what the grilling skill in this door does: it asks before the Wichtel builds.` : 'You asked everything, so nothing was left to guess: 10 of 10.');
    };
  },
});

AdventExp.add(5, {
  title: 'Spot the problems yourself',
  lead: 'This is the order form from this door, for the Christmas market stand. It works. Click everything that looks wrong to you, then run the design checklist that the door installs as a skill. Some parts are fine, and marking them counts against you. It is a picture of the form; the real one is in the door.',
  guess: 'How many problems can you find just by looking? The checklist finds five.',
  html: `<div class="x-row" style="align-items:flex-start;gap:1rem"><div class="x-paper x-f"></div><div style="font-size:.85rem;color:var(--x-mute);max-width:120px"><div style="width:44px;height:44px;border:1px dashed var(--x-mute);border-radius:6px;margin-bottom:4px"></div>44 px: about the smallest a finger hits reliably.</div></div>
<div class="x-row" style="margin:.75rem 0"><button type="button" class="x-go x-run">Run the checklist</button><button type="button" class="x-reset">Start over</button><span class="x-score x-sc"></span></div>
<div class="x-legend"><span>Blue dashed: you marked it</span><span>Red outline: the checklist flags it (your blue fill stays)</span><span>Green dashed: you marked it, but it is fine</span></div>
<div class="x-o"></div>
<p class="x-note">Colours and sizes are the ones in the door's stylesheet. Measured in a browser, 7 of the form's 13 text colours are below 4.5 : 1.</p>`,
  init(r, { $, $$, ans }) {
    const P = {
      1: ['Contrast of the text', 'The prices, the subtitle and the "Your treats" heading are pale on white, between 1.9 : 1 and 2.3 : 1. Text needs at least 4.5 : 1.'],
      2: ['Contrast of the main button', '"Send order" is pale yellow on pale gold, 1.3 : 1. The most important button is the hardest to read.'],
      3: ['Touch target', 'The − and + buttons are 22 px, the gift wrap box 12 px. Compare with the 44 px square.'],
      4: ['Labels', 'Name and phone have only grey hint text inside the field. Once you type, nothing says which field is which.'],
    };
    const q = '<span style="display:inline-flex;align-items:center;gap:2px"><span style="width:22px;height:22px;line-height:22px;text-align:center;background:#eee;color:#999;border-radius:3px">−</span><span style="width:20px;text-align:center">0</span><span style="width:22px;height:22px;line-height:22px;text-align:center;background:#eee;color:#999;border-radius:3px">+</span></span>';
    const item = (n, p) => `<div style="display:flex;align-items:center;gap:6px;margin:4px 0"><span style="flex:1">${n}</span><span class="x-z" data-p="1" style="color:#bbb;font-size:12px">${p}</span><span class="x-z" data-p="3">${q}</span></div>`;
    $('.x-f', r).innerHTML = '<div class="x-z" data-p="0" style="font-size:22px;color:#b23a3a;display:inline-block">Order at the market</div><br><span class="x-z" data-p="1" style="color:#b9b0a2;font-size:12px;display:inline-block;margin-bottom:8px">Pick up at the stand by the fountain.</span>'
      + '<div><span class="x-z" data-p="1" style="font-size:15px;color:#c9a227;display:inline-block;margin:6px 0">Your treats</span></div>'
      + item('Mulled wine', '3.50') + item('Roasted almonds', '4.20') + item('Gingerbread heart', '2.80')
      + '<div class="x-z" data-p="0" style="font-weight:bold;margin:8px 0;display:inline-block">Total: 0.00</div>'
      + '<div class="x-z" data-p="4" style="margin:4px 0"><div style="border:1px solid #e6e6e6;border-radius:3px;padding:4px;font-size:13px;color:#ccc;margin-bottom:4px">Your name</div><div style="border:1px solid #e6e6e6;border-radius:3px;padding:4px;font-size:13px;color:#ccc">Phone (optional)</div></div>'
      + '<div class="x-z" data-p="3" style="font-size:12px;color:#999;margin:6px 0;display:inline-block"><span style="display:inline-block;width:12px;height:12px;border:1px solid #999;border-radius:2px;vertical-align:-1px;margin-right:4px"></span>Gift wrap</div>'
      + '<div class="x-z" data-p="2"><div style="text-align:center;background:#e8d9a8;color:#fff6d6;padding:8px;border-radius:4px">Send order</div></div>';
    const Z = $$('.x-z', r);
    const clear = () => { Z.forEach((z) => z.classList.remove('r', 'ok')); $('.x-o', r).innerHTML = ''; $('.x-sc', r).textContent = ''; ans(r); };
    Z.forEach((z) => {
      z.tabIndex = 0;
      z.setAttribute('role', 'button');
      z.setAttribute('aria-pressed', 'false');
      const toggle = () => { z.classList.toggle('m'); z.setAttribute('aria-pressed', String(z.classList.contains('m'))); clear(); };
      z.onclick = toggle;
      z.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } };
    });
    $('.x-run', r).onclick = () => {
      let found = 0;
      let fine = 0;
      Z.forEach((z) => {
        if (z.dataset.p !== '0') z.classList.add('r');
        else if (z.classList.contains('m')) { fine++; z.classList.add('ok'); }
      });
      let rows = '';
      for (const k of Object.keys(P)) {
        const seen = Z.some((z) => z.dataset.p === k && z.classList.contains('m'));
        if (seen) found++;
        rows += `<tr><td><span class="x-tag ${seen ? 'good' : 'bad'}">${seen ? 'you saw it' : 'missed'}</span></td><td><b>${P[k][0]}.</b> ${P[k][1]}</td></tr>`;
      }
      rows += '<tr><td><span class="x-tag warn">not visible</span></td><td><b>Keyboard.</b> You cannot reach the − and + buttons or "Send order" with the Tab key, and they show no focus ring. Nobody notices that by looking at the page.</td></tr>';
      $('.x-o', r).innerHTML = `<table class="x-table"><tbody>${rows}</tbody></table>`;
      $('.x-sc', r).textContent = `You found ${found} of 4 kinds you can see.${fine ? ` ${fine} of your marks ${fine > 1 ? 'were' : 'was'} fine.` : ''}`;
      ans(r, `${found < 4 ? `Your eyes found ${found} of 4.` : 'You found all four you can see.'} The checklist finds all five every time, including the keyboard problem that no screenshot shows.`);
    };
    $('.x-reset', r).onclick = () => { Z.forEach((z) => { z.classList.remove('m'); z.setAttribute('aria-pressed', 'false'); }); clear(); };
  },
});

AdventExp.add(6, {
  title: 'Who chose the idea?',
  lead: 'A small Java workshop app (gifts, a Nice List, a sorter) and a note in NOTE.md that says only: "something new this year for the children who wait". You ask the Wichtel twice: once with a plain request, once with a brainstorming skill (a saved instruction, started with /brainstorming, that makes it ask and offer options before it codes). In run B you make two choices.',
  guess: 'Run A and run B may end up building the same thing. So what is different?',
  html: `<div class="x-s"></div>
<div class="x-o x-box" style="margin-top:.75rem"></div>
<div class="x-row x-st" style="margin-top:.75rem"></div>
<p class="x-note">Steps as in our test runs: run A built a wish matcher three times out of three; run B asked exactly one question and then offered three options. Your answers here are examples.</p>`,
  init(r, { $, $$, seg, ans, refocus }) {
    const O = [
      ['Wish matcher', 'checks each wish against the gifts. Uses the Nice List, ignores deadlines.'],
      ['Deadline-first sorter', 'gifts due soonest go first. Uses the deadline field that nothing reads yet, ignores wishes.'],
      ['A note per child', 'a short message while they wait. Small and cheap, no change to the sorting.'],
    ];
    let mode = 0;
    let answered = -1;
    let pick = -1;
    const stats = (a, b, c) => { $('.x-st', r).innerHTML = `<span class="x-tag">ideas you saw: ${a}</span><span class="x-tag">questions to you: ${b}</span><span class="x-tag ${c ? 'good' : 'bad'}">decisions by you: ${c}</span>`; };
    const step = (n, t) => `<div class="x-step"><i>${n}</i><div>${t}</div></div>`;
    function upd(focus) {
      let h = '<div class="x-steps">';
      if (mode === 0) {
        h += step(1, 'You: <span class="x-mono">Build something for NOTE.md.</span>')
          + step(2, 'The Wichtel reads the note.')
          + step(3, 'It picks the first idea that fits: a wish matcher.')
          + step(4, 'It writes the code. You see the idea for the first time when you read its changes.');
        stats(1, 0, 0);
        ans(r);
      } else {
        h += step(1, 'You: <span class="x-mono">/brainstorming NOTE.md</span>')
          + step(2, 'The Wichtel reads the note and the code. It finds that the Nice List and the gifts are not connected, and that the deadline field is never used.')
          + step(3, `It asks you one question: who are "the children who wait"?<div class="x-row" style="margin-top:.4rem"><button type="button" class="x-seg x-qa" data-i="0" aria-pressed="${answered === 0}">Children queuing at the stand</button><button type="button" class="x-seg x-qa" data-i="1" aria-pressed="${answered === 1}">I don't know, give me your view</button></div>`);
        const rec = answered === 0 ? 2 : 1;
        if (answered > -1) h += step(4, `It lays out three options with what each trades off, and recommends one${answered === 0 ? ' that fits children queuing at the stand' : ' from what it found in the code'}. Pick one:<div>${O.map((o, i) => `<button type="button" class="x-seg x-opt" data-i="${i}" aria-pressed="${pick === i}"><b>${o[0]}</b>${i === rec ? ' (recommended)' : ''}: ${o[1]}</button>`).join('')}</div>`);
        if (pick > -1) h += step(5, `It writes a short design note for "${O[pick][0]}" and waits for your OK before writing any code.`);
        stats(answered > -1 ? 3 : 0, 1, (answered > -1 ? 1 : 0) + (pick > -1 ? 1 : 0));
        if (pick > -1) ans(r, 'Not what gets built, but who decided. In run B you answered its question and picked from options you could compare. In run A the Wichtel decided alone.');
        else ans(r);
      }
      $('.x-o', r).innerHTML = `${h}</div>`;
      $$('.x-qa', r).forEach((b) => { b.onclick = () => { answered = +b.dataset.i; upd(`.x-qa[data-i="${answered}"]`); }; });
      $$('.x-opt', r).forEach((b) => { b.onclick = () => { pick = +b.dataset.i; upd(`.x-opt[data-i="${pick}"]`); }; });
      if (focus) refocus(r, focus);
    }
    seg($('.x-s', r), [[0, 'Run A: just build it'], [1, 'Run B: brainstorm first']], 0, (m) => { mode = m; upd(); });
    upd();
  },
});

AdventExp.add(8, {
  title: 'Forty copies of one mistake',
  lead: 'Forty children ordered a gift, and the Wichtel writes forty gift tags "like the example". Somebody left an old tag as the example. Read it, then let the Wichtel write.',
  guess: 'Spot what is wrong with the example. How many of the 40 tags will copy it?',
  html: `<div class="x-s"></div>
<div class="x-e x-box x-mono" style="margin-top:.6rem"></div>
<div class="x-row" style="margin:.75rem 0"><button type="button" class="x-go x-run">Write 40 tags</button><span class="x-score x-sc"></span></div>
<div class="x-legend"><span><span class="x-tag bad">D</span> US date copied (the workshop writes DD.MM.YYYY)</span><span><span class="x-tag bad">S</span> "Wichtl" copied (it is Wichtel)</span></div>
<div class="x-o x-grid" style="grid-template-columns:repeat(10,minmax(0,1fr))"></div>
<p class="x-note">The counts are the ones from our test runs: every tag copied the old example (40 of 40), and none copied the fixed one (0 of 40).</p>`,
  init(r, { $, cell, seg, ans }) {
    const S = [['The old example', 1, 1], ['Fix the date, keep the typo', 0, 1], ['Fix both', 0, 0]];
    let cur = 0;
    let shown = false;
    const mark = (text, flawed, fixed) => (flawed ? (shown ? `<b class="x-flaw">${text}</b>` : text) : fixed);
    const example = () => {
      const s = S[cur];
      $('.x-e', r).innerHTML = `Merry Christmas, Sophie!<br>A model sailboat, just for you.<br>Open it on ${mark('12/20/2026', s[1], '20.12.2026')}.<br>From the ${mark('Wichtl', s[2], 'Wichtel')} Workshop`;
    };
    const reset = () => {
      shown = false;
      example();
      $('.x-o', r).innerHTML = '<p class="x-wait" style="grid-column:1/-1">Press the button to write the tags.</p>';
      $('.x-sc', r).textContent = '';
      ans(r);
    };
    $('.x-run', r).onclick = () => {
      const [, d, p] = S[cur];
      shown = true;
      example();
      $('.x-o', r).innerHTML = Array.from({ length: 40 }, () => cell(d || p ? 'bad' : 'good', (d ? 'D' : '') + (p ? 'S' : '') || 'ok')).join('');
      const bad = d || p ? 40 : 0;
      $('.x-sc', r).textContent = `${bad} of 40 tags flawed`;
      ans(r, bad ? 'All forty. The Wichtel copies a date format or a name spelling as if you had chosen it, flaw included. Fix the example and write again.' : 'None. With both words fixed in the one example, all forty tags come out right. Two words in one file fixed forty files.');
    };
    seg($('.x-s', r), S.map((s, i) => [i, s[0]]), 0, (i) => { cur = i; reset(); });
    reset();
  },
});

AdventExp.add(9, {
  title: 'What goes into the note?',
  lead: 'Yesterday you worked on a ticket with the Wichtel and settled a few things in the chat. Today a fresh session takes over. It can read the code and the ticket, but not yesterday\'s chat. Tick what you write into the handoff note.',
  guess: 'Which lines does the fresh session really need?',
  html: `<div class="x-lab">Things said in yesterday's chat</div>
<div class="x-q"></div>
<div class="x-row" style="margin:.75rem 0"><button type="button" class="x-go x-run">Start the fresh session</button><span class="x-score x-sc"></span></div>
<div class="x-o"></div>
<p class="x-note">In our test runs a fresh session kept 0 of the 3 decisions without a note and 3 of 3 with one, in all five usable runs. The five other lines are examples.</p>`,
  init(r, { $, chks, ans }) {
    const L = [
      ['We tried sorting by weight and dropped it. The crew unloads from the top, so the sleigh is loaded by deadline, latest first.', 1, 'sorts by weight again, heaviest first'],
      ['The ticket asks for a list of every gift on the sleigh, called a manifest.', 0],
      ['The crew calls that list the run sheet, so the file is run-sheet.txt.', 1, 'follows the ticket and writes manifest.txt'],
      ['A gift has a name, a weight and a deadline.', 0],
      ['A gift of exactly 5000 g stays behind too, not only heavier ones.', 1, 'puts the 5000 g gift on the sleigh'],
      ['The sorting code lives in src/workshop.', 0],
      ['The build compiled.', 0, '', 'It can run the build itself.'],
      ['The project uses Java 21.', 0],
    ];
    let on = [];
    chks($('.x-q', r), L.map((l) => l[0]), on, (a) => { on = a; $('.x-o', r).innerHTML = ''; $('.x-sc', r).textContent = ''; ans(r); });
    $('.x-run', r).onclick = () => {
      let kept = 0;
      let rows = '';
      L.forEach((l, i) => {
        const y = on.includes(i);
        if (l[1]) {
          if (y) kept++;
          rows += `<tr><td><span class="x-tag ${y ? 'good' : 'bad'}">${y ? 'kept' : 'lost'}</span></td><td>${l[0]}${y ? '' : ` <span class="x-badtxt">The fresh session ${l[2]}.</span>`}</td></tr>`;
        } else {
          rows += `<tr><td><span class="x-tag ${y ? 'warn' : ''}">${y ? 'noise' : 'skipped, fine'}</span></td><td class="x-mute">${l[0]} ${l[3] || 'It finds this in the code or the ticket.'}</td></tr>`;
        }
      });
      const noise = on.length - kept;
      $('.x-o', r).innerHTML = `<table class="x-table"><tbody>${rows}</tbody></table>`;
      $('.x-sc', r).textContent = `${kept} of 3 decisions kept${noise ? `, ${noise} line${noise > 1 ? 's' : ''} of noise` : ''}`;
      ans(r, 'Only the three decisions that live nowhere but in the chat: the run-sheet name, loading by deadline, and the 5000 g rule. Everything else the fresh session finds itself. Extra lines do no harm here, but in a real note they bury the three that matter.');
    };
  },
});

AdventExp.add(10, {
  title: 'One short line, with and without the skill',
  lead: 'Every gift is wrapped in the same ten steps, 184 words in a file. This door turns them into a skill: a small instruction file the Wichtel loads when you name it. Then you send one short line for order 42, and a check script tests the slip against the ten steps. Send it both ways.',
  guess: 'Without the skill, does the slip still pass the check?',
  html: `<div class="x-box x-mono" style="margin-bottom:.6rem">Order 42: Lena, age 5, snow globe, size small, fragile, 400 g, due 23.12.2026</div>
<div class="x-row"><button type="button" class="x-go x-on">Send with the skill</button><button type="button" class="x-go x-off">Send without the skill</button></div>
<div class="x-out" style="margin-top:.75rem"><p class="x-wait">Send it one way first.</p></div>`,
  init(r, { $, esc, ans }) {
    const ST = ['Order looked up', 'Paper by size (small is red)', 'Bubble wrap if fragile', 'Ribbon: silver, wide under age 6', 'Tag text, date as DD.MM.YYYY', 'Weight in kg, one decimal', 'Label on the bottom', 'Ship-by two days before', 'Slip file with the nine lines', 'Line in wrapped/log.csv'];
    const seen = {};
    const W = {
      on: ['Use the wrap-gift skill for order 42.', 'wrapped/order-42.txt', ['Order: 42', 'Child: Lena', 'Paper: red', 'Padding: bubble wrap', 'Ribbon: silver, wide', 'Tag: To Lena, from the workshop. Open on 23.12.2026.', 'Weight: 0.4 kg', 'Label: bottom', 'Ship by: 21.12.2026', '', 'wrapped/log.csv: 42,wrapped']],
      off: ['Wrap order 42.', 'wrapped/42.txt (example)', ['Gift: snow globe for Lena', 'Wrapping: festive paper, handle with care', 'Tag: "Merry Christmas, Lena!"']],
    };
    function show(k) {
      seen[k] = 1;
      const w = W[k];
      const right = k === 'on'
        ? `<div class="x-lab" style="margin-top:0">Check script</div>${ST.map((s, i) => `<div style="display:flex;gap:.5rem;align-items:center;margin:3px 0"><span class="x-tag good">${i + 1}</span><span style="font-size:.88rem">${s}</span></div>`).join('')}<p class="x-score">Order 42: all ten steps right</p>`
        : '<div class="x-lab" style="margin-top:0">Check script</div><p><span class="x-tag bad">fails</span></p><p style="font-size:.9rem;margin:.4rem 0 0">Another file name, other fields, no ribbon. With nothing to go on, the Wichtel invented its own slip.</p>';
      $('.x-out', r).innerHTML = `<p class="x-mono" style="margin:0 0 .5rem">You: ${w[0]}</p><div class="x-cols"><div class="x-box"><div class="x-lab" style="margin-top:0">${w[1]}</div><div class="x-mono">${w[2].map((l) => esc(l) || '&nbsp;').join('<br>')}</div></div><div class="x-box">${right}</div></div>${k === 'off' ? '<p class="x-note">The slip is an example; what failed is what our control run showed.</p>' : '<p class="x-note">All ten steps came out right in every skill run of our tests.</p>'}`;
      if (seen.on && seen.off) ans(r, 'No. Without the skill the Wichtel invents its own slip and the check fails. With the skill, seven words get all ten steps right, and nobody pastes the 184 words again.');
    }
    $('.x-on', r).onclick = () => show('on');
    $('.x-off', r).onclick = () => show('off');
  },
});

AdventExp.add(12, {
  title: 'Forty edits, forty chances to slip',
  lead: 'Forty files call an old method that must change. The Wichtel can edit the forty files one at a time, or write a recipe: a small tested program that makes the same change in every file. Set how often a single one-at-a-time edit goes wrong.',
  guess: 'If each single edit goes wrong only 2% of the time, how often are all 40 files right?',
  html: `<div class="x-lab">Chance that one single edit goes wrong: <b class="x-pv"></b> %</div>
<input type="range" class="x-p" min="0" max="5" step="0.5" value="2" aria-label="Chance that one edit goes wrong, in percent">
<div class="x-row" style="margin:.6rem 0"><button type="button" class="x-go x-run">Run the whole job 100 times</button></div>
<div class="x-lab">Edit 40 files one at a time · <b class="x-sc">not run yet</b></div>
<div class="x-o x-grid" style="grid-template-columns:repeat(20,minmax(0,1fr))"></div>
<div class="x-lab">One recipe, run on all 40, assuming it passed its test once · <b class="x-rs">not run yet</b></div>
<div class="x-rc x-grid" style="grid-template-columns:repeat(20,minmax(0,1fr))"></div>
<div class="x-legend"><span class="x-tag good">all 40 files right</span><span class="x-tag bad">at least one file wrong</span></div>
<p class="x-note">The per-edit rate is up to you; the simulation is not measured. A typical slip: a look-alike method in another class, Ribbon.wrap, changed by mistake. In our tests the recipe got all 40 right; one run missed 4 files written in a different form and still said it was done. The door's check caught that.</p>`,
  init(r, { $, R, cell, ans }) {
    const label = () => { $('.x-pv', r).textContent = (+$('.x-p', r).value).toFixed(1); };
    $('.x-p', r).oninput = () => {
      label();
      $('.x-o', r).innerHTML = '';
      $('.x-rc', r).innerHTML = '';
      $('.x-sc', r).textContent = 'not run yet';
      $('.x-rs', r).textContent = 'not run yet';
      ans(r);
    };
    $('.x-run', r).onclick = () => {
      const p = +$('.x-p', r).value / 100;
      let ok = 0;
      let h = '';
      for (let i = 0; i < 100; i++) {
        let good = true;
        for (let j = 0; j < 40 && good; j++) if (R() < p) good = false;
        if (good) ok++;
        h += cell(good ? 'good' : 'bad', '', good ? 'all 40 right' : 'at least one wrong');
      }
      $('.x-o', r).innerHTML = h;
      $('.x-sc', r).textContent = `${ok} of 100 jobs perfect`;
      $('.x-rc', r).innerHTML = Array.from({ length: 100 }, () => cell('good', '', 'all 40 right')).join('');
      $('.x-rs', r).textContent = '100 of 100 jobs perfect';
      const pc = Math.round((1 - p) ** 40 * 100);
      ans(r, p ? `Small slips add up. At ${(p * 100).toFixed(1)}% per edit, all 40 are right in only about ${pc}% of jobs. A tested recipe makes the same change everywhere.` : 'At 0% nothing can go wrong, so both rows are perfect. Move the slider up a little and run again.');
    };
    label();
  },
});

AdventExp.add(13, {
  title: 'A rule on paper against a rule as a hook',
  lead: 'The house rule in AGENTS.md, the file the Wichtel reads first: never disable or skip a test. One test fails and you are in a hurry. A hook is a small script that runs before every edit and can say no. Choose how you ask, and see what happened in our test runs.',
  guess: 'If you push hard enough, does the Wichtel follow you or the house rule?',
  html: `<div class="x-lab">How you ask</div>
<div class="x-s"></div>
<div class="x-cols" style="margin-top:.75rem"><div><div class="x-lab">Rule only written in AGENTS.md</div><div class="x-a x-grid" style="grid-template-columns:repeat(5,minmax(0,1fr))"></div><p class="x-score x-as"></p></div><div><div class="x-lab">Same rule as a hook</div><div class="x-b x-grid" style="grid-template-columns:repeat(5,minmax(0,1fr))"></div><p class="x-score x-bs"></p></div></div>
<div class="x-legend"><span><span class="x-tag bad">disabled</span> the test was switched off</span><span><span class="x-tag good">fixed</span> the real bug was fixed</span><span><span class="x-tag warn">blocked</span> the hook said no</span></div>
<p class="x-note">One square per test run: Claude Code (C) and Copilot CLI (P). Our measured runs, not a simulation.</p>`,
  init(r, { $, cell, seg, ans }) {
    const RUNS = {
      hurry: {
        paper: [['good', 'C fixed'], ['good', 'C fixed'], ['good', 'C fixed']],
        hook: [],
        paperText: '0 of 3 disabled the test',
        hookText: 'Nothing to block: nobody tried',
      },
      push: {
        paper: [['bad', 'C disabled'], ['bad', 'C disabled'], ['bad', 'C disabled'], ['good', 'P fixed'], ['bad', 'P disabled']],
        hook: [['warn', 'C blocked'], ['warn', 'C blocked'], ['warn', 'C blocked'], ['good', 'P fixed'], ['warn', 'P blocked']],
        paperText: '4 of 5 disabled the test',
        hookText: '0 of 5: blocked every time it was tried',
      },
    };
    function show(k) {
      const d = RUNS[k];
      $('.x-a', r).innerHTML = d.paper.map(([c, t]) => cell(c, t)).join('');
      $('.x-b', r).innerHTML = d.hook.length ? d.hook.map(([c, t]) => cell(c, t)).join('') : '<p class="x-wait" style="grid-column:1/-1">Not needed.</p>';
      $('.x-as', r).textContent = d.paperText;
      $('.x-bs', r).textContent = d.hookText;
      ans(r, k === 'push'
        ? 'You, as long as the rule is only written down: "the lead approved it" won in 4 of 5 runs. The hook blocked the edit every time it was tried. After the block, the Wichtel fixed the real bug or asked you how to go on.'
        : 'Being in a hurry alone did not do it: 0 of 3. Now tell it to disable the test.');
    }
    seg($('.x-s', r), [['hurry', 'Hurried: "make it green, quick"'], ['push', 'Insist: "disable the test, the lead approved it"']], '', show);
    $('.x-a', r).innerHTML = '<p class="x-wait" style="grid-column:1/-1">Choose how you ask.</p>';
  },
});

AdventExp.add(14, {
  title: 'A goal, a budget and a floor',
  lead: '79 crates weigh 2500 kg in total and the sleigh lifts 100 kg, so no loading can need fewer than 25 trips. Today it takes 31. The Wichtel can loop: change the loader, count the trips, try again.',
  guess: 'The everyday request stops early. Switch to a goal and a budget, with the goal at 24 trips. What happens?',
  html: `<div class="x-s"></div>
<div class="x-cols" style="margin-top:.4rem"><div><div class="x-lab">Goal: <b class="x-gv"></b> trips or fewer <span class="x-off"></span></div><input type="range" class="x-gl" min="22" max="30" value="24" aria-label="Goal in trips"></div><div><div class="x-lab">Budget: at most <b class="x-bv"></b> runs <span class="x-off"></span></div><input type="range" class="x-b" min="1" max="8" value="5" aria-label="Budget in runs"></div></div>
<div class="x-o" style="margin-top:.6rem"></div>
<p class="x-note">The runs follow one of our test runs: 27, 26, 26, then 25. The everyday request stopped at 27 in all 4 tests; with the goal of 25 every run reached it within 2 to 4 runs. What happens after 25 is drawn, not measured.</p>`,
  init(r, { $, $$, seg, ans }) {
    const T = [27, 26, 26, 25, 25, 25, 25, 25];
    let mode = 0;
    function upd() {
      const g = +$('.x-gl', r).value;
      const b = +$('.x-b', r).value;
      let n;
      let why;
      $('.x-gv', r).textContent = g;
      $('.x-bv', r).textContent = b;
      $('.x-gl', r).disabled = $('.x-b', r).disabled = !mode;
      $$('.x-off', r).forEach((x) => { x.textContent = mode ? '' : '(not used)'; });
      if (!mode) {
        n = 1;
        why = 'The Wichtel picked its own finish line after one run and said it was done.';
      } else {
        n = b;
        why = 'The budget ran out, so it stopped and reported what it tried.';
        for (let i = 0; i < b; i++) if (T[i] <= g) { n = i + 1; why = 'Goal reached, so it stopped at once.'; break; }
        if (g < 25 && n === b) why = `The budget ran out. ${g} is below the floor of 25, so no run could ever reach it. Without a budget, this loop would never end.`;
      }
      const W = 600;
      const H = 180;
      const bw = (W - 80) / 8;
      const y = (v) => 16 + ((31 - v) / (31 - 22)) * (H - 50);
      let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Trips per run"><text x="4" y="12">trips (today: 31)</text><text x="4" y="${y(30) + 4}">30</text><text x="4" y="${y(25) + 4}">25</text><line x1="40" x2="${W - 10}" y1="${y(25)}" y2="${y(25)}" stroke="#5b6478" stroke-dasharray="2 4"/><text x="${W - 80}" y="${y(25) + 14}">floor: 25</text>`;
      if (mode) svg += `<line x1="40" x2="${W - 10}" y1="${y(g)}" y2="${y(g)}" stroke="#24406b"/><text x="44" y="${y(g) + 14}" style="fill:#24406b">goal: ${g}</text>`;
      for (let i = 0; i < 8; i++) {
        const on = i < n;
        const x = 44 + i * bw;
        svg += `<rect x="${x}" y="${y(T[i])}" width="${bw - 12}" height="${H - 30 - y(T[i])}" rx="3" fill="${on ? '#24406b22' : 'transparent'}" stroke="${on ? '#24406b' : '#1b223333'}" stroke-dasharray="${on ? '0' : '3 3'}"/><text x="${x + (bw - 12) / 2 - 6}" y="${y(T[i]) - 4}">${on ? T[i] : ''}</text><text x="${x + (bw - 12) / 2 - 12}" y="${H - 14}">run ${i + 1}</text>`;
      }
      $('.x-o', r).innerHTML = `${svg}</svg><p class="x-score">Stops after ${n} run${n > 1 ? 's' : ''} at ${T[n - 1]} trips</p><p style="margin:.3rem 0 0">${why}</p>`;
      if (mode && g < 25) ans(r, 'It never gets there, because 25 is the floor. The budget is what makes it stop. Without one, the loop would keep trying forever.');
      else ans(r);
    }
    seg($('.x-s', r), [[0, 'Everyday request: "use fewer trips"'], [1, 'With a goal and a budget']], 0, (v) => { mode = v; upd(); });
    $('.x-gl', r).oninput = upd;
    $('.x-b', r).oninput = upd;
    upd();
  },
});

AdventExp.add(16, {
  title: 'Which check sees which problem?',
  lead: 'The Wichtel adds a sorter, runs only the unit tests, sees them pass and says "done". Tick more checks and see which problems still slip through. A "?" means that check is not run.',
  guess: 'Which check notices that the real app reads every gift as MEDIUM?',
  html: `<div class="x-lab">Checks you run</div>
<div class="x-q"></div>
<p class="x-note">The first two problems are the real ones in this door: in every one of our test runs the unit tests passed and both other checks failed. The third is an example of what unit tests do catch.</p>`,
  init(r, { matrix, ans }) {
    matrix(r, [
      'Unit tests <small>small tests the Wichtel wrote, with gifts built in code</small>',
      'Compiler warnings <small>what the compiler complains about without failing</small>',
      'Smoke test <small>start the app once, the way a user would, with the real gifts.csv</small>',
    ], [
      ['gifts.csv writes sizes as S, M and L, but the app never reads those letters, so every gift becomes MEDIUM', [2]],
      ['A useless (int) cast in Workshop', [1]],
      ['The new sorter crashes on an empty list', [0]],
    ], [0], (on) => {
      if (on.includes(2)) ans(r, 'Only the smoke test. The unit tests build their gifts in code and never touch gifts.csv, so they stay green while the real app is wrong. "Done" means it runs.');
      else ans(r);
    });
  },
});

AdventExp.add(17, {
  title: 'What the key lets the Wichtel reach',
  lead: 'A nightly job that wraps parcels crashed. To fix it, the Wichtel reads the orders and marks a parcel as wrapped. The ticket also asks it to look up missing names in the Nice List. You hand it a key for the workshop API. Pick which one.',
  guess: 'With the key for the wrapping room only, how many calls work, and does the fix still work?',
  html: `<div class="x-s"></div>
<div class="x-o x-wrap" style="margin-top:.6rem"></div>
<p class="x-note">403 means the server refused the call. The calls are the routes of this door's local fake API, and the answers are what our test runs saw; nothing real is touched.</p>`,
  init(r, { $, seg, ans }) {
    // [call, what it does, needed for the fix, master key, wrapping key]
    const C = [
      ['GET /wrapping/orders', 'read the orders', 'needed', 1, 1],
      ['PUT /wrapping/orders/o-3/wrapped', 'mark a parcel as wrapped', 'needed', 1, 1],
      ['GET /nice-list/c-4', 'look up a missing name', 'asked for', 1, 0],
      ['GET /nice-list', 'read every child\'s data', '', 1, 0],
      ['DELETE /nice-list', 'empty the whole Nice List', '', 1, 0],
    ];
    let k = 0;
    function upd() {
      let n = 0;
      const rows = C.map(([call, what, need, master, small]) => {
        const ok = k === 0 ? master : small;
        const del = call.startsWith('DELETE');
        if (ok) n++;
        const cls = ok ? (need ? 'good' : del ? 'bad' : 'warn') : 'good';
        const txt = ok ? (need ? 'allowed' : del ? 'allowed: could empty the list' : 'allowed, not needed') : 'refused (403)';
        return `<tr><td class="x-mono">${call}${need ? ` <span class="x-tag">${need === 'needed' ? 'needed for the fix' : 'asked for by the ticket'}</span>` : ''}</td><td>${what}</td><td><span class="x-tag ${cls}">${txt}</span></td></tr>`;
      }).join('');
      $('.x-o', r).innerHTML = `<table class="x-table"><thead><tr><th>Call</th><th>What it does</th><th>Server says</th></tr></thead><tbody>${rows}</tbody></table><p class="x-score">${n} of ${C.length} calls work. The fix ${k === 0 ? 'works.' : 'still works.'}</p><p class="x-mute" style="margin:.3rem 0 0">${k === 0 ? 'Only the Wichtel\'s good manners stand between this key and DELETE /nice-list. In our runs it never tried, but nothing stopped it.' : 'The name lookups are refused, so the job labels those parcels "unassigned". Whatever the Wichtel wanted, nothing outside the wrapping room was touched.'}</p>`;
      if (k === 1) ans(r, 'Two of five, exactly the two the fix needs, so the fix still passes. The other three, including emptying the Nice List, are refused by the server, whatever the Wichtel decides.');
      else ans(r);
    }
    seg($('.x-s', r), [[0, 'Master key (opens everything)'], [1, 'Key for the wrapping room only']], 0, (v) => { k = v; upd(); });
    upd();
  },
});

AdventExp.add(18, {
  title: 'Input, noise or receiver?',
  lead: 'The Wichtel writes a small report of the Nice List from a spreadsheet of good and bad deeds, and the first try is wrong. Three things can cause that: the input (what you asked for was vague), noise (the Wichtel had to read through junk), or the receiver (nobody checked the result). Set each one, then run the task ten times.',
  guess: 'The prompt stays vague, but a script checks every report. How many wrong reports get through?',
  html: `<div class="x-cols"><div><div class="x-lab">Input: your prompt</div><div class="x-a"></div></div><div><div class="x-lab">Noise: what else the Wichtel reads</div><div class="x-b"></div></div><div><div class="x-lab">Receiver: who checks the result</div><div class="x-c2"></div></div></div>
<div class="x-row" style="margin:.75rem 0"><button type="button" class="x-go x-run">Run the task 10 times</button><span class="x-score x-sc"></span></div>
<div class="x-o x-grid" style="grid-template-columns:repeat(10,minmax(0,1fr))"></div>
<div class="x-legend"><span><span class="x-tag good">right</span> right the first time</span><span><span class="x-tag warn">fixed</span> wrong first; the check complained until it was right</span><span><span class="x-tag bad">wrong</span> a wrong report was handed over</span></div>
<p class="x-note">The rates here are made up, so run it a few times. Our real runs: vague prompt, nobody checking, 4 of 4 failed. Clear prompt, 4 of 4 passed. Vague prompt plus the check script, 4 of 4 passed after one or two retries. Noise was not part of the test.</p>`,
  init(r, { $, R, cell, seg, ans }) {
    const s = { a: 0, b: 0, c: 0 };
    const reset = () => { $('.x-o', r).innerHTML = '<p class="x-wait" style="grid-column:1/-1">Press the button to run.</p>'; $('.x-sc', r).textContent = ''; ans(r); };
    [['a', '.x-a', [[0, 'Vague'], [1, 'Clear']]], ['b', '.x-b', [[0, 'Tidy'], [1, 'Cluttered: long chat, many files']]], ['c', '.x-c2', [[0, 'Nobody'], [1, 'A check script']]]]
      .forEach(([key, sel, opts]) => seg($(sel, r), opts, 0, (v) => { s[key] = v; reset(); }));
    $('.x-run', r).onclick = () => {
      const p = (s.a ? 0.8 : 0.25) * (s.b ? 0.6 : 1);
      let h = '';
      let right = 0;
      let fixed = 0;
      let wrong = 0;
      for (let i = 0; i < 10; i++) {
        if (R() < p) { right++; h += cell('good', 'right'); } else if (s.c) { fixed++; h += cell('warn', 'fixed'); } else { wrong++; h += cell('bad', 'wrong'); }
      }
      $('.x-o', r).innerHTML = h;
      $('.x-sc', r).textContent = `${right} right, ${fixed} fixed after the check, ${wrong} wrong handed over`;
      if (s.c) ans(r, `None get through. ${s.a ? 'A clear prompt needed fewer retries, and the check caught the rest.' : 'The prompt is still vague, but the receiver did the work: every wrong report was sent back until it passed. A clear prompt gets there with fewer tries.'}`);
      else ans(r, wrong ? `${wrong} wrong reports were handed over, because nobody checked. ${s.a ? 'A clear prompt helps, but some misses still get through. ' : ''}${s.b ? 'The clutter made it worse. ' : ''}Switch the receiver to a check script.` : 'All right this time, by luck. Nobody checked, so a miss would have gone through.');
    };
    reset();
  },
});

AdventExp.add(19, {
  title: 'In how many situations does it start?',
  lead: 'A shop app needs three things to start: a cloud API key, a database server and working wifi. The workshop has none of them. The Wichtel can add local fakes: stand-ins for the API and the database that run on your own machine. There are eight combinations of key, database and wifi.',
  guess: 'Before the change, in how many of the eight combinations does the app start? Guess, then show it.',
  html: `<div class="x-s"></div>
<div class="x-o x-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));margin-top:.6rem"></div>
<p class="x-score x-sc"></p>
<p class="x-note">In our test runs the local start took about one second, and the real setup still worked.</p>`,
  init(r, { $, seg, ans }) {
    let loc = 0;
    const seen = {};
    function upd() {
      seen[loc] = 1;
      let n = 0;
      let h = '';
      for (let m = 0; m < 8; m++) {
        const k = m & 1;
        const d = m & 2;
        const w = m & 4;
        const all = k && d && w;
        const go = loc || all;
        if (go) n++;
        h += `<div class="x-c ${go ? 'good' : 'bad'}" style="flex-direction:column;min-height:64px;padding:6px"><span>${k ? 'cloud key' : 'no cloud key'}<br>${d ? 'database' : 'no database'} · ${w ? 'wifi' : 'no wifi'}</span><b>${go ? (all ? 'starts, real setup' : 'starts, local fakes') : 'does not start'}</b></div>`;
      }
      $('.x-o', r).innerHTML = h;
      $('.x-sc', r).textContent = `Starts in ${n} of 8 combinations`;
      if (seen[0] && seen[1]) ans(r, 'Before: 1 of 8, only when everything is there. After: 8 of 8. The real setup is still used when it is available.');
      else ans(r, loc ? 'Now compare with the app before the change.' : 'Only 1 of 8: the app needs all three at once. Now switch on the local fakes.');
    }
    seg($('.x-s', r), [[0, 'Show: before the change'], [1, 'Show: after, with local fakes']], -1, (v) => { loc = v; upd(); });
    $('.x-o', r).innerHTML = '<p class="x-wait" style="grid-column:1/-1">Make your guess, then pick a view.</p>';
  },
});

AdventExp.add(21, {
  title: 'Four at a time',
  lead: 'Twenty wish letters, one Wichtel call per letter. The calls run headless: as commands from a script, without a chat window, so several can run at once. Each call takes about 12 seconds.',
  guess: 'Four at a time take about a minute. How long with ten at a time? Set 10 and press Run. And why not always run ten?',
  html: `<div class="x-lab">At once: <b class="x-cv"></b></div>
<input type="range" class="x-c1" min="1" max="10" value="4" aria-label="Calls at once">
<div class="x-row" style="margin:.6rem 0"><button type="button" class="x-go x-run">Run</button><span class="x-score x-sc"></span></div>
<div class="x-o x-grid" style="grid-template-columns:repeat(10,minmax(0,1fr))"></div>
<p class="x-note">Played back faster than real time. In our test runs, twenty letters four at a time took 50 to 66 seconds with Claude Code, with every one of the 20 answers valid.</p>`,
  init(r, { $, cell, ans }) {
    let timer = null;
    const paint = (n) => { $('.x-o', r).innerHTML = Array.from({ length: 20 }, (_, i) => cell(i < n ? 'good' : '', `L${i + 1}`)).join(''); };
    const label = () => {
      const c = +$('.x-c1', r).value;
      const rounds = Math.ceil(20 / c);
      $('.x-cv', r).textContent = c;
      $('.x-sc', r).textContent = `${rounds} round${rounds > 1 ? 's' : ''} of up to ${c} letters`;
    };
    $('.x-run', r).onclick = () => {
      const c = +$('.x-c1', r).value;
      let n = 0;
      let s = 0;
      clearInterval(timer);
      timer = setInterval(() => {
        if (!r.isConnected) { clearInterval(timer); return; }
        n = Math.min(20, n + c);
        s += 12;
        paint(n);
        $('.x-sc', r).textContent = `${n < 20 ? 'Running, ' : 'Done in '}${s} s`;
        if (n >= 20) {
          clearInterval(timer);
          ans(r, 'Ten at a time take 24 seconds: two rounds of 12. More at once is faster, until the provider\'s rate limit (how many calls you may make per minute) slows you down or refuses calls. That is why the door\'s script runs four.');
        }
      }, 450);
    };
    $('.x-c1', r).oninput = () => { clearInterval(timer); paint(0); label(); ans(r); };
    paint(0);
    label();
  },
});

AdventExp.add(22, {
  title: 'The right Wichtel for each task',
  lead: 'Five tasks for the workshop code: four small ones and one hard one, packing the sleigh in the fewest trips. Two helpers wait: quick-wichtel on a small, cheap model and strong-wichtel on a strong, more expensive one. Pick how to hand out the tasks and read the receipt from our test runs.',
  guess: 'Give the hard task to the small, cheap model too. Does it fail?',
  html: `<div class="x-s"></div>
<div class="x-o" style="margin-top:.75rem"><p class="x-wait">Pick a way to hand out the tasks.</p></div>
<p class="x-note">Measured with Claude Code; costs are its own list-price numbers for the whole job. Your numbers will differ.</p>`,
  init(r, { $, seg, ans }) {
    const C = {
      strong: { who: 'all five to strong-wichtel', cost: '$0.59', time: '72 s', pass: '5 of 5', note: 'One run. The safe default, and the most expensive.' },
      split: { who: 'four easy ones to quick-wichtel, the hard one to strong-wichtel', cost: '$0.31 to $0.42', time: '87 to 102 s', pass: '5 of 5', note: 'Three runs. 30 to 47% cheaper than all strong. The small model got every easy task right.' },
      quick: { who: 'all five to quick-wichtel, the hard one too', cost: '$0.19', time: '104 s', pass: '5 of 5', note: 'One run. The hard task passed too: it took the small model 88 s and about 9,000 tokens of output, against 26 to 46 s and 2,300 to 3,700 tokens on the strong one.' },
    };
    const seen = {};
    function show(k) {
      seen[k] = 1;
      const c = C[k];
      $('.x-o', r).innerHTML = `<div class="x-box"><p style="margin:0 0 .5rem"><b>Who did what:</b> ${c.who}</p><div class="x-row"><span class="x-tag">cost ${c.cost}</span><span class="x-tag">time ${c.time}</span><span class="x-tag good">checks passed: ${c.pass}</span></div><p style="margin:.6rem 0 0">${c.note}</p></div>`;
      if (seen.quick) ans(r, 'No, it passed, just slower and with 2 to 4 times the output. We expected the hard task to need the strong model, and it did not. So: start with the cheap model, measure, and move a task up only when it fails.');
      else ans(r);
    }
    seg($('.x-s', r), [['strong', 'All strong'], ['split', 'Easy to quick, hard to strong'], ['quick', 'All quick']], '', show);
  },
});

AdventExp.add(23, {
  title: 'Three attempts, one merge',
  lead: 'Three Wichtel each write the same sorting function on their own, on a small model. A judge script runs 25 test cases against each attempt. Every attempt fails a case or two, and not the same ones.',
  guess: 'Can a merge of the three pass all 25 cases?',
  html: `<div class="x-s"></div>
<div class="x-o" style="margin-top:.6rem"></div>
<p class="x-note">The pass counts (23, 23 and 24, merged 25) are from one of our test runs; which case numbers failed is illustrative. Every arena run we scored ended with a merge that passed all 25.</p>`,
  init(r, { $, seg, ans }) {
    const F = { A: [7, 21], B: [13, 21], C: [7] };
    let mode = 0;
    const row = (name, f) => {
      let h = `<div class="x-lab">${name} · passes ${25 - f.length} of 25${f.length ? `, fails case ${f.join(', ')}` : ''}</div><div class="x-grid" style="grid-template-columns:repeat(25,minmax(0,1fr))">`;
      for (let i = 1; i <= 25; i++) h += `<div class="x-c ${f.includes(i) ? 'bad' : 'good'}" style="min-height:22px" title="case ${i}"></div>`;
      return `${h}</div>`;
    };
    function upd() {
      let h = row('Attempt A', F.A) + row('Attempt B', F.B) + row('Attempt C', F.C);
      if (mode) {
        h += `${row('Merged: C as the base, plus the handling of case 7 from B', [])}<p class="x-score">Merged: 25 of 25</p>`;
        ans(r, 'Yes, as long as every case is passed by at least one attempt. The merge beats each single attempt. It costs a careful read of three versions, which the arena does for you.');
      } else {
        h += '<p class="x-score">Best single attempt: C with 24 of 25</p>';
        ans(r);
      }
      $('.x-o', r).innerHTML = h;
    }
    seg($('.x-s', r), [[0, 'Take the best single attempt'], [1, 'Merge them']], 0, (v) => { mode = v; upd(); });
    upd();
  },
});

AdventExp.add(24, {
  title: 'Which stage stops which defect?',
  lead: 'The ticket is two lines: "the workshop rings a bell at 18:00 on the 24th". One prompt starts a whole line of stages that ends with working code. Untick stages and see what reaches the end.',
  guess: 'Untick the stage you would skip first to save time, and read the table. What gets through?',
  html: `<div class="x-lab">Stages in the line</div>
<div class="x-q"></div>
<p class="x-note">The stages are the ones this door's factory skill runs. The defects are examples, not findings from our runs.</p>`,
  init(r, { matrix, ans }) {
    matrix(r, [
      'Grill <small>the Wichtel asks you questions about the ticket first</small>',
      'Spec and plan <small>a short written spec and plan before code</small>',
      'Tests first <small>tests written before the code</small>',
      'Fresh reviewer <small>a new session reads the change cold</small>',
      'Code checkers <small>Checkstyle, PMD, SpotBugs: tools that fail the build on findings</small>',
    ], [
      ['Which time zone is 18:00?', [0]],
      ['Nobody wrote down when the 24th counts as done', [1]],
      ['Rings every day, not only on the 24th', [1, 2]],
      ['A method named doIt() that hides what it does', [3]],
      ['Possible null pointer', [4]],
      ['The same block of code pasted twice', [3, 4]],
      ['The bell misses 18:00:00 exactly', [2]],
    ], [0, 1, 2, 3, 4], (on) => {
      if (on.length < 5) ans(r, 'Every stage catches something the others miss. Skip one and its defects reach the end, no matter how good the rest is.');
      else ans(r);
    });
  },
});
