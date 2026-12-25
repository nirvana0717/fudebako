// 曲を 計算で WAVに して 数字で たしかめる（コードの 音との 合い・音の 高さ・とび）
const fs=require('fs');const s=fs.readFileSync('/home/user/fudebako/mura2/src/p_synth.js','utf8');const a=s.indexOf('const NN='),b=s.indexOf('\n];',a)+3;
const T=new Function(s.slice(a,b)+';return{TUNES,midi,chordTones}')();
for(const t of T.TUNES){const ch=t.ch.split(' ');let on=0,ok=0,min=99,max=0,leap=0,p=null,err='';if(t.bass.split(' ').length!==8||![8,16].includes(t.dr.split(' ').length)||t.dr2&&![8,16].includes(t.dr2.split(' ').length))err+='拍の 数 ';if(t.mel.length%ch.length)err+='小節 ';
 t.mel.forEach((m,i)=>{const C=T.chordTones(ch[i%ch.length]).t.map(x=>x%12);const k=m.split(' ');if(k.length!==8)err+='8 ';k.forEach((x,j)=>{if(x==='-'||x==='.')return;for(const n of x.split('/')){const v=T.midi(n);min=Math.min(min,v);max=Math.max(max,v);if(p!==null)leap=Math.max(leap,Math.abs(v-p));p=v}if(j%4===0){on++;if(C.includes(T.midi(x.split('/')[0])%12))ok++}})});
 console.log(t.n,'強拍の コードの 音',ok+'/'+on,'高さ',min,max,'とび',leap,err)}
