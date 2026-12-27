// でたらめに、早く 続けて さわる：エラー、二重の 箱、二重の ごほうび、マイナスの 数、読みなおしの ちがいを 見る。node tools/fuzz.js たね 秒
const H = require('./h.js');
(async () => {
  const h = await H({ h: 812 }); const { ev, p } = h, s = +process.argv[2] || 1, sec = +process.argv[3] || 30;
  const one = async (q, fresh) => {
    await h.ready(); await ev('window.__stop=1;window.__nogl=1;window.__quiet=1;1');
    return ev(`(async()=>{const st=window.setTimeout.bind(window);window.setTimeout=(f,t)=>st(f,(t||0)/50);const R=mkRng(${q});for(let i=0;i<9;i++)R();const T0=performance.now(),bad={},modes={},res={};const ng=t=>{bad[t]=(bad[t]||0)+1};
 const perf0=performance.now.bind(performance);let fk=0;performance.now=()=>perf0()+fk;
 let rw=0,bt=0;{const f=eco.reward;eco.reward=(...a)=>{rw++;return f(...a)}}{const f=newSim;}
 if(${fresh ? 0 : 1}){S.flag.open=1;eco.join(S,'rappa');eco.join(S,'mahou');for(const t of TOYS)if((t.wl||0)<=${q % 4}&&R()<.7&&!S.toys[t.k])S.toys[t.k]=eco.mkToy(t.k);for(let i=0;i<${(q % 4) * 5};i++)S.st[i]=1+(R()*3|0);S.coin=9000;S.neji=90000;S.kake=200;S.nb=5;S.pulls=100;S.sel=100;eco.fix(S);V.icons();save();go('home')}
 const fire=(t,x,y,id)=>{const e=document.elementFromPoint(x,y)||document.body;e.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:id||1,pointerType:'touch'}));return e};
 const press=(X,Y)=>{const e=fire('pointerdown',X,Y);fire('pointerup',X,Y);const b=e.closest&&e.closest('button');if(b)b.click();return b};
 let n=0,S0=null,wins=0;while(perf0()-T0<${sec * 1000}){n++;fk+=300;const bs=[...document.querySelectorAll('#ui button')].filter(b=>{const r=b.getBoundingClientRect();return r.width&&b.offsetParent});let X=R()*innerWidth,Y=R()*innerHeight;if(R()<.75&&bs.length){const b=bs[R()*bs.length|0].getBoundingClientRect();X=b.x+b.width/2;Y=b.y+b.height/2}
  const rep=R()<.25?3:1;for(let i=0;i<rep;i++)press(X,Y);if(R()<.08){fire('pointerdown',100,300,1);fire('pointerdown',300,500,2);for(let k=0;k<4;k++){fire('pointermove',100-k*20,300-k*30,1);fire('pointermove',300+k*10,500+k*30,2)}fire('pointerup',50,200,1);if(R()<.8)fire('pointerup',330,600,2);else fire('pointercancel',330,600,2)}
  if(R()<.03){V.size&&V.size();window.dispatchEvent(new Event('resize'))}if(R()<.03)document.dispatchEvent(new Event('visibilitychange'));
  const k=R()<.25?200:8;for(let i=0;i<k;i++){if(Gx.on)Gx.update(1/20,1);else tick_(1/20)}
  if(mode==='battle'&&sim&&!sim.over&&R()<.02){sim.over=R()<.5?'win':'lose';sim.stars=2}
  if(sim&&sim!==S0){S0=sim;bt++}modes[mode]=(modes[mode]||0)+1;if(sim&&sim.over&&!sim.cc){sim.cc=1;res[sim.over]=(res[sim.over]||0)+1}
  if(rw>bt)ng('ごほうびが 二重 '+rw+'/'+bt);for(const k of['coin','neji','kake','lv'])if(!(S[k]>=0))ng(k+' '+S[k]);const D=$$('.dim:not(.out)').length;if(D>1)ng('箱が '+D+' '+mode+' '+$$('.dim h2').map(e=>e.textContent.slice(0,8)).join('/'));if($$('nav').length>1)ng('帯が 2つ '+mode);if(mode==='battle'&&!sim.over&&$('.btg')&&$('nav'))ng('戦いに 帯');if(!document.querySelector('#ui button')&&!sim.over&&!Gx.on&&mode!=='title'&&mode!=='room')ng('ボタンが ない '+mode);
  if(/undefined|NaN|null/.test(ui().textContent))ng('文字 '+mode+' '+ui().textContent.match(/.{0,14}(undefined|NaN|null).{0,8}/)[0]);
  if(eco.used(S)>eco.fcap(S))ng('くみ数');if(S.lead.length>2)ng('隊長');for(const t in S.load)for(const k2 of S.load[t])if(k2&&!S.toys[k2])ng('もって いない '+k2);
  if(n%6===0)await new Promise(r=>st(r,0))}
 for(let i=0;i<600&&mode==='battle'&&!sim.over;i++)tick_(1/20);save();window.setTimeout=st;performance.now=perf0;return JSON.stringify([n,modes,res,'戦い'+bt+' ごほうび'+rw,bad,S.lv,Object.keys(S.toys).length])})()`);
  };
  for (let i = 0; i < 3; i++) {
    console.log(s + i, await one(s + i, s % 5 === 0));
    const g = 'JSON.stringify([S.lv,S.form,S.row,S.lead,S.load,S.fav,S.toys,S.st,S.coin,S.neji,S.kake])', k = await ev(g); await p.reload(); await h.ready(); if (k !== await ev(g)) console.log('だめ 読みなおし');
  }
  await h.end();
})().catch(e => { console.log(e); process.exit(1); });
