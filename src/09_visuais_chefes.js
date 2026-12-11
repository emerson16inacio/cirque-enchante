// ===== 09_visuais_chefes.js: Ícones, névoa e desenho dos chefões =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================== VISUAIS NOVOS ===================== */
function candyIcon(x,y,c){tri(x-9,y-4,x-4,y,x-9,y+4,c);tri(x+9,y-4,x+4,y,x+9,y+4,c);circ(x,y,5.5,c);circ(x-1.5,y-1.5,1.6,'#fff')}
function fog(){for(let i=0;i<14;i++){const bx=((i*397+t*(6+i%3*3))%(W+400))-200,by=H*(.15+.7*((i*61)%100)/100)+Math.sin(t*.4+i)*20,
 g=ctx.createRadialGradient(bx,by,0,bx,by,180);g.addColorStop(0,`rgba(${PH.fog},.10)`);g.addColorStop(1,`rgba(${PH.fog},0)`);ctx.fillStyle=g;ctx.fillRect(bx-180,by-180,360,360)}}
// chefões das fases 1 e 2 (PLACEHOLDER geométrico: falta sprite definitivo)
function drawClownBoss(r,B){const ring=PH.boss.look==='ring';
 circ(0,r*.35,r*1.05,B(ring?'#7a1020':'#ff4d6d'));for(let k=-1;k<=1;k++)circ(k*r*.45,r*.25,r*.16,'#ffd23f');
 circ(-r*.95,-r*.5,r*.45,B('#3ad0ff'));circ(r*.95,-r*.5,r*.45,B('#ffd23f'));
 circ(0,-r*.5,r*.78,B('#fff6ee'));circ(0,-r*.38,r*.2,'#e01e37');circ(-r*.28,-r*.65,4,'#ff1a3a');circ(r*.28,-r*.65,4,'#ff1a3a');
 ctx.strokeStyle='#e01e37';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,-r*.3,r*.5,.1,Math.PI-.1);ctx.stroke();
 ctx.fillStyle='#fff';for(let k=-2;k<=2;k++)ctx.fillRect(k*r*.15-2,-r*.1,4,7);
 if(ring){ctx.fillStyle=B('#150a22');ctx.fillRect(-r*.5,-r*1.55,r,r*.8);ctx.fillRect(-r*.8,-r*.8,r*1.6,r*.12)}}
