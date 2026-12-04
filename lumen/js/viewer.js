// Просмотрщик: зум колесом, кнопками и двойным кликом, перетаскивание, полный экран
import {$} from './dom.js';
import {heart} from './storage.js';
export function viewer(el,w){
  el.innerHTML=`<div class="c-viewer"><div class="c-viewer__stage"><img class="c-viewer__img" src="${w.img}" alt="${w.title}"></div><div class="c-viewer__tools"><button data-z="1.25">＋</button><button data-z="0.8">−</button><button data-z="0">Сброс</button><button class="js-full">⛶</button><button class="js-fav" data-id="${w.id}">${heart(w.id)}</button></div></div>`;
  let s=1,x=0,y=0,d;const st=$('.c-viewer__stage',el),pic=$('img',st);
  const up=()=>{if(s==1)x=y=0;pic.style.transform=`translate(${x}px,${y}px) scale(${s})`};
  const zoom=k=>{s=Math.min(5,Math.max(1,s*k));up()};
  el.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>+b.dataset.z?zoom(+b.dataset.z):(s=1,up()));
  st.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.1:.9)};
  st.ondblclick=()=>{s=s>1?1:2.5;up()};
  pic.ondragstart=e=>e.preventDefault();
  pic.onpointerdown=e=>{d=[e.clientX-x,e.clientY-y];pic.setPointerCapture(e.pointerId)};
  pic.onpointermove=e=>{if(d&&s>1){x=e.clientX-d[0];y=e.clientY-d[1];up()}};
  pic.onpointerup=()=>d=null;
  $('.js-full',el).onclick=()=>st.requestFullscreen();
}
