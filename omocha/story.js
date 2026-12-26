// お話。[話す人（おもちゃ）, せりふ]
'use strict';
const STORY={
 open:[['tsumiki','しーっ。ひなたが やっと ねむったよ。'],['ahiru','おもちゃ隊、集合！ …あれ、おしいれの すきまから 何か 出てくるぞ。'],['tsumiki','あくむだ！ ベッドまで 行かせたら、ひなたが こわい ゆめを 見ちゃう。'],['ahiru','朝が 来るまで、ぼくらで ひなたの ねむりを 守るんだ！']],
 w0e:[['tsumiki','やった！ 大きいのを おいはらったぞ！'],['ahiru','でも おかしいな。あの あくむ、帰りぎわに ちょっと さびしそうだった。'],['tsumiki','…つくえの 上が ざわざわ してる。行ってみよう！']],
 w1e:[['ahiru','カチカチの 大しょうも たおしたぞ！'],['tsumiki','あの かぶと、むかし ひなたが 作った つみきの おしろに にてたな…。'],['ahiru','なぞは ふかまるばかりだ。つぎの 夜も 見はりを 続けよう！']]
};
const talk=(L,done)=>{let i=0;const d=el(`<div class="dim" style="background:rgba(14,12,40,.45)"><div class="talk" style="bottom:150px"></div></div>`);const show=()=>{const[k,t]=L[i];d.firstElementChild.innerHTML=`<img src="${icons[k]}" alt=""><b>${TOY[k].n}</b>${t}<span class="n">タップ</span>`;SE.tap()};d.onpointerdown=e=>{e.stopPropagation();au.init();if(++i>=L.length){d.remove();done&&done()}else show()};$('#ui').append(d);show();return d};
