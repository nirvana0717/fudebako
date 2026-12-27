# WebKit（iPhoneの Safariと 同じ 系統の エンジン）で 画面を ひととおり 開いて 絵に する。Xvfb と webkit2gtk-driver が いる。
# python3 tools/webkit.py → /tmp/s/wk_*.png と、はみ出し・重なりの しらべ
import base64,http.server,json,os,subprocess,threading,time,urllib.request,functools
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
class Q(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path!='/w':return super().do_GET()
        self.send_response(200);self.send_header('content-type','text/html');self.end_headers();self.wfile.write(b'<body style="margin:0;background:#000"><iframe src="/index.html" style="border:0;display:block;width:402px;height:874px"></iframe>')
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=D));threading.Thread(target=sv.serve_forever,daemon=True).start()
U=f'http://127.0.0.1:{sv.server_address[1]}/w'
env=dict(os.environ,DISPLAY=':77',LIBGL_ALWAYS_SOFTWARE='1',WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS='1',NO_PROXY='*',no_proxy='*',http_proxy='',https_proxy='',HTTP_PROXY='',HTTPS_PROXY='')
xv=subprocess.Popen(['Xvfb',':77','-screen','0','900x1100x24','+extension','GLX'],stderr=subprocess.DEVNULL);time.sleep(1.5)
dv=subprocess.Popen(['WebKitWebDriver','--port=4477'],env=env,stderr=subprocess.DEVNULL);time.sleep(1.5)
op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
def rq(m,p,b=None,t=60):
    r=urllib.request.Request('http://127.0.0.1:4477'+p,method=m,data=json.dumps(b).encode() if b is not None else None,headers={'content-type':'application/json'})
    try:return json.loads(op.open(r,timeout=t).read())['value']
    except urllib.error.HTTPError as e:return {'err':json.loads(e.read())['value'].get('message','')[:300]}
try:
    s=rq('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':'/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser','args':['--automation']}}}});print(json.dumps(s)[:200]);S='/session/'+s['sessionId']
    ev=lambda j,t=60:rq('POST',S+'/execute/sync',{'script':'return (function(){const r=eval('+json.dumps(j)+');return r===undefined||(typeof r==="object"&&r&&!Array.isArray(r))?null:r})()','args':[]},t)
    rq('POST',S+'/window/rect',{'width':450,'height':920});rq('POST',S+'/url',{'url':U});time.sleep(5);rq('POST',S+'/frame',{'id':0})
    w=ev('[innerWidth,innerHeight]');print('窓',w)
    print('mode',ev('mode'),'WebGL',ev('!!V.R'),ev('navigator.userAgent'))
    def shot(n):
        time.sleep(.9);r=rq('GET',S+'/screenshot')
        if isinstance(r,str):open(f'/tmp/s/wk_{n}.png','wb').write(base64.b64decode(r))
        else:print(n,r)
        o=ev("(()=>{const o=[],R=e=>e.getBoundingClientRect(),dm=[...document.querySelectorAll('#ui>.dim')].pop(),root=dm||document.querySelector('#ui');root.querySelectorAll('*').forEach(e=>{if(e.closest('svg')||e.tagName==='IMG'||e.closest('.cut,.ban,.toast,.nodes'))return;const r=R(e),c=getComputedStyle(e);if(!r.width||!r.height)return;if(r.left<-1||r.right>V.W+1||r.top<-1||r.bottom>V.H+1)o.push('外 '+(e.className||e.tagName)+' '+e.textContent.slice(0,14));else if(c.display!=='inline'&&e.clientWidth&&e.scrollWidth>e.clientWidth+2&&!e.querySelector('img')&&c.overflow!=='visible')o.push('切れ '+(e.className||e.tagName)+' '+e.textContent.slice(0,14))});root.querySelectorAll('button').forEach(b=>{const r=R(b);if(!r.width)return;const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(e&&!b.contains(e))o.push('おせない '+b.textContent.slice(0,8)+' ← '+(e.className||e.tagName))});return o.slice(0,6)})()")
        print(n,'ok' if o==[] else o)
    ev("(()=>{window.__e=[];window.onerror=m=>__e.push(m);S.flag={open:1,tut:1,mv:1,pl:1,v11:1};S.read.open=1;for(let i=0;i<14;i++){S.st[i]=1+i%3;S.read['p'+i]=S.read['e'+i]=1;if(JOINS[i])eco.join(S,JOINS[i])}S.read.p14=1;eco.setRand(mkRng(5));for(const t of TOYS)if(!S.toys[t.k])S.toys[t.k]=eco.mkToy(t.k,t.r);for(const k in S.toys)S.toys[k].lv=TOY[k].main?9:1+TOY[k].i%8;S.coin=3000;S.neji=1400;S.kake=70;S.fav='tsumiki';eco.fix(S);V.icons();cur=14;save();go('home')})()")
    for n,j in[('home',''),('prep',"$('#go').click()"),('reco',"setTimeout(()=>$('#rc').click(),0)"),('swap',"UI2.pq=$$('.psb [data-k]').map(e=>e.dataset.k).find(k=>!S.party.includes(k));UI2.prepUI();wire()"),('grow',"growBox(()=>go('prep'))"),('did',"$('#wg').click()"),('toys',"go('toys')"),('box',"growBox(()=>0)"),('room',"UI2.rmk='robo';go('room')"),('items',"go('items')"),('gacha',"go('gacha')"),('gbook',"go('gbook')"),('book',"go('book')"),
      ('battle',"start(14);sim.bat=900;for(let k=0;k<4;k++)sim.place(k,bestPad(k));sim.callWave();0"),('lose',"sim.over='lose';0"),('lose2',"0"),('win',"start(13);sim.over='win';0"),('win2',"0")]:
        r=ev(j) if j else None
        if isinstance(r,dict):print(n,r)
        shot(n)
    print('エラー',ev('__e'))
    rq('DELETE',S)
finally:
    dv.terminate();xv.terminate()
