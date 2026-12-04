// Общий каркас страниц: шапка, подвал, тема, меню и делегирование кликов
import {$} from './dom.js';
import {load,save,heart,toggleFav,removeMine} from './storage.js';
import {openLightbox} from './lightbox.js';
const pages=[['index','Главная'],['gallery','Галерея'],['artists','Художники'],['collections','Коллекции'],['favorites','Избранное'],['about','О проекте']];
export function initLayout(){
  const cur=location.pathname.split('/').pop()||'index.html';
  document.body.insertAdjacentHTML('afterbegin',`<header class="c-header"><b class="c-header__logo">Lumen</b><button class="c-header__burger" id="burger">☰</button><button class="c-header__theme" id="theme">◐</button><nav class="c-nav">${pages.map(([p,t])=>`<a class="c-nav__link${cur==p+'.html'?' c-nav__link--active':''}" href="${p}.html">${t}</a>`).join('')}</nav></header>`);
  document.body.insertAdjacentHTML('beforeend','<footer class="c-footer">© 2026 Lumen · учебный проект</footer>');
  document.documentElement.dataset.theme=load('theme','dark');
  $('#theme').onclick=()=>{const t=document.documentElement.dataset.theme=='dark'?'light':'dark';document.documentElement.dataset.theme=t;save('theme',t)};
  $('#burger').onclick=()=>$('.c-nav').classList.toggle('c-nav--open');
  document.addEventListener('click',e=>{
    const a=e.target.closest('.c-card__link'),g=a&&a.closest('.o-grid');
    if(g&&g._l){  // клик по картинке работы открывает окно просмотра
      e.preventDefault();
      const id=new URL(a.href).searchParams.get('id');
      openLightbox(g._l,g._l.findIndex(w=>w.id==id));return;
    }
    const fav=e.target.closest('.js-fav'),del=e.target.closest('.js-del');
    if(fav){
      toggleFav(fav.dataset.id);
      document.querySelectorAll('.js-fav').forEach(b=>b.textContent=heart(b.dataset.id));
      document.dispatchEvent(new Event('favchange'));
    }
    if(del&&confirm('Удалить работу?')){removeMine(del.dataset.id);location.reload()}
  });
}
