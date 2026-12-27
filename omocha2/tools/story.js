// お話の けんさ：話す人・顔・長さ・出入り。node tools/story.js
const S=require('../story.js');const{CH}=require('../chara.js');require('../eco.js');const H=['hinata','sora','mama','papa','mamako'];let n=0,ch=0;const bad=[];
const ok=k=>k===''||TOY[k]||H.includes(k)||k.slice(0,2)==='f_'&&FOES[k.slice(2)];
const chk=(id,L,mem)=>{let on=new Set();for(const l of L){if(l[0]==='@'){on.clear();if(!/^(bed|past|asa|w[0-8]|yume|soto|umi)$/.test(l[1]))bad.push(id+' 場所 '+l[1]);continue}if(l[0]==='+'){l.slice(1).forEach(k=>{if(!ok(k))bad.push(id+' だれ '+k);on.add(k)});if(on.size>4)bad.push(id+' 5人いる '+[...on]);continue}if(l[0]==='-'){l.slice(1).forEach(k=>{if(!on.delete(k))bad.push(id+' いない '+k)});continue}if(l[0]==='!'){if(!/^(shake|flash|dark)$/.test(l[1]))bad.push(id+' '+l[1]);continue}
  n++;ch+=l[1].length;if(!ok(l[0]))bad.push(id+' だれ '+l[0]);if(l[2]&&!'hsaokt'.includes(l[2]))bad.push(id+' 顔 '+l[2]);if(l[1].length>56)bad.push(id+' 長い'+l[1].length+' '+l[1])}};
chk('OPEN',S.OPEN);for(const t of['P','E'])for(const i in S[t])chk(t+STAGES[i].id,S[t][i]);let m=0;for(const k in CH)CH[k].mem.forEach((L,i)=>chk('mem '+k+i,L,1));
console.log('せりふ',n,'文字',ch,'ない:',STAGES.filter(s=>!S.P[s.i]&&!S.E[s.i]).map(s=>s.id).join(' '));console.log(bad.join('\n')||'ok');
