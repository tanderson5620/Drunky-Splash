/*LOGIC*/
// A straight grid of 7 columns; 9 rows are in play at a time. '#' slab, '.' grass, 'g' toilet roll, 'c' toolbox (two hits, a heart that shines both ways is inside),
// 'h' pot of coffee (sobers him up if its countdown ends), 'r' poop (must reach the foot of its column and go down the drain; rub: how many the level needs).
// 'w' a piece held by a web, 's' toilet, 'k' keg (keg: its number), 't' thorns: a level is not won until all of these are gone.
// k: the kinds of piece a level uses, never more than five. 0 heart, 1 eye, 2 lime, 3 mango, 4 Corona, 5 vodka transfusion.
// stop, at, more: a level that goes on below the screen. The row each screen begins at, the share of the goal that opens the next, the moves that come with it.
// dirt: grime on the floor, 1 light, 2 dark. Whatever bursts on it takes off one coat, and all of it has to go too.
// belt: rings of cells, column and row, that carry whatever lies on them one step along after every turn.
const N=7,ROWS=9,KINDS=6,CAN=2,MANGO=3,CORONA=4,GRAPE=5,ROLL=8,BOX=10,COFFEE=11,POOP=13,TOILET=14,KEG=17,THORN=18,FUSE=6,BOOM=30,TEN=10;
// One road, five maps of ten levels. The kinds of level are mixed, and the tenth of each map is the hardest.
const LEVELS=[
 // Apprentice school
 {mv:16,goal:230,k:[0,1,2,5],m:['#######','#######','#######','#######','#######','#######','#######','#######','#######']},
 {mv:16,goal:190,k:[0,1,2,4],m:['##...##','#######','#######','.##.##.','.##.##.','#######','#######','###.###','###.###']},
 {mv:13,goal:120,k:[0,1,2,5],m:['#######','###.###','##...##','#ww#ww#','.ww#ww.','#ww#ww#','##...##','###.###','#######']},
 {mv:14,goal:250,k:[0,2,3,5],dirt:['0000000','0000000','0000000','0011100','0000000','0011100','0011100','0000000','0000000'],m:['#######','#..#..#','#######','#######','##...##','#######','#######','#..#..#','#######']},
 {mv:14,more:9,goal:260,k:[0,1,2,5],stop:[0,8],at:[.5,1],m:['#######','#.####.','#.#####','#.##..#','####..#','#######','.####.#','#####.#','#######','##.####','##.##.#','#####.#','#.#####','#.##.##','####.##','#######','.#####.']},
 {mv:18,goal:230,k:[0,1,2,4],m:['#.#.#.#','#g###g#','#######','.#####.','##ggg##','.#####.','#######','#g###g#','#.#.#.#']},
 {mv:13,goal:340,k:[0,1,2,3],m:['.#####.','.s###s.','#######','#.###.#','#.s#s.#','#.###.#','#######','.s###s.','.#####.']},
 {mv:28,rub:2,goal:45,k:[0,1,2,5],m:['#r###r#','#######','##.#.##','#######','#######','##...##','#######','#######','.#####.']},
 {mv:14,goal:200,k:[0,1,2,4],m:['#######','#######','##...##','##...##','#wwwww#','#wwwww#','#wwwww#','#######','#######']},
 {mv:17,goal:265,k:[0,1,2,3,4],m:['.#####.','.s###s.','#######','#ww#ww#','.ww.ww.','##ggg##','##.#.##','#s###s#','#######']},
 // Super Plumber World
 {mv:16,goal:255,k:[0,1,2,4],dirt:['0000000','0000000','0000000','0000000','0000000','0011100','0001000','0000000','0000000'],m:['.#####.','#######','#######','#######','#######','..###..','..###..','.#####.','.#####.']},
 {mv:15,goal:305,keg:9,k:[0,1,2,4],m:['#######','###.###','#k###k#','#######','##...##','#######','#k###k#','###.###','#######']},
 {mv:17,goal:295,k:[0,1,2,3,5],dirt:['0000000','0000000','0000000','0111110','0000000','0000000','0000000','0000000','0000000'],m:['#######','#######','##h#h##','#######','.##.##.','#######','#######','##...##','#######']},
 {mv:14,more:10,goal:335,k:[0,1,2,4],stop:[0,8],at:[.4,1],m:['..###..','..###..','.#####.','#######','#######','#.....#','#######','#######','#######','##.#.##','#wwwww#','#wwwww#','.wwwww.','#######','#######','#.....#','#######']},
 {mv:15,goal:190,k:[0,1,2,3,4],belt:['12 22 32 42 52 53 54 55 56 46 36 26 16 15 14 13'],m:['#######','#######','#######','##...##','.#...#.','##...##','#######','#.###.#','#######']},
 {mv:14,goal:165,k:[0,1,2,5],m:['..###..','.w###w.','wsw#wsw','#w#.#w#','##...##','#w#.#w#','wsw#wsw','.w###w.','..###..']},
 {mv:20,goal:465,k:[0,1,2,3,4],dirt:['0000000','0000000','0011100','0000000','0000000','0000000','0111110','0000000','0000000'],m:['#######','##c#c##','#######','#.###.#','##c#c##','#.###.#','#######','##c#c##','#######']},
 {mv:14,more:10,goal:815,k:[0,1,2,3],stop:[0,8],at:[0.45,1],m:['#######','#.#.#.#','#.#.#.#','#######','#######','#######','#######','#######','#######','#######','#c###c#','#######','##...##','##...##','#######','#c###c#','#######']},
 {mv:11,goal:430,keg:12,k:[0,2,3,5],belt:['16 17 18 28 38 48 58 57 56 55 45 35 25 15'],m:['###.###','#######','#ww#ww#','wkw#wkw','#ww#ww#','#######','##...##','##...##','.#####.']},
 {mv:18,goal:485,keg:10,k:[0,1,2,3,4],m:['#.#.#.#','#######','#k###k#','#######','##c.c##','##...##','##...##','#k###k#','#######']},
 // Residential
 {mv:27,rub:2,goal:165,k:[0,1,2,5],m:['...#...','..###..','.#####.','#r###r#','#######','#######','##.#.##','##.#.##','#######']},
 {mv:15,goal:205,k:[0,1,2,4],belt:['02 12 22 32 42 52 62 63 64 65 55 45 35 25 15 05 04 03'],m:['t#####t','t#####t','#######','#..#..#','#..#..#','#######','#######','t##.##t','t##.##t']},
 {mv:25,goal:45,k:[0,1,2,4,5],dirt:['0000000','0000000','0000000','0111110','0000000','0111110','0000000','0000000','0000000'],m:['#######','#ggggg#','#######','.#####.','##...##','.#####.','#######','#ggggg#','#######']},
 {mv:16,more:11,goal:375,k:[0,1,2,4],stop:[0,8],at:[.4286,1],m:['###.###','#######','#.s#s.#','#######','..###..','##s#s##','#.###.#','#######','#######','####...','#s###s#','##.####','##.####','####.##','#s##.s#','...####','...####']},
 {mv:34,rub:2,goal:160,k:[0,1,2,3,5],dirt:['0000000','0000000','0000000','0001000','0001000','0001000','0000000','0011100','0000000'],m:['#r###r#','#######','#######','##.#.##','##.#.##','##.#.##','#ggggg#','#######','#.###.#']},
 {mv:26,goal:270,keg:14,k:[0,1,2,3,4],m:['###.###','#sk#ks#','#.###.#','#######','#..#..#','#######','#.###.#','#sk#ks#','###.###']},
 {mv:15,goal:265,k:[0,1,2,4],belt:['03 13 23 24 25 15 05 04','44 45 55 65 64 63 53 43'],m:['#######','###.###','w#w#w#w','t#####t','#.###.#','#######','t#####t','w#w#w#w','##...##']},
 {mv:11,more:7,goal:495,k:[0,1,2,3],stop:[0,8,16],at:[.3333,.6667,1],dirt:['0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0100000','0111100','0000000','0000000','0000000','0000000','0000000'],m:['#####..','#####..','#######','#..####','#..####','####..#','####..#','#######','#######','...####','#######','####...','#######','...####','#######','####...','#######','.######','.#....#','.####.#','...##.#','#####.#','#.....#','#######','#######']},
 {mv:16,goal:235,k:[0,1,2,5],belt:['03 13 23 33 43 53 63 64 65 55 45 35 25 15 05 04'],m:['#######','#.###.#','#sttts#','#######','#.....#','#######','#sttts#','#######','##.#.##']},
 {mv:14,more:10,goal:735,k:[0,1,2,3,5],stop:[0,8,16],at:[0.28,0.6,1],m:['...#...','..###..','.#####.','#######','#ww#ww#','#ww#ww#','#######','#######','#######','###.###','#s###s#','#######','##...##','#t###t#','.#####.','.#####.','#######','.#####.','.wwwww.','.wcwcw.','.wwwww.','#######','##ggg##','#.###.#','#.###.#']},
 // Union meeting
 {mv:22,goal:355,k:[0,1,2,4,5],dirt:['0000000','0000000','0011100','0000000','0000000','0000000','0012100','0000000','0000000'],m:['#######','#c###c#','#######','##ggg##','##g.g##','##ggg##','#######','#c###c#','.#####.']},
 {mv:14,goal:340,keg:9,k:[0,1,2,5],belt:['15 25 35 45 55 56 57 58 48 38 28 18 17 16'],m:['#######','#.###.#','#######','k#k#k#k','#######','#######','##...##','##...##','.#####.']},
 {mv:14,more:10,goal:190,k:[0,1,2,5],stop:[0,8,16],at:[.25,.625,1],keg:10,m:['#######','###.###','###.###','.##k##.','#######','#######','#..#..#','#.###.#','#######','###..##','#k###k#','#.#####','#.###..','#######','.####.#','.######','#######','#######','#k###k#','#.....#','#######','#######','.k###k.','..###..','..###..']},
 {mv:23,rub:2,goal:410,k:[0,1,2,3,4],dirt:['0000000','0000000','0000000','0000000','0000000','0000000','0011100','0111110','0000000'],m:['#.r#r.#','#######','#######','#.#.#.#','##ccc##','#######','#.###.#','#######','##...##']},
 {mv:14,goal:45,k:[0,1,2,3,5],m:['www.www','wtw#wtw','www#www','.#####.','.##.##.','.#####.','www#www','wtw#wtw','www.www']},
 {mv:32,rub:2,goal:45,k:[0,1,2,3,4],m:['#r###r#','#.###.#','##h#h##','##.#.##','#######','##.#.##','#######','#.ggg.#','#######']},
 {mv:20,goal:230,keg:34,k:[0,1,2,4,5],belt:['12 13 14 15 25 35 45 55 54 53 52 51 41 31 21 11'],m:['##...##','#######','##www##','##wkw##','##www##','#######','.#####.','.##.##.','#######']},
 {mv:13,more:10,goal:715,k:[0,1,2,3],stop:[0,8],at:[.4444,1],dirt:['0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0110110','0000000'],m:['####.##','####.##','#######','...####','#c###c#','####...','#######','##.####','#######','#######','..#####','##ttt..','##ttt..','##ttt##','..#####','#######','#######']},
 {mv:15,goal:405,k:[0,1,2,3],dirt:['0000000','0000000','0000000','0000000','0000000','0112110','0000000','0000000','0000000'],m:['#######','#######','####..#','s#s#s#s','#..####','#######','####..#','#w#w#w#','#..####']},
 {mv:20,goal:240,keg:12,k:[0,1,2,4,5],m:['##.#.##','#k###k#','.#####.','t#s#s#t','##.#.##','##h#h##','.#####.','t#####t','##.#.##']},
 // Commercial
 {mv:22,goal:535,k:[0,2,3,4,5],belt:['12 22 32 42 52 53 54 55 45 35 25 15 14 13'],m:['###.###','#h###h#','#######','##...##','##...##','##ccc##','.#####.','#h###h#','#######']},
 {mv:16,goal:425,keg:11,k:[0,1,2,3,4],belt:['14 15 25 35 45 55 54 53 43 33 23 13'],m:['###.###','#k###k#','t#####t','#######','##...##','#######','t#####t','#k###k#','###.###']},
 {mv:14,more:9,goal:300,k:[0,1,2,3,4],stop:[0,8,16],at:[.3,.6,1],keg:10,m:['###.###','###.###','#ww#ww#','.ww#ww.','.ww.ww.','.#####.','#######','###.###','#######','##...##','#s.#.s#','#######','#######','##.#.##','#s...s#','#######','#######','#####..','#k#.#k#','###.###','#######','..#k###','#######','##..###','#######']},
 {mv:32,rub:3,goal:45,k:[0,1,2,3,4],dirt:['0000000','0000000','0000000','0000000','0011100','0011100','0000000','0000000','0000000'],m:['#r#r#r#','#######','##ggg##','#######','#.###.#','#.###.#','#######','##ggg##','##.#.##']},
 {mv:16,goal:415,keg:12,k:[0,1,2,3,4],dirt:['0000000','0000000','0000000','0111110','0000000','0000000','0000000','0000000','0000000'],m:['.##.##.','.##.##.','.##.##.','#######','#ww#ww#','#wk#kw#','#ww#ww#','#######','#######']},
 {mv:14,more:9,goal:515,keg:11,k:[0,1,2,5],stop:[0,8,16],at:[0.3,0.6,1],dirt:['0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0011100','0101010','0010100','0000000','0000000','0000000','0000000','0000000','0000000'],m:['#######','#######','#.###.#','#.###.#','#.###.#','#######','#######','#######','#######','#######','.#####.','.#k#k#.','.#####.','.#####.','#######','#######','#######','##.#.##','#h#.#h#','##.#.##','#######','##...##','#######','#h###h#','###.###']},
 {mv:22,rub:2,goal:285,k:[0,1,2,4,5],belt:['13 23 33 43 53 54 55 56 46 36 26 16 15 14'],m:['##r#r##','#######','#c###c#','#######','##h.h##','##...##','#######','#c###c#','#.###.#']},
 {mv:16,more:10,goal:45,k:[0,1,2,4,5],stop:[0,8,16,24],at:[.1818,.4545,.7273,1],keg:9,m:['#######','#.....#','#ww#ww#','#ww#ww#','.ww#ww.','#######','#######','##.#.##','#######','##...##','#s###s#','#######','#.###.#','#######','#s###s#','##...##','#######','#.###.#','#..#..#','##ttt##','##ttt##','.#ttt#.','###.###','###.###','#######','...####','#k###k#','####.##','####.##','##.####','#k.##k#','####...','####...']},
 {mv:18,goal:510,keg:12,k:[0,1,2,3,5],belt:['24 34 44 45 46 36 26 25'],m:['##.#.##','#s###s#','#######','w#k#k#w','w#####w','w##.##w','#######','t#####t','t##.##t']},
 {mv:16,more:9,goal:885,keg:10,k:[0,1,2,3,5],stop:[0,8,16,24,32],at:[0.15,0.35,0.55,0.77,1],m:['...#...','..###..','..###..','.#####.','.#####.','#######','#######','#######','#######','.#####.','.ww#ww.','.ws#sw.','.ww#ww.','##...##','##...##','#######','#######','#######','#k#.#k#','##...##','###.###','#######','#k###k#','.##.##.','#######','#.###.#','#.ttt.#','#.tct.#','#.ttt.#','#.###.#','#######','###.###','#######','#######','#s#.#s#','#######','#.h#h.#','#.###.#','#k#s#k#','#######','..###..']},
 // Basketball, where the balls go down the hoops instead of poops down the drains
 {mv:26,rub:2,goal:130,k:[0,1,2,5],m:['#######','#r#.#r#','###.###','#######','#######','##.#.##','##.#.##','#######','#######']},
 {mv:18,goal:570,keg:11,k:[0,1,2,3,4],m:['###.###','#######','ww###ww','#######','#k###k#','#######','#kw#wk#','.#####.','.##.##.']},
 {mv:22,goal:215,k:[0,1,2,4,5],dirt:['0000000','0000000','0000000','0100010','0101010','0110110','0000000','0011100','0000000'],m:['#######','#######','#######','##.#.##','##.#.##','h#####h','#######','#######','.#####.']},
 {mv:16,more:10,goal:545,k:[0,1,2,3,5],stop:[0,8],at:[0.47,1],m:['#######','#######','#.###.#','##w#w##','ww###ww','#######','w#####w','#######','..###..','.#####.','#######','#s.#.s#','#s.#.s#','#w###w#','##w#w##','#######','#######']},
 {mv:26,rub:3,goal:395,k:[0,1,2,4,5],belt:['13 23 33 43 53 54 55 56 46 36 26 16 15 14'],m:['#r#r#r#','g#####g','.#####.','#######','#######','#######','#######','..###..','..###..']},
 {mv:18,goal:450,keg:12,k:[0,1,2,3,4],m:['#######','#######','#######','t#k#k#t','#k.#.k#','#t.#.t#','#######','..###..','..###..']},
 {mv:16,more:10,goal:240,keg:10,k:[0,1,2,4,5],stop:[0,8,16],at:[0.313,0.627,1],m:['.#####.','.#####.','#######','w#####w','#w.#.w#','w#.#.#w','w#####w','#######','###.###','#######','s#####s','.##.##.','#s#.#s#','#######','#######','.#####.','.#####.','.#####.','#######','k#####k','#######','##w#w##','#w###w#','..#k#..','..###..']},
 {mv:26,rub:2,goal:520,k:[0,2,3,4,5],dirt:['0000000','0000000','0000000','0000000','0000000','0111110','0221220','0000000','0000000'],m:['#r###r#','#######','#######','##.#.##','#c.#.c#','.c###c.','.#####.','..###..','..###..']},
 {mv:20,goal:545,k:[0,1,2,3,4],belt:['12 22 32 42 52 53 54 55 45 35 25 15 14 13'],m:['.#h#h#.','#######','#######','#######','#######','.#####.','##s.s##','t##.##t','##t#t##']},
 {mv:19,more:11,rub:2,goal:935,keg:10,k:[0,1,2,3,5],stop:[0,8,16,24,32],at:[0.188,0.376,0.564,0.752,1],dirt:['0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0010100','0000000','0000000','0000000','1000001','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000'],m:['###.###','#######','#######','#######','##w#w##','#w.#.w#','w#.#.#w','.#####.','.#####.','#######','#.###.#','#######','#k###k#','#######','k#####k','.#####.','.#####.','#######','#######','#######','##.#.##','#s.#.s#','#.s#s.#','#######','#######','#######','#######','h#.#.#h','.#.#.#.','.tt#tt.','#######','#######','#######','#######','##r#r##','#k###k#','.#####.','g#####g','#g...g#','#######','.#####.']},
 // Curtis Strange Elementary
 {mv:30,rub:2,goal:460,k:[0,1,2,5],dirt:['0000000','0000000','0000000','1100011','1110111','0000000','0000000','0000000','0000000'],m:['..###..','..r#r..','#######','#######','#######','##.#.##','##.#.##','gg###gg','#######']},
 {mv:22,goal:65,k:[0,1,2,3,4],belt:['23 33 43 44 45 46 36 26 25 24'],dirt:['0000000','0000000','1002001','0010100','2021202','2000002','0211120','0002000','0000000'],m:['..###..','..###..','#######','#.###.#','#######','#######','#######','#######','###.###']},
 {mv:20,goal:340,keg:13,k:[0,1,2,3,5],belt:['11 21 31 41 51 52 53 43 33 23 13 12'],m:['#######','#######','.#####.','#######','#k###k#','##...##','##k#k##','#######','#k#.#k#']},
 {mv:22,goal:315,k:[0,1,2,4,5],m:['#######','##w#w##','wc###cw','#h###h#','h#.c.#h','#..#..#','##.#.##','ww###ww','#######']},
 {mv:15,more:9,goal:810,k:[0,1,2,3,4],stop:[0,8,16],at:[0.313,0.627,1],m:['#######','#######','#w###w#','w.###.w','##w#w##','.w###w.','.#####.','w#####w','#######','w#####w','##...##','w#####w','#sw#ws#','###.###','###s###','##w#w##','..###..','#######','#ww#ww#','##w#w##','#t...t#','##w#w##','w#####w','#w###w#','#######']},
 {mv:31,rub:3,goal:340,k:[0,2,3,4,5],m:['###.###','#r###r#','#######','gg###gg','##h#h##','#.t#t.#','#t...t#','#######','#######']},
 {mv:22,goal:570,k:[0,1,2,3,5],belt:['01 11 21 22 23 24 14 04 03 02','44 54 64 65 66 67 57 47 46 45'],m:['..###..','#######','#w###w#','#w###w#','#######','#.###.#','#w###w#','#######','.#s#s#.']},
 {mv:20,more:17,goal:540,keg:11,k:[0,1,2,4,5],stop:[0,8,16,24],at:[0.235,0.47,0.705,1],dirt:['0000000','0000000','0011100','0000000','0100010','1000001','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0202020','2200022','0002000','0000000','0000000','0000000','0000000'],m:['..###..','..###..','.#####.','.#.#.#.','##.#.##','#######','#######','#######','#######','#######','#######','.#####.','.#####.','#####k#','#######','..###..','..###..','#######','##w#w##','w#####w','#######','#s.#.s#','#..#..#','#######','#######','#######','#######','#k...k#','#######','.##k##.','.#####.','#######','#######']},
 {mv:22,goal:590,keg:13,k:[0,1,2,3,4],m:['..###..','#######','k#h.h#k','#t###t#','.#####.','#t#t#t#','#s###s#','##s#s##','#######']},
 {mv:25,more:26,rub:3,goal:500,keg:11,k:[0,1,2,4,5],stop:[0,8,16,24,32],at:[0.188,0.376,0.564,0.752,1],dirt:['0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0010100','1000001','0000000','0001000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','2000002','2000002','0000000','0000000'],m:['#######','#######','##w#w##','w#...#w','#.w#w.#','#h###h#','#w...w#','#######','#######','#######','#.k#k.#','#######','#######','.#.#.#.','#k.#.k#','#######','#######','#######','#######','###s###','w#...#w','.s###s.','.w#.#w.','#######','#######','#######','###.###','###.###','.#####.','.#ctct.','#######','#######','.#####.','r#####r','###r###','#######','#######','s#####s','#.###.#','#k###k#','.#####.']},
 // The Coca-Cola warehouse: a poop problem in every corner of it
 {mv:26,rub:2,goal:408,k:[0,1,2,4,5],belt:['13 23 33 43 53 54 55 45 35 25 15 14'],m:['##r.r##','###.###','.##.##.','.#####.','#######','#######','ww###ww','#######','#######']},
 {mv:29,rub:3,goal:495,k:[0,1,2,3,4],dirt:['0000000','0000000','0000000','0001000','0000000','1100011','1000001','1000001','0000000'],m:['##r#r##','###r###','#######','.g###g.','.#g#g#.','##...##','###.###','#######','#######']},
 {mv:26,rub:2,goal:665,k:[0,1,2,3,5],belt:['02 12 22 23 24 25 15 05 04 03','43 53 63 64 65 66 56 46 45 44'],m:['.#####.','.#r#r#.','#######','#######','#.###.#','#######','#######','#######','ww###ww']},
 {mv:33,rub:3,goal:220,k:[0,1,2,4,5],dirt:['0000000','0000000','0000000','1000001','0000000','1022201','0200020','2012102','0000000'],m:['..###..','#r#r#r#','#######','#.###.#','#######','#######','#######','#######','#######']},
 {mv:29,rub:3,goal:150,keg:12,k:[0,1,2,3,4],m:['#r#r#r#','#######','g#####g','k#####k','#.###.#','#k#.#k#','###.###','.#####.','.#####.']},
 {mv:16,more:10,rub:2,goal:320,k:[0,2,3,4,5],stop:[0,8,16],at:[0.313,0.627,1],m:['..###..','..###..','#w###w#','#######','#ww#ww#','##w#w##','w##.##w','..###..','..###..','#######','#######','.#w#w#.','#######','#sw#ws#','#s#.#s#','###.###','#######','#r###r#','.#####.','.#####.','w#####w','##.#.##','w#.#.#w','..w#w..','..###..']},
 {mv:31,rub:3,goal:140,k:[0,1,2,4,5],m:['..#r#..','#######','#######','#c###c#','c#####c','#######','t#...#t','t#####t','###.###']},
 {mv:30,rub:4,goal:195,k:[0,1,2,3,4],m:['..r#r..','..###..','#######','#######','s#h.h#s','h##.##h','#.###.#','###s###','#######']},
 {mv:16,more:9,rub:3,goal:740,keg:11,k:[0,1,2,3,5],stop:[0,8,16,24],at:[0.235,0.47,0.705,1],dirt:['0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0100010','0000000','0001000','0001000','1000001','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000'],m:['#######','#######','###s###','#######','#######','.#s#s#.','.#s#s#.','.#####.','.#####.','.#####.','#######','##...##','##w#w##','##w#w##','kk###kk','#######','#######','#######','.#####.','.#####.','##.#.##','t#.t.#t','##t#t##','#######','#######','###r###','##r#r##','#######','.##s##.','..###..','#######','s#####s','###.###']},
 {mv:22,more:15,rub:4,goal:740,keg:12,k:[0,1,2,4,5],stop:[0,8,16,24,32],at:[0.188,0.376,0.564,0.752,1],dirt:['0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0010100','0010100','0100010','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0000000','0220220','0002000','0000000','0000000'],m:['#######','#######','w#w#w#w','.#h#h#.','.#####.','#w...w#','#w###w#','.#####.','.#####.','#######','#######','s#s#s#s','#######','##.#.##','##.s.##','#######','###.###','#######','#k#.#k#','.#t#t#.','#k###k#','#.###.#','##t#t##','#######','#######','#######','w#####w','.#c#c#.','.s#.#s.','#s###s#','#w###w#','#######','..###..','.r###r.','r##.##r','###.###','#######','g#####g','kg###gk','#######','#######']}];
