// Карточки работ и сетка
import {heart} from './storage.js';
export const card=w=>`<article class="c-card"><a class="c-card__link" href="artwork.html?id=${w.id}"><img class="c-card__img" src="${w.thumb||w.img}" alt="${w.title}" loading="lazy"></a><div class="c-card__body"><h3 class="c-card__title">${w.title}</h3><small>${w.artist}</small></div><button class="c-card__fav js-fav" data-id="${w.id}">${heart(w.id)}</button>${w.mine?`<button class="c-card__del js-del" data-id="${w.id}">✕</button>`:''}</article>`;
export const grid=(el,list)=>{el._l=list;el.innerHTML=list.map(card).join('')||'<p>Пока пусто</p>'};
