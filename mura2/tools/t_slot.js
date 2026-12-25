// タイトルで きろくを えらんだ あとに アプリを うらに しても、ほかの きろくを 上書きしない
const {start}=require('./lib');(async()=>{const T=await start({file:process.argv[2]}),{E,assert,rest}=T;
 E("setSlot(1);startGame(true)");await T.g.step(5);E("AUTO=null;S.day=77;save();toTitle()");E("localStorage.setItem(KEY0+'-s2',JSON.stringify(Object.assign({},S,{day:5})));");E("$('slots').querySelector('[data-s=\"2\"]').click()");
 T.w.Object.defineProperty(T.d,'hidden',{value:true,configurable:true});T.d.dispatchEvent(new T.w.Event('visibilitychange'));
 assert(E("JSON.parse(localStorage.getItem(KEY0+'-s2')).day")===5,'きろく2は そのまま：'+E("JSON.parse(localStorage.getItem(KEY0+'-s2')).day")+'日め');T.done()})()
