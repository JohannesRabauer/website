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
