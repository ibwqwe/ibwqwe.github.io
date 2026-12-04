// Окно просмотра по клику на картинку; листает список, из которого открыта работа
import {$} from './dom.js';
import {all} from './storage.js';
import {viewer} from './viewer.js';
let list=[],idx=0,box;
function build(){
  if(box)return;
  document.body.insertAdjacentHTML('beforeend','<dialog class="c-lightbox" id="lb"><button class="c-lightbox__close" id="lbx">✕</button><div id="lbv"></div><p id="lbi"></p><div id="lbs"></div><div class="c-lightbox__nav"><button id="lbp">‹</button><a class="c-btn c-btn--primary" id="lbm">Подробнее</a><button id="lbn">›</button></div></dialog>');
  box=$('#lb');
  $('#lbx').onclick=()=>box.close();
  $('#lbp').onclick=()=>show(idx-1);
  $('#lbn').onclick=()=>show(idx+1);
  box.onclick=e=>{if(e.target==box)box.close()};  // клик по фону закрывает окно
  $('#lbs').onclick=e=>{                          // переход к похожей работе
    const id=e.target.dataset.id;if(!id)return;
    let j=list.findIndex(x=>x.id==id);
    if(j<0){list=all();j=list.findIndex(x=>x.id==id)}
    show(j);
  };
  addEventListener('keydown',e=>{
    if(!box.open)return;
    if(e.key=='ArrowRight')show(idx+1);
    if(e.key=='ArrowLeft')show(idx-1);
  });
}
function show(i){
  idx=(i+list.length)%list.length;const w=list[idx];
  viewer($('#lbv'),w);
  $('#lbi').innerHTML=`<b>${w.title}</b> · ${w.artist} · ${w.cat}${w.src?` · <a href="${w.src}" target="_blank" rel="noopener">Источник</a>`:''}`;
  const sim=all().filter(x=>x.cat==w.cat&&x.id!=w.id).slice(0,5);
  $('#lbs').innerHTML='<b>Похожие работы</b><div class="c-strip">'+sim.map(x=>`<img class="c-strip__img" src="${x.thumb||x.img}" alt="${x.title}" title="${x.title}" data-id="${x.id}">`).join('')+'</div>';
  $('#lbm').href='artwork.html?id='+w.id;
  if(!box.open)box.showModal();
}
export function openLightbox(items,i){build();list=items;show(i)}
export const isLightboxOpen=()=>!!box&&box.open;