let S;
// Which map a level is on, from 0, and its place there, from 1.
const LAST=LEVELS.length,MAPS=LAST/TEN,land=n=>(n-1)/TEN|0,place=n=>(n-1)%TEN+1,boss=n=>n%TEN===0,hoops=(n=S.lv)=>land(n)===5,depot=(n=S.lv)=>land(n)===7;
const rnd=()=>S.k[Math.random()*S.k.length|0];
// New pieces are a little shy of a crowd: one that would make a group of five or more alike is, this often, drawn again. It keeps the long links, and the shining pieces and superpowers they leave, a fifth rarer than plain chance would, and the short ones as they were.
const SHY=.6,crowd=(c,r,k)=>{const seen=new Set([c*64+r]),q=[[c,r]];for(const[a,b]of q){if(q.length>4)return true;for(let i=a-1;i<a+2;i++)for(let j=b-1;j<b+2;j++)if(S.g[i]?.[j]?.k===k&&!S.g[i][j].web&&!seen.has(i*64+j)){seen.add(i*64+j);q.push([i,j])}}return q.length>4},shy=(c,r)=>{let k=rnd();while(Math.random()<SHY&&crowd(c,r,k))k=rnd();return k};
const tile=(c,r)=>c>=0&&c<N&&S.tile[c][r]>=0,on=(c,r)=>r>=S.top&&r<S.top+ROWS&&tile(c,r);
// Webs, toilets, kegs and thorns stay where they are, and pieces fall past them. A loose piece is one that can be linked.
const stuck=o=>!!o&&(!!o.web||o.k===TOILET||o.k===KEG||o.k===THORN),loose=o=>o.k<KINDS&&!o.web;
const near=(c,r)=>{const a=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if((i||j)&&on(c+i,r+j))a.push([c+i,r+j]);return a};
const at=p=>S.g[p[0]][p[1]];
const cells=f=>{const a=[];for(let c=0;c<N;c++)for(let r=S.top;r<S.top+ROWS;r++)if(on(c,r)&&S.g[c][r]&&f(S.g[c][r]))a.push([c,r]);return a};
function hasMove(){const seen=new Set();
 for(const p of cells(loose)){if(seen.has(key(p)))continue;const k=at(p).k,q=[p];seen.add(key(p));
  for(let i=0;i<q.length;i++)for(const v of near(...q[i])){const id=key(v),o=at(v);if(!seen.has(id)&&o?.k===k&&!o.web){seen.add(id);q.push(v)}}
  if(q.length>2)return true}
 return false}
