import {initLayout} from '../layout.js';
import {$} from '../dom.js';
initLayout();
$('#cf').onsubmit=e=>{
  e.preventDefault();
  const f=e.target,{nm,em,msg}=f.elements,er=[];
  if(nm.value.trim().length<2)er.push('Введите имя');
  if(!/^\S+@\S+\.\S+$/.test(em.value))er.push('Неверный email');
  if(msg.value.trim().length<10)er.push('Сообщение слишком короткое');
  $('#res').textContent=er.length?er.join('. '):'Спасибо! Сообщение отправлено (демо).';
  if(!er.length)f.reset();
};
