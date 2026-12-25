const {createCanvas}=require('@napi-rs/canvas');const fs=require('fs');const S=createCanvas(32,32),g=S.getContext('2d');const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const sky=['#141a3a','#1c2450','#2a3266','#43407c','#6a4a86','#a85a7a','#e07a5a','#f8a858'];sky.forEach((c,i)=>R(c,0,i*3,32,3));R('#f8a858',0,24,32,8);
R('#ffe08a',21,9,6,6);R('#fff4c8',22,10,4,4);
const b=(x,y,w,c,l)=>{R(c,x,y,w,32-y);for(let j=y+2;j<26;j+=3)for(let i=x+1;i<x+w-1;i+=2)R((i*7+j*3+x)%4?'#0e1228':l,i,j,1,1)};
b(0,10,6,'#2a3058','#00e5ff');b(7,14,5,'#343a68','#ffd84a');b(20,16,5,'#343a68','#00e5ff');b(26,11,6,'#2a3058','#ffd84a');R('#43407c',2,8,1,2);R('#ec2a2a',2,7,1,1);R('#1c2450',26,11,2,2);R('#1c2450',30,11,2,3);
R('#3a4462',0,28,32,4);R('#55628a',0,28,32,1);R('#6fd08a',3,27,2,1);R('#6fd08a',25,27,3,1);
// ロボの 顔
const k='#140c18';R(k,8,9,16,15);R(k,7,13,18,7);R('#9aa8c4',9,10,14,13);R('#c8d4e8',9,10,14,3);R('#6a7898',9,20,14,3);R('#6a7898',8,14,1,5);R('#6a7898',23,14,1,5);
R(k,10,13,12,6);R('#00e5ff',12,14,2,4);R('#00e5ff',18,14,2,4);R('#d8fbff',12,14,1,2);R('#d8fbff',18,14,1,2);R(k,12,20,8,2);for(let i=0;i<4;i++)R('#ffd84a',12+i*2,20,1,2);
R(k,15,5,2,4);R(k,14,3,4,4);R('#ec2a2a',15,4,2,2);R('#ff8a7a',15,4,1,1);R(k,11,24,10,4);R('#ff9a3a',12,24,8,3);R('#ffd84a',15,25,2,1);
for(const n of [180,192,512]){const c=createCanvas(n,n),q=c.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(S,0,0,n,n);fs.writeFileSync('/home/user/fudebako/mura2/icon-'+n+'.png',c.toBuffer('image/png'))}