// With no link left the loose pieces are dealt anew. Should obstacles still leave no room for one, they give way one by one.
function mix(){for(;;){let n=0;do{for(const p of cells(loose))at(p).k=rnd()}while(!hasMove()&&++n<300);const o=n<300?[]:cells(o=>o.web||o.k===THORN);if(!o.length)return;const p=o[Math.random()*o.length|0];S.g[p[0]][p[1]]=make(rnd())}}
const make=k=>k===BOX||k===TOILET?{k,hp:k===TOILET?3:2,dy:0,v:0}:k===COFFEE?{k,t:FUSE,dy:0,v:0}:{k,dy:0,v:0};
const MARK={g:ROLL,c:BOX,h:COFFEE,r:POOP,s:TOILET,k:KEG,t:THORN};
const level=n=>LEVELS[n-1];
function deal(n){
 const L=level(n);
 S={ed:31,lv:n,k:L.k,top:0,scr:0,mv:L.mv,blood:0,goal:L.goal,tile:[],g:[],gr:[],rn:L.rub||0,rg:0,rs:0,rita:0,xt:0};
 for(let c=0;c<N;c++){S.tile[c]=[];S.g[c]=[];S.gr[c]=[];for(let r=0;r<L.m.length;r++){const ch=L.m[r][c];S.tile[c][r]=ch==='.'?-1:0;S.gr[c][r]=+(L.dirt?.[r]?.[c]||0);S.g[c][r]=ch==='.'?null:make(MARK[ch]??rnd());if(ch==='r')S.rs++;if(ch==='w')S.g[c][r].web=1;if(ch==='k')S.g[c][r].t=L.keg}}
 S.g.forEach((col,c)=>col.forEach((o,r)=>{if(o&&o.k<KINDS)o.k=shy(c,r)}));mix()}
