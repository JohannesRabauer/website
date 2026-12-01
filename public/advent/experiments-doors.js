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
