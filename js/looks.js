// 景色の色と、区間ごとに生えるもの
// 色: 空上, 空中, 地平, 太陽, 地面A, 地面B, 建物1-4, 窓, 道, 台, 影
const L=(cols,o={})=>({c:cols.split(' '),stars:0,aurora:0,ground:0,sun:.02,sunDir:[.25,.28,1],mote:0,moteC:'#ffffff',...o});
export const LOOKS={
// 1 よあけの まち
night:L('#070d2b #14245a #35568f #cfe0ff #0f1b3a #172a52 #2c437c #38548f #223766 #46639f #ffd27a #5f7fc4 #ffd98a #0a1230',{stars:1,sun:.035,sunDir:[-.35,.55,1],mote:1,moteC:'#9fc2ff'}),
town:L('#0c1546 #2c4196 #8a78c2 #ffe3b0 #153f52 #1f5f63 #f3dfbd #d8644c #3d86ad #e9a545 #ffcf6b #f3dfbd #ffd05e #131c4c',{stars:.8,sun:.035,sunDir:[-.35,.45,1],mote:1,moteC:'#ffe9a8'}),
climb:L('#241d63 #7f4796 #ff9071 #ffd9a0 #2a3f6e #43508a #f5d7b0 #e2584d #5d6cc0 #f2a93f #ffe08a #ffd9b0 #ffe27a #27184f',{stars:.4,sun:.05,sunDir:[.2,.12,1],mote:1,moteC:'#ffd9a0'}),
sky:L('#1668d8 #63c3f4 #fff0c4 #fff6d8 #ffffff #9fd6f5 #ff6656 #ffc933 #1fb5a8 #ffffff #fff3b0 #ffffff #ff7d4d #3a78b8',{ground:2,sun:.05,sunDir:[.3,.4,1],mote:2,moteC:'#ffffff'}),
sea:L('#0a4f86 #2fa9c2 #c8f3df #f4fff0 #0d7f9c #55cfc6 #ff8a73 #ffe0a3 #1a8fa8 #f7fff4 #fff1b8 #e6fff4 #ffb14a #0b4a6b',{ground:1,sun:.06,sunDir:[-.2,.35,1],mote:3,moteC:'#e6fff8'}),
climb2:L('#3b2176 #d0507d #ffb765 #ffe3a0 #6b3a7d #94507f #ffd9a8 #e44d5c #7b55b0 #ffb13d #fff0a0 #ffe3bd #ffe98a #3f1c56',{ground:1,sun:.08,sunDir:[.1,.1,1],mote:1,moteC:'#ffdf9a'}),
dawn:L('#3457d8 #ff8f9f #ffe9a6 #fff7d0 #ffd9d0 #f79fb4 #ff5a5f #ffcf33 #24b5b0 #fffaf0 #fff6c0 #fffaf0 #ff6f61 #8c3f78',{ground:2,sun:.13,sunDir:[0,.17,1],mote:2,moteC:'#fff3c0'}),
gold:L('#0f3fae #2cc0d6 #fff3a6 #ffffff #fff4d6 #8fe3e6 #ff5f6d #ffd22e #7c5cff #ffffff #fff8c8 #ffffff #ff5fa2 #1d5b9c',{rainbow:1,ground:2,aurora:1,sun:.1,sunDir:[-.1,.26,1],mote:2,moteC:'#fff8d0'}),
home:L('#0a1548 #37539a #ffbf95 #fff0cf #1f4f63 #2f7a72 #f6e2c0 #db674f #4590b5 #ecab4b #ffdc84 #f6e2c0 #ffd97a #1a2258',{stars:1,aurora:.6,sun:.05,sunDir:[.15,.14,1],mote:1,moteC:'#ffe9a8'}),
// 2 くじらの うみ
deep:L('#021420 #04384c #0b6f78 #7de8d8 #032a38 #064a55 #0f5a6b #14808a #0b4560 #1d9a98 #8affea #2fa8a8 #7dffe0 #021a28',{sun:.0,sunDir:[.1,.9,.6],mote:3,moteC:'#a8fff0',ground:4}),
reef:L('#033a5c #0a7f9a #58d8c8 #d8fff0 #0a5c70 #15888c #ff6f7d #ffb84d #8a5fd0 #35d6c0 #fff0a8 #8ff0dd #ffdf6b #053552',{sun:.0,sunDir:[.1,.9,.6],mote:3,moteC:'#dcfff6',ground:4}),
rise:L('#0b63a8 #2bb5d6 #c4fbe8 #ffffff #0f84a0 #28b0b0 #ff7f7f #ffc65c #6a7fe0 #a8fff0 #fff6c0 #d8fff4 #ffe56b #084b78',{sun:.0,sunDir:[.05,.9,.6],mote:3,moteC:'#ffffff',ground:4}),
surface:L('#0e55d0 #5cc8ff #fff3cc #fffbe6 #0b6fd0 #35b9ec #ff6a55 #ffd43a #ffffff #14b8b0 #fff6c0 #ffffff #ffd43a #0d4f96',{ground:1,sun:.07,sunDir:[.2,.3,1],mote:2,moteC:'#ffffff'}),
whale:L('#141a5a #7355b8 #ffb09c #ffe9c8 #3a3f92 #9a6fc0 #ff9a8a #ffd9a0 #5f6fd0 #ffe8e0 #ffe9b0 #ffe0d8 #ffd08a #241a58',{ground:3,stars:.6,sun:.12,sunDir:[-.1,.13,1],mote:1,moteC:'#ffe6d0'}),
rise2:L('#0a0830 #471f86 #ee5f95 #ffc0c8 #1c1450 #3b2378 #ff6f91 #ffb35c #6f5fe0 #ffd0e0 #ffe0f0 #ffb0d0 #ffe06b #160a3c',{ground:3,stars:1,sun:.06,sunDir:[.1,.1,1],mote:1,moteC:'#ffc0e0'}),
space:L('#04010f #2c0f63 #ff4a86 #ffe0a0 #0c0528 #3a1470 #ff5a78 #ffc53d #35d6e8 #b48cff #fff3b8 #ff9ad0 #ffe14d #0a0424',{ground:3,stars:1.4,aurora:.6,sun:.1,sunDir:[0,.2,1],mote:2,moteC:'#ffe0ff'}),
galaxy:L('#010a22 #0a4a78 #45f0cc #f0fff0 #041a38 #0d5c78 #35e0b8 #ffd84d #ff6fa8 #7fb0ff #f4ffd0 #a8ffe8 #ff7fb8 #03122c',{rainbow:.8,ground:3,stars:1.4,aurora:1.4,sun:.05,sunDir:[.1,.3,1],mote:2,moteC:'#d8fff0'}),
orbit:L('#02081e #143a78 #8fd0ff #ffffff #06183a #17508a #4f8fd8 #ffd98a #6fd8d0 #d8ecff #fff0b8 #b8e0ff #fff0a0 #04102c',{ground:3,stars:1.4,sun:.2,sunDir:[0,.1,1],mote:1,moteC:'#d8ecff'}),
// 3 ほしまつり
dusk:L('#1b1140 #74305f #ff7d52 #ffd08a #2a1c44 #3d2850 #3a2a48 #51343f #2c2240 #6a4048 #ffb24d #c88a78 #ffb84d #1a0f30',{stars:.5,sun:.1,sunDir:[-.15,.12,1],mote:1,moteC:'#ffcf8a'}),
lantern:L('#0d0a28 #331a52 #b8414c #ffb870 #1f1836 #33243f #4b3040 #6b4038 #33294a #8a5440 #ffa63d #e8b080 #ff6b3d #120a26',{stars:1,sun:.035,sunDir:[.3,.5,1],mote:1,moteC:'#ffb35c'}),
torii:L('#1d0d38 #93264a #ff9a4a #ffe0a0 #38173f #572548 #d8352f #e8553a #7a2a4c #ff8a3d #ffd35c #ffc890 #ffe06b #2a0d30',{stars:.5,sun:.14,sunDir:[0,.13,1],mote:4,moteC:'#ffc2c8'}),
hanabi:L('#040828 #13307c #6a5be0 #ffe6a0 #0b1b4a #17357a #e23b3b #ffbf3d #2f62d8 #f7ecd6 #ffd75c #ffe6b0 #ff5148 #070d34',{ground:1,stars:1,sun:.04,sunDir:[.3,.45,1],mote:2,moteC:'#ffe6a0'}),
street:L('#051b2c #125a70 #ffb45e #ffe6b0 #0f3540 #1b5450 #5a3a34 #a8483a #1f6a70 #d89050 #ffb84a #ffd8a0 #ff7d3d #071f2c',{stars:.8,sun:.035,sunDir:[-.3,.4,1],mote:1,moteC:'#ffd08a'}),
moon:L('#070c2c #223c80 #b8ccff #fffbe8 #16285c #35569c #e8ecff #6f8fd8 #3f5fae #ffd9e4 #ffe9b0 #dfe8ff #ffc0d4 #0a1438',{ground:3,stars:1,sun:.26,sunDir:[0,.3,1],mote:4,moteC:'#ffd3e2'}),
torii2:L('#2a0b4a #c02a56 #ffb04d #fff0b0 #4a1548 #7a2650 #e8332f #ff6a3d #8f2f6a #ffa83d #ffe070 #ffd8a0 #fff07a #360c40',{stars:.3,ground:3,sun:.16,sunDir:[0,.12,1],mote:4,moteC:'#ffd0d4'}),
castle:L('#3f1178 #ff5a80 #ffe39a #fffbe0 #ffc9b0 #f08aa0 #fffaf0 #e8342f #ffc21f #2f6fd0 #fff3a8 #fff0c8 #ff4d4d #7a2468',{ground:2,sun:.17,sunDir:[0,.2,1],mote:4,moteC:'#ffe0e8'}),
finale:L('#071a6a #2f7ff0 #fff0a0 #ffffff #dff0ff #7fb8f5 #ff4747 #ffcc1f #1fc0a8 #ffffff #fff6b8 #ffffff #ff4f7f #153a8c',{rainbow:1,ground:2,aurora:1.2,stars:.6,sun:.08,sunDir:[0,.3,1],mote:4,moteC:'#ffe6ee'}),
calm:L('#060d34 #27468f #ffc6a0 #fff4d8 #122858 #2c5090 #f0dcc8 #d85a4a #4a70c0 #e8b060 #ffd98a #f0dcc8 #ffd08a #0a1440',{ground:3,stars:1.2,sun:.12,sunDir:[0,.22,1],mote:4,moteC:'#ffd6de'}),
};
// 生えるもの: [種類, 何拍ごと, 道からの距離min,max, 大きさmin,max, {オプション}]
// g:地面から高く伸びる f:空中 thr:かがやきがこの値をこえると出る
const flora=[['tree',1,4,15,1.3,2.6,{thr:[.0,.6]}],['flower',.5,2.3,4.5,.7,1.3,{thr:[.35,.9]}]];
const isl=(t,o={})=>['isle',2,6,17,2.4,4.6,{f:[-4,3],top:t,...o}];
export const RECIPES={
night:[['house',2,5,12,2,3,{thr:[0,.1]}],['pine',1,4,16,1.4,3]],
town:[['house',.5,4.4,10,2.2,3.4],['house',1,10,20,2.6,4.2],['tower',2,13,24,2.4,3.6,{h:[7,14]}],...flora,['lamp',2,2.2,2.3,1,1,{both:1}],['lantern',1,4,14,.7,1.3,{f:[4,11],thr:[.45,.95]}],['mill',16,10,12,5,6,{one:1}]],
climb:[['tower',.5,5,12,2,3.4,{g:[-3,5]}],['round',1,6,15,1.8,2.8,{g:[-2,6]}],['tower',1,14,28,3,5,{g:[-6,12]}],['arch',4,0,0,1,1,{road:1}],['lantern',.5,3.5,14,.7,1.5,{f:[1,9],thr:[.35,.95]}],['bird',4,6,11,1,1.4,{f:[3,8],thr:[.3,.8]}]],
sky:[isl('tree'),isl('house',{thr:[.2,.5]}),['round',2,8,18,2.4,3.6,{g:[1,9]}],['tower',2,14,30,3,5,{g:[0,14]}],['cloud',1,6,26,2,5,{f:[-9,-1]}],['cloud',2,20,50,6,12,{f:[-6,14]}],['arch',4,0,0,1,1,{road:1}],['balloon',1,5,22,1.2,2.6,{f:[1,12],thr:[.3,.95]}],['flower',.5,2.5,4,.9,1.6,{f:[-.6,0],thr:[.4,.95]}],['bird',1,6,13,1,1.6,{f:[2,8],thr:[.4,.9]}],['wheel',16,15,17,9,11,{g:[-3,-2],one:1}]],
sea:[['coral',1,4,13,1.2,2.8],['sail',4,9,22,2.4,4],['jelly',1,3.5,14,.7,1.6,{f:[1.5,8],thr:[.25,.9]}],['crystal',2,8,20,1.5,3.5,{thr:[.4,.7]}],['bird',2,6,13,1,1.4,{f:[3,8],thr:[.3,.8]}],['arch',16,0,0,1.2,1.2,{road:1}]],
climb2:[['tower',.5,5,12,2,3.4,{g:[-3,6]}],['round',.5,6,16,2,3.2,{g:[-2,8]}],['arch',2,0,0,1,1,{road:1}],['lantern',.5,3.5,14,.7,1.5,{f:[1,9],thr:[.3,.9]}],['crystal',1,4,12,1,2.4,{g:[-1,3],thr:[.4,.9]}]],
dawn:[isl('round'),isl('tree',{thr:[.15,.4]}),['round',1,7,18,2.4,4,{g:[2,14]}],['tower',1,16,34,3,6,{g:[2,22]}],['cloud',1,6,26,2,5,{f:[-9,-1]}],['cloud',2,20,50,6,12,{f:[-6,14]}],['arch',2,0,0,1.05,1.05,{road:1}],['balloon',.5,5,24,1.2,2.8,{f:[1,14],thr:[.3,.95]}],['flower',.5,2.5,4,.9,1.8,{f:[-.6,0],thr:[.3,.9]}],['bird',.5,6,12,1,1.6,{f:[2,9],thr:[.4,.95]}],['wheel',16,15,18,10,13,{g:[-2,0],one:1}]],
gold:[isl('round'),isl('house'),['crystal',1,5,16,2,4.5,{g:[1,8]}],['round',1,9,22,2.6,4.4,{g:[4,18]}],['tower',1,18,36,3,6,{g:[4,26]}],['cloud',1,6,26,2,5,{f:[-9,-1]}],['arch',2,0,0,1.05,1.05,{road:1}],['balloon',.5,4,24,1.2,3,{f:[1,14],thr:[.3,.95]}],['flower',.25,2.4,4.4,.9,1.8,{f:[-.6,0],thr:[.2,.95]}],['bird',.5,6,12,1,1.6,{f:[2,9],thr:[.4,.95]}],['wheel',8,16,22,10,14,{g:[-2,2],one:1}]],
home:[['house',.5,4.4,12,2.4,3.6],['tower',1,14,24,2.4,3.6,{h:[8,18]}],...flora,['lantern',.5,3,16,.8,1.6,{f:[2,14]}],['lamp',2,2.2,2.3,1,1,{both:1}]],
deep:[['coral',1,4,14,1.4,3],['rock',2,7,20,2,5],['jelly',2,4,12,.7,1.5,{f:[2,8]}]],
reef:[['coral',.5,3.6,10,1.4,3.2],['rock',1,9,22,3,7],['weed',.5,3,12,1.5,3.5],['jelly',1,3.5,14,.8,1.8,{f:[1.5,9],thr:[.2,.8]}],['fish',.5,2.6,9,.8,1.5,{f:[1,6],thr:[.2,.95]}],['arch',8,0,0,1.1,1.1,{road:1}]],
rise:[['rock',1,6,16,2.4,4,{g:[-3,6]}],['coral',1,4,10,1.4,3,{g:[-2,1]}],['jelly',.5,3.5,14,.8,1.9,{f:[1,10]}],['fish',.25,2.4,10,.8,1.6,{f:[0,8],thr:[.2,.95]}],['arch',4,0,0,1.1,1.1,{road:1}]],
surface:[['sail',1,6,24,2.6,5,{sea:1}],['crystal',2,8,20,2,4,{g:[0,6]}],isl('tree'),['round',2,12,26,2.4,4,{g:[1,10]}],['cloud',2,20,50,6,12,{f:[4,20]}],['balloon',1,5,22,1.2,2.6,{f:[1,12],thr:[.3,.95]}],['bird',.5,6,12,1,1.6,{f:[2,8],thr:[.25,.9]}],['flower',.5,2.5,4,.9,1.6,{f:[-.6,0],thr:[.4,.95]}],['arch',4,0,0,1.1,1.1,{road:1}]],
whale:[['sail',4,10,26,3,5],['jelly',1,4,16,.8,2,{f:[1,10],thr:[.2,.8]}],['lantern',1,4,18,.8,1.4,{f:[1,10],thr:[.4,.9]}],['crystal',4,9,20,2,4,{thr:[.3,.6]}]],
rise2:[['crystal',.5,4.5,14,1.6,3.6,{g:[-2,8]}],['round',1,8,18,2,3.4,{g:[0,10]}],['arch',2,0,0,1,1,{road:1}],['jelly',.5,3.5,14,.8,1.8,{f:[1,10],thr:[.3,.9]}]],
space:[['planet',2,9,30,1.6,5,{f:[-6,12]}],['crystal',.5,4.5,14,1.4,3.6,{f:[-5,2]}],isl('crystal'),['tower',1,16,34,3,6,{g:[0,20]}],['arch',2,0,0,1.1,1.1,{road:1}],['fish',.5,3,12,1,2,{f:[1,8],thr:[.3,.95]}],['jelly',1,4,18,1,2.4,{f:[2,12],thr:[.4,.9]}],['flower',.5,2.5,4,.9,1.7,{f:[-.6,0],thr:[.4,.95]}]],
galaxy:[['planet',1,9,34,1.8,6,{f:[-8,14]}],['crystal',.5,4.2,14,1.6,4,{f:[-5,3]}],isl('crystal'),isl('round'),['wheel',8,18,24,11,15,{f:[-6,0],one:1}],['arch',2,0,0,1.1,1.1,{road:1}],['fish',.25,3,14,1,2,{f:[1,9],thr:[.25,.95]}],['jelly',1,4,18,1,2.4,{f:[2,12],thr:[.3,.9]}],['flower',.25,2.4,4.4,.9,1.8,{f:[-.6,0],thr:[.2,.95]}]],
orbit:[['planet',2,10,34,2,6,{f:[-4,16]}],['crystal',1,4.5,14,1.4,3,{f:[-3,2]}],['lantern',1,4,16,.8,1.5,{f:[1,10]}]],
dusk:[['minka',2,5,12,2.4,3.4,{thr:[0,.1]}],['pine',1,4,16,1.4,3]],
lantern:[['minka',.5,4.6,9,2.4,3.6],['minka',1,10,20,3,4.4],['chochin',.5,2.5,2.9,.55,.7,{f:[2.6,3.4],thr:[0,.3]}],['pagoda',8,14,18,4,5.5,{h:[12,16]}],['pine',1,5,16,1.6,3],['chochin',.5,4,14,.7,1.3,{f:[4,12],thr:[.4,.95]}]],
torii:[['torii',2,0,0,1,1,{road:1}],['pagoda',2,8,18,2.6,4,{g:[0,7]}],['pine',.5,5,16,2,3.6,{g:[-3,3]}],['chochin',.5,3,12,.7,1.3,{f:[1,9],thr:[.3,.9]}],['bird',4,6,11,1,1.4,{f:[3,8],thr:[.3,.8]}]],
hanabi:[['pagoda',2,8,22,3,5,{g:[1,10]}],['minka',1,6,14,2.4,3.6,{f:[-2,1],on:'isle'}],['fan',2,5,14,1.6,3,{f:[0,6],thr:[.2,.8]}],['chochin',.5,2.8,14,.8,1.6,{f:[1.5,11],thr:[.1,.9]}],['torii',8,0,0,1.1,1.1,{road:1}],['sail',2,10,26,3,5,{sea:1}],['sakura',2,6,14,2.4,3.6,{f:[-2,0],on:'isle',thr:[.3,.8]}]],
street:[['minka',.5,4.6,9,2.6,3.8],['minka',.5,10,22,3,5],['pagoda',4,13,20,3.4,5,{h:[10,18]}],['chochin',.5,2.5,2.9,.55,.7,{f:[2.6,3.4],thr:[0,.3]}],['fan',2,5,12,1.4,2.6,{f:[3,8],thr:[.3,.9]}],['sakura',1,4.5,14,1.8,3,{thr:[.2,.7]}],['chochin',.5,4,14,.7,1.3,{f:[4,12],thr:[.35,.95]}],['torii',16,0,0,1.1,1.1,{road:1}]],
moon:[['sakura',1,4.5,15,2.2,4],['pagoda',8,14,20,4,6,{h:[12,20]}],['chochin',1,3.5,16,.7,1.3,{f:[1,10],thr:[.3,.9]}],['crystal',4,8,18,1.5,3,{thr:[.5,.7]}],['bird',2,6,13,1,1.4,{f:[3,8],thr:[.3,.8]}]],
torii2:[['torii',1,0,0,1,1,{road:1}],['pagoda',1,8,20,2.6,4.4,{g:[0,10]}],['sakura',.5,5,14,2,3.4,{g:[-3,2]}],['chochin',.5,3,12,.7,1.3,{f:[1,9],thr:[.2,.9]}]],
castle:[['pagoda',1,8,24,3.4,6,{g:[3,16]}],['sakura',1,5,14,2.6,4.2,{f:[-2,1],on:'isle'}],['torii',4,0,0,1.1,1.1,{road:1}],['cloud',1,6,26,2,5,{f:[-9,-1]}],['fan',1,4.5,16,1.6,3.4,{f:[0,9],thr:[.2,.85]}],['chochin',.5,2.8,16,.8,1.7,{f:[1.5,13],thr:[.2,.95]}],['bird',1,6,12,1,1.6,{f:[2,9],thr:[.4,.95]}],['flower',.5,2.5,4,.9,1.6,{f:[-.6,0],thr:[.4,.95]}]],
finale:[['pagoda',1,8,26,3.4,6.4,{g:[4,22]}],['minka',1,6,12,2.6,3.6,{f:[-2,1],on:'isle'}],['sakura',1,5,14,2.6,4.4,{f:[-2,1],on:'isle'}],['torii',2,0,0,1.1,1.1,{road:1}],['cloud',1,6,26,2,5,{f:[-9,-1]}],['fan',.5,4.5,18,1.6,3.6,{f:[0,10],thr:[.2,.9]}],['chochin',.25,2.8,18,.8,1.8,{f:[1.5,14],thr:[.2,.95]}],['bird',.5,6,12,1,1.6,{f:[2,9],thr:[.4,.95]}],['flower',.25,2.4,4.4,.9,1.8,{f:[-.6,0],thr:[.2,.95]}],['wheel',16,16,18,10,13,{g:[-2,2],one:1}]],
calm:[['minka',1,4.6,12,2.6,3.8],['sakura',.5,4.5,16,2.2,4],['chochin',.5,3,16,.8,1.5,{f:[1.5,14]}],['pagoda',4,14,20,4,6,{h:[12,20]}]],
};
// 道の高さ [始まり,終わり]  cam: [うしろ,高さ,横,画角の足し, 先を見る拍]
const S=(h0,h1,cam,o={})=>({h0,h1,cam,...o});
export const STAGE={
night:S(0,0,[8,4.4,0,0,3]),town:S(0,1,[8.4,4.6,1.2,0,3]),climb:S(1,24,[8.4,4.2,-1.5,2,3]),sky:S(24,20,[9.5,5.2,0,8,3.4],{big:1}),sea:S(20,1.5,[9,4.2,2.6,2,3.2],{dive:1,whale:1}),climb2:S(1.5,30,[8.4,4,-1.6,2,3]),dawn:S(30,27,[9.8,5.4,0,9,3.4],{big:1.3}),gold:S(27,24,[10,5.8,1,10,3.4],{big:1,whale:2}),home:S(24,1.5,[9,5,1.5,2,3],{dive:1}),
deep:S(0,0,[8,4.2,0,0,3]),reef:S(0,2,[8.4,4.5,-1.4,0,3]),rise:S(2,22,[8.4,3.8,1.4,2,3]),surface:S(26,16,[9.6,5.2,0,8,3.4],{big:1}),whale:S(16,2.5,[9.6,4.4,-2.6,4,3.2],{dive:1,whale:3}),rise2:S(2.5,30,[8.4,4,1.6,2,3]),space:S(30,28,[9.8,5.4,0,9,3.4],{big:1.3}),galaxy:S(28,24,[10,5.8,-1,10,3.4],{big:1,whale:4}),orbit:S(24,6,[9,5,-1.5,2,3],{dive:1,whale:1}),
dusk:S(0,0,[8,4.4,0,0,3]),lantern:S(0,1,[8.4,4.6,-1.2,0,3]),torii:S(1,22,[8.6,3.9,0,2,3]),hanabi:S(22,20,[9.6,5.2,0,8,3.4],{big:1}),street:S(20,1,[8.4,4.8,1.4,1,3],{dive:1}),moon:S(1,3,[9.4,4.2,2.4,3,3.2],{dragon:1}),torii2:S(3,30,[8.6,3.9,0,2,3]),castle:S(30,27,[9.8,5.4,0,9,3.4],{big:1.3}),finale:S(27,24,[10,5.8,1,10,3.4],{big:1,dragon:2}),calm:S(24,1.5,[9,5,1.5,2,3],{dive:1}),
};
export const SONGS=[
{id:1,name:'よあけの まち',sub:'ゆったり',c:'#ff7d5a',c2:'#ffd05e',show:'dawn'},
{id:2,name:'くじらの うみ',sub:'ひろびろ',c:'#12a3b8',c2:'#8ff0dd',show:'whale'},
{id:3,name:'ほしまつり',sub:'はやい',c:'#d8352f',c2:'#ffbf3d',show:'castle'},
];
