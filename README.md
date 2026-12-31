# Drunky Splash

A comic link-and-burst puzzle for the phone. Swipe through three or more pieces alike to get the plumber drunk before the moves run out.

**Play it: https://tanderson5620.github.io/Drunky-Splash/**

- 80 levels on one road through eight maps: apprentice school, Super Plumber World, residential, union meeting, commercial, basketball, Curtis Strange Elementary, the Coca-Cola warehouse
- The tenth level of every map is the hardest, and beating it opens the next map
- Every can counts by the alcohol it really holds
- Links of 5 or more leave a shining piece that clears a line; a link of 9 or more earns a superpower
- Every board has a shape of its own, with grime to scrub off the floor and conveyor belts that move after every turn
- A 3D kart race on every map: three laps against five other plumbers, with drifting and plungers to throw
- Clogged drains, cobwebs, kegs, coffee and toilets get in the way
- Progress is kept on the phone it is played on

## Play

Open `index.html` in a browser, or serve this folder. Nothing has to be installed or built.

## What is where

| Path | What it holds |
| --- | --- |
| `index.html` | The page: the bars, the cards and the map's signs |
| `src/style.css` | How they look |
| `src/logic.js` | The rules and every level, with no drawing in it |
| `src/base.js` | Small helpers for drawing and timing |
| `src/race.js` | The 3D kart race on every map |
| `src/jim.js`, `src/finals.js` | The scenes before level 80 (Jim calls him in) and level 60 (the walk into the arena) |
| `src/lisa.js` | Mrs. Lisa's ten lessons, one before each level of Curtis Strange Elementary |
| `src/pieces.js` | The pictures of the pieces and obstacles |
| `src/scenery.js` | The ground round the board, one look for each map |
| `src/plumber.js` | The plumber: his face, his dance and his sulk |
| `src/van.js` | His van |
| `src/play.js` | Drawing and moving the board |
| `src/effects.js` | Sounds, splashes and bursts |
| `src/screens.js` | The bars, cards, power-ups, saving and the finger |
| `src/map.js` | The road and the eight maps |
| `src/boot.js` | Starting up, and taking over progress from older versions |
| `web/` | The preview picture for shared links and the home screen icon, painted by `tools/cover.js` |
| `build.py` | Folds it all into one page, `dist/index.html`, for places that take a single file |
| `tests/` | Plays the built page in a real browser and checks it |
| `tools/` | Test players for balancing levels, and picture takers |

## Work on it

```sh
python3 build.py          # dist/index.html, which the tests open
node tests/rules.js 3     # the rules alone, a few games of every level
node tests/flow.js a      # the game by its buttons; parts a to g
node tests/soak.js 1-80   # whole games on the real page
node tests/roads.js 0     # the van on each map; 5 for the bridges
```

The tests need Node and Playwright with Chromium.

A joke made by fans. Cutwater and Corona belong to their owners, who have nothing to do with it.
