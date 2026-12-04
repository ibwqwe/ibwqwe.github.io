import {initLayout} from '../layout.js';
import {$} from '../dom.js';
import {all} from '../storage.js';
import {grid} from '../cards.js';
import {openLightbox} from '../lightbox.js';
initLayout();
// слайдер показывает все работы в случайном порядке, потом идёт по кругу
const list=all().sort(()=>Math.random()-.5);
let i=0,t;
function show(n){
  i=(n+list.length)%list.length;
  $('#slide').innerHTML=`<img class="c-slider__img" src="${list[i].img}" alt="${list[i].title}"><span class="c-slider__caption">${list[i].title} · ${i+1}/${list.length}</span>`;
}
function go(n){show(n);clearInterval(t);t=setInterval(()=>show(i+1),5000)}
$('#prev').onclick=()=>go(i-1);
$('#next').onclick=()=>go(i+1);
$('#slide').onclick=()=>openLightbox(list,i);
go(0);
grid($('#grid'),all().slice(0,8));
