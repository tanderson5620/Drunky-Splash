// tune.js level want [games] : finds the goal at which a careful player wins this level as often as wanted.
// If that goal would be so low that getting him drunk no longer matters, the level gets another move and is tried again.
const [, , n, want, games = 220] = process.argv.map((v, i) => (i > 1 ? +v : v));
const P = require('./player')({ file: process.env.FILE });
const L = P.level(n), rate = (goal, mv, T) => { let w = 0; for (let i = 0; i < T; i++) w += P.game(n, goal, mv).win; return w / T };
// What is scored when the goal is out of reach, which is the yardstick for one that matters.
const reach = mv => { let b = 0; for (let i = 0; i < 40; i++) b += P.game(n, 1e6, mv).blood; return b / 40 };
// On a level that goes down, nothing past the first screen is seen without passing its mark, so the yardstick there is a goal that can just be passed.
const deep = !!L.stop, low = +process.env.LOW || .5;
for (let mv = L.mv; mv <= L.mv + 6; mv++) {
  const most = deep ? 0 : reach(mv);
  let a = 40, b = 2400;
  if (!deep && rate(Math.round(most * low / 5) * 5, mv, 120) < want - .02 && mv < L.mv + 6) continue;
  for (let i = 0; i < 9; i++) { const m = Math.round((a + b) / 10) * 5; if (rate(m, mv, games) > want) a = m; else b = m }
  const goal = Math.round((a + b) / 10) * 5;
  let w = 0, foes = 0; const got = [0, 0, 0, 0]; for (let i = 0; i < 300; i++) { const g = P.game(n, goal, mv); if (g.win) { w++; got[P.plungers(g.left)]++ } else foes += g.foes }
  console.log(JSON.stringify({ n, mv, was: L.mv, goal, want, win: +(w / 300).toFixed(3), rated: got.slice(1), most: Math.round(most), foes: +(foes / Math.max(1, 300 - w)).toFixed(1) }));
  break;
}
