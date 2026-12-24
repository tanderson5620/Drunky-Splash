# Drunky-Splash

A comic link-and-burst puzzle for the phone. Swipe through three or more pieces alike to raise the hero's blood alcohol before the moves run out.

- 34 levels on three grounds: 14 nights, 12 obstacle levels and 8 cellar levels that slide down to new screens
- Every can counts by the alcohol it really holds
- Links of 5 or more leave a shining piece that clears a line; links of 7 or more earn a superpower
- Progress is kept on the phone it is played on

## Play

Open `index.html` in a browser, or serve this folder. Nothing has to be installed or built.

## What is where

| Path | What it holds |
| --- | --- |
| `index.html` | The page: the bars, the cards and the map's signs |
| `src/style.css` | How they look |
| `src/logic.js` | The rules and every level, with no drawing in it |
| `src/pieces.js` | The pictures of the pieces and obstacles |
| `src/scenery.js` | The lawn, the board and the baked pictures |
| `src/play.js` | Drawing and moving the board |
| `src/effects.js` | Sounds, splashes and bursts |
| `src/screens.js` | The bars, cards, superpowers, saving and the finger |
| `src/map.js` | The world map |
| `src/boot.js` | Starting up |
| `build.py` | Folds it all into one page, `dist/index.html`, for places that take a single file |
| `tests/` | Plays the built page in a real browser and checks it |
| `tools/` | Test players for balancing levels, and picture takers |

## Work on it

```sh
python3 build.py                  # dist/index.html, which the tests open
node tests/rules.js 3             # the rules alone, a few games of every level
node tests/flow.js a              # the game by its buttons; parts a to e
node tests/finger.js              # swiping, by touch and by mouse
node tests/soak.js 1,2,1001 2 7   # whole games on the real page
SEE=.12 node tools/balance.js 1 14 100 4   # how often a casual player wins nights 1 to 14
```

The tests need Node and Playwright with Chromium. `tests/cost.js` and `tests/costmap.js` measure drawing speed in WebKit, the iPhone's engine.
