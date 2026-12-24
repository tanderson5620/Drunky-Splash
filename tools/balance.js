// balance.js [from] [to] [games] : how often each level is won. SEE=.12 plays with half an eye, GOALS='{"9":700}' tries other goals.
const [, , from = 1, to = 50, games = 100] = process.argv.map((v, i) => (i > 1 ? +v : v));
const P = require('./player')({ file: process.env.FILE, see: +process.env.SEE || 1, drop: +process.env.DROP || 0 });
const goals = JSON.parse(process.env.GOALS || '{}');
for (let n = from; n <= Math.min(to, P.LAST); n++) {
  let win = 0, moves = 0, len = 0, big = 0, shine = 0, foes = 0, poops = 0, blood = 0; const got = [0, 0, 0, 0];
  for (let i = 0; i < games; i++) { const g = P.game(n, goals[n]); if (g.win) { win++; got[P.plungers(g.left)]++ } moves += g.count; len += g.len; big += g.big; shine += g.shine; foes += g.foes; poops += g.poops; blood += g.blood }
  const a = v => +(v / games).toFixed(2);
  console.log(JSON.stringify({ n, goal: goals[n] || P.level(n).goal, win: a(win), rated: got.slice(1), links: a(moves), len: a(len), big: a(big), shine: a(shine), foes: a(foes), poops: a(poops), blood: Math.round(blood / games) }));
}
