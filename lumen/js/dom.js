// Вспомогательные функции работы с DOM
export const $=(s,r=document)=>r.querySelector(s);
export const esc=s=>s.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
