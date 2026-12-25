const {start}=require('./lib');const fs=require('fs');const S0=require('./shim');(async()=>{const T=await start(),{E}=T;const only=(process.argv[2]||'').split(',').filter(Boolean),st=process.argv[3]||'これからも 町づくり';
const{mid}=require('./mid');await mid(T,st,{junk:5});await T.g.step(5);E('render=globalThis.__r');
for(const m of only.length?only:['machi','shelter','ie','dump','metro','dome','minato','reitou','odori','tower']){E(`goMap('${m}',null,1)||0`);await T.g.step(3);
 E(`{BW=MW*TS;BH=MH*TS;buf.width=BW;buf.height=BH;T+=.4;S.time=${process.argv[4]||720};initMobs();const D=MAPS[CUR];const R=reachStarts(CUR)[0];P.x=(R[0]+.5)*TS;P.y=(R[1]+.8)*TS;render()}`);
 fs.writeFileSync('/tmp/m_'+m+(process.argv[5]||'')+'.png',S0.real(E('buf')).toBuffer('image/png'))}
console.log(T.g.errs.slice(0,8));process.exit()})().catch(e=>{console.log(e);process.exit(1)})