const kindOf=ch=>at(ch[0]).k;
function canAdd(ch,p){const o=at(p);if(!o||!loose(o))return false;if(!ch.length)return true;
 const l=ch[ch.length-1];return Math.max(Math.abs(l[0]-p[0]),Math.abs(l[1]-p[1]))===1&&o.k===kindOf(ch)&&!ch.some(q=>q[0]===p[0]&&q[1]===p[1])}
const key=p=>p[0]*64+p[1];
// The two lines through a cell: 0 its column, 3 its row. A piece can shine along one of them, or along both (6).
const line=(c,r,w)=>(w?Array.from({length:N},(_,i)=>[i,r]):Array.from({length:ROWS},(_,j)=>[c,S.top+j])).filter(p=>on(...p));
const ways=w=>w===6?[0,3]:[w];
// A long link sets the line by the way it ran overall, first piece to last.
const lie=(p,q)=>Math.abs(q[1]-p[1])<Math.abs(q[0]-p[0])?3:0;
// A shining piece takes its whole line with it, and wakes any other it reaches. Toilet rolls, coffee and thorns beside a burst go with it; a toolbox or a toilet there takes one hit, a web tears.
// Each piece that goes knocks one off the number of a keg beside it, and a straight hit three. At nothing the keg blows and takes all around it, toilets and webbed pieces too. tap: who knocks which keg.
// via: which piece set off which, so that a burst can run outwards from where it started.
function spread(hit){const crack=new Map(),q=[...hit.values()],rays=[],kegs=new Set(),wreck=new Set(),tap=[],via=new Map(),goes=p=>{const o=at(p),k=o.k;return!(k===POOP||k===BOX||k===KEG&&!kegs.has(key(p))||(o.web||k===TOILET)&&!wreck.has(key(p)))};
 for(let i=0,more=true;more;){more=false;
  for(;i<q.length;i++){const w=at(q[i]).w;if(w!=null)for(const v of ways(w)){rays.push([q[i],v]);for(const p of line(...q[i],v))if(!hit.has(key(p))){hit.set(key(p),p);via.set(key(p),q[i]);q.push(p)}}}
  tap.length=0;for(const p of cells(o=>o.k===KEG)){if(kegs.has(key(p)))continue;const by=new Set(near(...p).filter(v=>hit.has(key(v))&&goes(v)).map(key)),n=by.size+(hit.has(key(p))?3:0);
   if(n>=at(p).t){kegs.add(key(p));more=true;if(!hit.has(key(p))){hit.set(key(p),p);via.set(key(p),near(...p).find(v=>by.has(key(v))))}for(const v of near(...p)){wreck.add(key(v));if(!hit.has(key(v))){hit.set(key(v),v);via.set(key(v),p);q.push(v)}}}else if(n)tap.push([p,n,by])}}
 for(const p of [...hit.values()])if(!goes(p)){hit.delete(key(p));if(at(p).k!==POOP&&at(p).k!==KEG)crack.set(key(p),p)}
 for(const p of [...hit.values()])for(const q of near(...p)){const o=at(q),k=o.k;if(k===ROLL||k===COFFEE||k===THORN){if(!hit.has(key(q))){hit.set(key(q),q);via.set(key(q),p)}}else if((k===BOX||k===TOILET||o.web)&&!hit.has(key(q)))crack.set(key(q),q)}
 const out=[...hit.values()];return{hit:out,crack:[...crack.values()],rays,tap,via,kegs:kegs.size,cut:out.some(p=>at(p).k===THORN)}}
