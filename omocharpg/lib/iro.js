// 兵隊の ぼうしの 色（lib/data.js から 使う 所だけ）
'use strict';
const TOY={tate:{c:"#2f7fe8",r:0},ken:{c:"#e8382f",r:0},yumi:{c:"#22a552",r:0},mahou:{c:"#7a5af0",r:0},kishi:{c:"#d8433a",r:0},yuusha:{c:"#2f6fe8",r:0},oodate:{c:"#2563d8",r:0},toride:{c:"#4a7a9c",r:0},ninja:{c:"#3a3f5c",r:0},teppo:{c:"#17a08a",r:0},taiho:{c:"#ff8a1f",r:0},rappa:{c:"#ff6fae",r:0},kiba:{c:"#8a4fe0",r:0},dora:{c:"#ffc21f",r:0},tenshi:{c:"#fff0a8",r:0},daimahou:{c:"#4a35c8",r:0},yuki:{c:"#35c4e8",r:0},buriki:{c:"#93a4b8",r:0},kaizoku:{c:"#1f8fb8",r:0},awahei:{c:"#6fd8ff",r:0},nabe:{c:"#e0762a",r:0},shiki:{c:"#2b2f4a",r:0},uchu:{c:"#5f7bff",r:0},roke:{c:"#ff3f7f",r:0},kuru:{c:"#ffd23a",r:0}};
const CMAX0=[0,6,5,4],CTEC=[0,2,1,1];
const mkRng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
