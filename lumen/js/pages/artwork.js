import {initLayout} from '../layout.js';
import {$} from '../dom.js';
import {all} from '../storage.js';
import {grid} from '../cards.js';
import {viewer} from '../viewer.js';
import {isLightboxOpen} from '../lightbox.js';
initLayout();
const list=all(),w=list.find(x=>x.id==new URLSearchParams(location.search).get('id')),view=$('#view');
if(!w){
  $('#wt').textContent='Работа не найдена';
  view.innerHTML='<p>Такой работы нет в галерее. <a href="gallery.html">Вернуться в галерею</a></p>';
  $('#more').remove();
}else{
  document.title=w.title+' — Lumen';
  $('#wt').textContent=w.title;
  view.innerHTML=`<div id="v"></div><p>${w.artist} · ${w.cat}</p><p>${w.desc}</p>${w.src?`<p><small>Источник: <a href="${w.src}" target="_blank" rel="noopener">Pixabay</a> · Лицензия: ${w.lic}</small></p>`:''}${w.mine?`<button class="js-del" data-id="${w.id}">Удалить работу</button>`:''}`;
  viewer($('#v'),w);
  grid($('#rel'),list.filter(x=>x.cat==w.cat&&x.id!=w.id));
  // стрелки ← → переключают работы
  const i=list.indexOf(w);
  addEventListener('keydown',e=>{
    if(isLightboxOpen())return;
    const n={ArrowRight:1,ArrowLeft:-1}[e.key];
    if(n)location.href='artwork.html?id='+list[(i+n+list.length)%list.length].id;
  });
}