// A level is won on blood alcohol. S.blood counts it in points; bac() turns points into the figure shown.
// Cans count by what is on their label, in percent alcohol: 12.5 for both margaritas, which makes them twice as strong as blood, 7 for the Vodka Transfusion and 4.6 for a Corona. Hearts and eyes count once: less blood, stronger drink.
// A Corona goes upside down into the next drink: the next Cutwater link is a Coronarita, worth double. A mango link costs no move and orders a round.
const ABV={[CAN]:12.5,[MANGO]:12.5,[GRAPE]:7,[CORONA]:4.6},drink=k=>k in ABV,cutwater=k=>drink(k)&&k!==CORONA,rate=k=>drink(k)?ABV[k]/6.25:1;
const target=(n=S.lv)=>Math.round(n<51?8+32*(n-1)/49:40+(n-50)/3)/100,bac=v=>v/S.goal*target();
// What a link leaves behind it: S.rita after Coronas until Cutwaters are drunk, and after mango two pieces turned into limes.
function serve(k){S.rita=k===CORONA?1:cutwater(k)?0:S.rita;const got=[];if(k!==MANGO)return got;const free=cells(o=>loose(o)&&!cutwater(o.k)&&o.w==null);
 while(got.length<2&&free.length){const p=free.splice(Math.random()*free.length|0,1)[0];S.g[p[0]][p[1]]=make(CAN);got.push(p)}return got}
