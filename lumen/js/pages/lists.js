import {initLayout} from '../layout.js';
import {$} from '../dom.js';
import {COLS,ART} from '../data.js';
import {all} from '../storage.js';
import {grid} from '../cards.js';
initLayout();
if($('#artists')){
  // художники собираются из всех работ, включая загруженные пользователем
  const cnt={};
  all().forEach(w=>cnt[w.artist]=(cnt[w.artist]||0)+1);
  $('#artists').innerHTML=Object.entries(cnt).map(([n,c])=>`<article class="c-card"><div class="c-card__body"><h3 class="c-card__title">${n}</h3><p>Работ в галерее: ${c}</p><a href="gallery.html?q=${encodeURIComponent(n)}">Работы автора →</a></div></article>`).join('');
}
if($('#cols')){
  $('#cols').innerHTML=COLS.map((c,i)=>`<details class="c-accordion"><summary class="c-accordion__summary">${c.title}</summary><p>${c.desc}</p><div class="o-grid" id="col${i}"></div></details>`).join('');
  COLS.forEach((c,i)=>grid($('#col'+i),ART.filter(w=>w.col==i)));
}
