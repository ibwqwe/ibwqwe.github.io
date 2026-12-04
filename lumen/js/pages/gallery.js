import {initLayout} from '../layout.js';
import {$,esc} from '../dom.js';
import {ART} from '../data.js';
import {all,mine,save} from '../storage.js';
import {grid} from '../cards.js';
initLayout();
const cats=[...new Set(ART.map(w=>w.cat))];
$('#cat').innerHTML='<option value="">Все категории</option>'+cats.map(c=>`<option>${c}</option>`).join('');
$('#c').innerHTML=cats.map(c=>`<option>${c}</option>`).join('');
$('#q').value=new URLSearchParams(location.search).get('q')||'';
function draw(){
  const q=$('#q').value.toLowerCase(),c=$('#cat').value;
  const l=all().filter(w=>(!c||w.cat==c)&&(w.title+w.artist+w.tags).toLowerCase().includes(q));
  if($('#sort').value=='az')l.sort((a,b)=>a.title.localeCompare(b.title));
  grid($('#grid'),l);
}
['q','cat','sort'].forEach(id=>$('#'+id).oninput=draw);
draw();
// загрузка своей работы
$('#add').onclick=()=>$('#dlg').showModal();
$('#x').onclick=()=>$('#dlg').close();
$('#up').onsubmit=e=>{
  e.preventDefault();
  const f=$('#file').files[0],msg=t=>$('#msg').textContent=t;
  if(!f.type.startsWith('image/')||f.size>5e6)return msg('Нужно изображение до 5 МБ');
  const r=new FileReader();
  r.onload=()=>{
    const im=new Image();
    im.onload=()=>{
      const k=Math.min(1,800/im.width),cv=document.createElement('canvas');
      cv.width=im.width*k;cv.height=im.height*k;
      cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
      const w={id:'u'+Date.now(),title:esc($('#t').value),artist:esc($('#a').value),cat:$('#c').value,tags:'моя работа',desc:'Загружено пользователем',img:cv.toDataURL('image/jpeg',.7),mine:true};
      if(save('mine',[w,...mine()])){$('#dlg').close();e.target.reset();msg('');draw()}
      else msg('Хранилище браузера переполнено');
    };
    im.src=r.result;
  };
  r.readAsDataURL(f);
};
