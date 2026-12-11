// ===== 10_entrada.js: Entrada: teclado e toque =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================== ENTRADA (teclado + toque) ===================== */
const keys={};let joy=null;
addEventListener('keydown',e=>{keys[e.code]=true;
 if(state==='menu'&&(e.code==='ArrowDown'||e.code==='ArrowUp')){const view=OV.querySelector('.menu-view:not([hidden])'),buttons=[...(view||OV).querySelectorAll('button:not(:disabled)')];if(buttons.length){e.preventDefault();const current=buttons.indexOf(document.activeElement),step=e.code==='ArrowDown'?1:-1;buttons[current<0?(step>0?0:buttons.length-1):(current+step+buttons.length)%buttons.length].focus()}}
 if((e.code.startsWith('Arrow')||e.code==='Space')&&!/INPUT|TEXTAREA/.test(e.target.tagName))e.preventDefault();
 if((state==='levelup'||state==='orb')&&/^Digit[123]$/.test(e.code))pick(+e.code[5]-1);
 if(e.code==='Escape'&&state==='menu'){const view=OV.querySelector('.menu-view:not([hidden])');if(view&&view.id!=='menu-main')menuView('menu-main');else if(!view)menu();e.preventDefault();return}
 if(e.code==='KeyP'||e.code==='Escape')togglePause();});
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('blur',()=>{if(state==='play')togglePause()});
cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')joy={id:e.pointerId,ox:e.clientX,oy:e.clientY,dx:0,dy:0}});
cv.addEventListener('pointermove',e=>{if(joy&&joy.id===e.pointerId){joy.dx=e.clientX-joy.ox;joy.dy=e.clientY-joy.oy}});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,e=>{if(joy&&joy.id===e.pointerId)joy=null}));