// What a link does. Five or six leave a piece that shines along one line, seven or more one that shines along both.
function plan(ch){const n=ch.length,s=spread(new Map(ch.map(p=>[key(p),p]))),kind=kindOf(ch),per=rate(kind)*(cutwater(kind)&&S.rita?2:1),last=ch[n-1];
 return{...s,kind,per,n,gain:n*(n-1)/2*per+(s.hit.length-n)*2+s.crack.length*2+s.kegs*BOOM,leave:n>4?[last,{...make(kind),w:n>6?6:lie(ch[0],last)}]:null}}
// A link this long earns a superpower.
const EARNS=9;
// Superpowers cost no move. The wrench takes a piece and all around it, the flush one kind from the whole board, the burst pipe a row and a column.
function chop(tool,p){const k=at(p).k,hit=new Map((tool==='pipe'?[p,...line(...p,0),...line(...p,3)]:tool==='wrench'?[p,...near(...p)]:cells(o=>o.k===k)).map(q=>[key(q),q])),s=spread(hit);
 return{...s,rays:tool==='pipe'?[[p,0],[p,3],...s.rays]:s.rays,kind:-1,per:1,n:0,gain:(s.hit.length+s.crack.length)*2+s.kegs*BOOM,leave:null}}
const crack=p=>{const o=at(p);if(o?.web)delete o.web;else if(o?.k===BOX&&--o.hp<1)S.g[p[0]][p[1]]={...make(S.k[0]),w:6};else if(o?.k===TOILET&&--o.hp<1)S.g[p[0]][p[1]]=null};
// Thorns that nobody cut this move take over a piece beside them, as long as there is still room to play.
function creep(){const all=cells(loose),edge=all.filter(p=>at(p).w==null&&near(...p).some(q=>at(q)?.k===THORN));if(all.length<16||!edge.length)return null;const p=edge[Math.random()*edge.length|0],was=at(p);S.g[p[0]][p[1]]=make(THORN);return{p,was}}
// After a linked move every pot of coffee left counts down. Returns the blood lost.
function wind(){let lost=0;const dry=[];for(const p of cells(o=>o.k===COFFEE))if(--at(p).t<1){lost+=Math.round(S.goal*.08);S.g[p[0]][p[1]]=make(ROLL);dry.push(p)}
 return{lost,dry}}
