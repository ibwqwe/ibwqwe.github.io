// Работа с данными: встроенные работы (data.js) и localStorage
import {ART} from './data.js';
export const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
export const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
export const mine=()=>load('mine',[]);
export const all=()=>mine().concat(ART);
export const favs=()=>load('favs',[]);
export const heart=id=>favs().includes(id)?'♥':'♡';
export const toggleFav=id=>{const f=favs();save('favs',f.includes(id)?f.filter(x=>x!=id):[...f,id])};
export const removeMine=id=>{save('mine',mine().filter(w=>w.id!=id));save('favs',favs().filter(x=>x!=id))};
