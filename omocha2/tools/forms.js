// メインの すがたを ならべて 見る：node tools/forms.js [なかま,…]
const H=require('./h.js');(async()=>{const h=await H({h:760});await h.ready();const ks=(process.argv[2]||'tsumiki,ahiru,taiko,orugoru,kaiju,hajime').split(',');
 const u=await h.ev(`(()=>{const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1200,300*${ks.length});R.toneMapping=THREE.NoToneMapping;const s=new THREE.Scene();s.background=new THREE.Color('#8fb8c8');s.add(new THREE.HemisphereLight('#fff','#a98',2.2));const d=new THREE.DirectionalLight('#fff',2.4);d.position.set(3,6,5);s.add(d);const ks=${JSON.stringify(ks)};
  ks.forEach((k,j)=>{for(let r=1;r<=4;r++){if(r>maxRk(k))continue;const g=toyRoot(k,null,r);g.position.set((r-2.5)*2.1,-(j-(ks.length-1)/2)*2.1-.65,0);g.rotation.y=.35;g.sc=1;V.toyAnim(g,k,{a:9,sa:0},.6,0);s.add(g)}});
  const c=new THREE.OrthographicCamera(-4.2,4.2,1.05*ks.length,-1.05*ks.length,.1,50);c.position.set(0,3,12);c.lookAt(0,0,0);R.render(s,c);return R.domElement.toDataURL('image/png')})()`);
 require('fs').writeFileSync('/tmp/s/forms.png',Buffer.from(u.split(',')[1],'base64'));await h.end()})().catch(e=>{console.log(e);process.exit(1)});