const fresh=(c,r)=>{const held=cells(o=>o.k===POOP).length;if(S.rs<S.rn&&held<2&&Math.random()<(held?.08:.35)){S.rs++;return make(POOP)}return make(shy(c,r))};
function settle(){const foot=S.top+ROWS-1;for(let c=0;c<N;c++){let to=foot,miss=0;const shut=r=>!on(c,r)||stuck(S.g[c][r]);
  for(let r=foot;r>=S.top;r--){if(shut(r)||!S.g[c][r])continue;while(shut(to))to--;const o=S.g[c][r];if(to!==r){S.g[c][to]=o;S.g[c][r]=null;o.dy=r-to}to--}
  for(let r=foot;r>=S.top;r--)if(on(c,r)&&!S.g[c][r]){const o=fresh(c,r);o.dy=-(r-S.top+(S.top?2:1)+miss++*.35);S.g[c][r]=o}}
 if(!hasMove())mix()}
// Poops lying at the foot of their column, over the drain.
const fallen=()=>cells(o=>o.k===POOP).filter(([c,r])=>!S.tile[c].some((t,j)=>j>r&&t>=0));
const take=ps=>{for(const p of ps){S.g[p[0]][p[1]]=null;S.rg++}};
// Bursting something on a grimy cell takes one coat off it.
const wash=([c,r])=>S.gr[c][r]>0&&!!S.gr[c][r]--,grimy=()=>cells(()=>true).filter(([c,r])=>S.gr[c][r]>0).length;
// The belts move on by one cell, with everything on them. Returns what moved and how far back it came from.
const belts=(n=S.lv)=>(level(n).belt||[]).map(b=>b.split(' ').map(v=>[+v[0],+v[1]]));
function roll(){const moved=[];for(const b of belts()){const o=b.map(at);b.forEach((p,i)=>{const j=(i||b.length)-1;S.g[p[0]][p[1]]=o[j];if(o[j])moved.push([o[j],b[j][0]-p[0],b[j][1]-p[1]])})}if(moved.length&&!hasMove())mix();return moved}
// Obstacles still to clear on this screen.
const foes=()=>cells(stuck).length+grimy();
// A level can go on below the screen. Each screen has a mark for his BAC, and is passed once that is reached and nothing on it is left to clear.
const stops=(n=S.lv)=>level(n).stop||[0],lowest=()=>S.scr>=stops().length-1,mark=(i=S.scr)=>Math.round(S.goal*(level(S.lv).at?.[i]??1)),passed=()=>!lowest()&&S.blood>=mark()&&!foes();
// On to the next screen, with more moves in hand. Returns what lay above it, which is gone.
function sink(){const out=[];S.top=stops()[++S.scr];S.mv+=level(S.lv).more;S.g.forEach((col,c)=>{for(let r=0;r<S.top;r++)if(col[r]){out.push([[c,r],col[r]]);col[r]=null}});if(!hasMove())mix();return out}
const done=()=>lowest()&&S.blood>=S.goal&&S.rg>=S.rn&&!foes();
// The link worth most among those up to five long, for the idle nudge.
function hint(){let b=null,m=-1;const go=ch=>{const n=ch.length,k=kindOf(ch),v=n<3?-1:n*(n-1)/2*(rate(k)||.5);if(v>m){m=v;b=ch.slice()}if(n<5)for(const p of near(...ch[n-1]))if(canAdd(ch,p)){ch.push(p);go(ch);ch.pop()}};for(const p of cells(loose))go([p]);return b}
const full=()=>Math.max(0,Math.min(1,S.blood/S.goal));
const plungers=left=>left>5?3:left>2?2:1;
/*END*/
