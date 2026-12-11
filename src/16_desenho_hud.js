// ===== 16_desenho_hud.js: drawGround, drawEnemy, drawPlayer, render(), HUD, configurações, armadilhas e habilidades dos inimigos =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================== DESENHO ===================== */
const circ=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()};
const tri=(a,b,c,d,e,f,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.lineTo(e,f);ctx.fill()};
function txt(s,x,y,font,col,al='left'){ctx.font=font;ctx.textAlign=al;ctx.lineWidth=4;ctx.strokeStyle='rgba(8,3,16,.85)';ctx.strokeText(s,x,y);ctx.fillStyle=col;ctx.fillText(s,x,y)}

function drawAttackFrame(prefix,count,index,x,y,w,h,rotation=0,alpha=1){
 const frame=Math.max(0,Math.min(count-1,Math.floor(index)));
 const im=ASSETS.get(prefix+frame);
 if(!im)return false;
 ctx.save();ctx.globalAlpha=alpha;ctx.imageSmoothingEnabled=false;
 ctx.translate(x,y);if(rotation)ctx.rotate(rotation);
 ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore();return true
}

// Chão xadrez sutil + decoração procedural (lápides, árvores, abóboras, postes)
function drawGround(cx,cy){
 const bg=PH.bg&&ASSETS.get('bg-'+PH.bg.key);
 if(bg){ // fase com arte pronta: o mapa inteiro é a imagem (sem suavização, mantém o pixel art)
  ctx.imageSmoothingEnabled=false;ctx.drawImage(bg,-LX-cx,-LY-cy,LX*2,LY*2);
  for(const g of PH.bg.glows)glows.push({x:(g[0]*2-1)*LX-cx,y:(g[1]*2-1)*LY-cy,r:g[2],c:g[3],a:g[4]});
  return}
 const dw=PH.dw||[.1,.08,.07,.05],c1=dw[0],c2=c1+dw[1],c3=c2+dw[2],c4=c3+dw[3]; // densidade de decoração por fase
 const S=160,i0=Math.floor(cx/S),i1=Math.floor((cx+W)/S),j0=Math.floor(cy/S),j1=Math.floor((cy+H)/S);
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){ctx.fillStyle=(i+j)&1?PH.tint[0]:PH.tint[1];ctx.fillRect(i*S-cx,j*S-cy,S+1,S+1)}
 if(PH.deco==='circus')drawRides(cx,cy); // atrações do parque ficam no fundo, sob as decorações menores
 for(let i=i0-1;i<=i1+1;i++)for(let j=j0-1;j<=j1+1;j++){
  const r=rnd(i,j,0),x=(i+rnd(i,j,1))*S-cx,y=(j+rnd(i,j,2))*S-cy;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+2,14,5,0,0,TAU);
  if(r<c1){ctx.fill();ctx.fillStyle='#4d4560';ctx.beginPath();ctx.moveTo(x-12,y);ctx.lineTo(x-12,y-24);ctx.arc(x,y-24,12,Math.PI,TAU);ctx.lineTo(x+12,y);ctx.fill();
   ctx.fillStyle='#2f2a3d';ctx.fillRect(x-1.5,y-30,3,16);ctx.fillRect(x-6,y-25,12,3)}
  else if(r<c2){ctx.strokeStyle='#0c0614';ctx.lineWidth=3;ctx.fillStyle='#0c0614';ctx.fillRect(x-5,y-42,10,44);
   for(let k=0;k<4;k++){const s=k&1?1:-1;ctx.beginPath();ctx.moveTo(x,y-28-k*8);ctx.lineTo(x+s*(18+rnd(i,j,k+5)*14),y-46-k*10);ctx.stroke()}}
  else if(r<c3&&PH.deco==='forest'){ctx.fillStyle='#183a2a';ctx.fillRect(x-2,y-14,4,14);ctx.fillStyle='#38e0a0';ctx.beginPath();ctx.ellipse(x,y-15,11,7,0,Math.PI,TAU);ctx.fill();glows.push({x,y:y-12,r:100,c:'80,255,180',a:.45})}
   else if(r<c3){ctx.fillStyle='#ff7a1a';ctx.beginPath();ctx.ellipse(x,y-8,13,11,0,0,TAU);ctx.fill();
   tri(x-7,y-12,x-2,y-12,x-4.5,y-17,'#2a0f00');tri(x+2,y-12,x+7,y-12,x+4.5,y-17,'#2a0f00');
   ctx.fillStyle='#2a0f00';ctx.fillRect(x-6,y-6,12,3);ctx.fillStyle='#3f9a1c';ctx.fillRect(x-1.5,y-22,3,5);
   glows.push({x,y:y-8,r:90,c:'255,140,40',a:.5})}
  else if(r<c4){ctx.fillStyle='#2a2238';ctx.fillRect(x-2,y-62,4,64);circ(x,y-64,7,'#ffd36b');glows.push({x,y:y-64,r:160,c:PH.lc||'255,200,100',a:.55})}
  else if(r<.7){ctx.strokeStyle='#2f5a30';ctx.lineWidth=2;ctx.beginPath();for(let k=-1;k<=1;k++){ctx.moveTo(x+k*4,y);ctx.lineTo(x+k*7,y-8)}ctx.stroke()}
 }}

// Atrações do parque de diversões: camada grande e esparsa (1 item por célula de 420px, ~60% das células)
// Roda-gigante e carrossel giram com o tempo; barracas e balões completam o cenário.
function drawRides(cx,cy){
 const S=420,i0=Math.floor(cx/S)-1,i1=Math.floor((cx+W)/S)+1,j0=Math.floor(cy/S)-1,j1=Math.floor((cy+H)/S)+2;
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
  if(rnd(i,j,9)>.6)continue;
  const x=(i+.15+rnd(i,j,11)*.7)*S-cx,y=(j+.4+rnd(i,j,12)*.5)*S-cy,ty=Math.floor(rnd(i,j,10)*5);
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+4,[60,75,85,50,12][ty],14,0,0,TAU);ctx.fill();
  if(ty===0){ // roda-gigante
   const hy=y-135,rr=95,a0=t*.12;
   ctx.strokeStyle='#2a2238';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x-45,y);ctx.lineTo(x,hy);ctx.lineTo(x+45,y);ctx.stroke();
   ctx.strokeStyle='#6b4a9a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,hy,rr,0,TAU);ctx.stroke();
   ctx.lineWidth=2;ctx.beginPath();for(let k=0;k<8;k++){const a=a0+k*TAU/8;ctx.moveTo(x,hy);ctx.lineTo(x+Math.cos(a)*rr,hy+Math.sin(a)*rr)}ctx.stroke();
   for(let k=0;k<8;k++){const a=a0+k*TAU/8;circ(x+Math.cos(a)*rr,hy+Math.sin(a)*rr+9,9,['#ff7a1a','#ff5fa2','#4fd8ff','#ffd23f'][k&3])}
   circ(x,hy,7,'#ffd36b');glows.push({x,y:hy,r:150,c:'255,120,200',a:.28});
  }else if(ty===1){ // carrossel
   ctx.fillStyle='#7a2a4a';ctx.beginPath();ctx.ellipse(x,y-4,72,22,0,0,TAU);ctx.fill();
   for(let k=0;k<6;k++){const a=t*.6+k*TAU/6,px=x+Math.cos(a)*54,py=y-4+Math.sin(a)*15,hb=Math.sin(t*3+k)*4;
    ctx.strokeStyle='#e8d9a8';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px,py-55);ctx.stroke();
    ctx.fillStyle=k&1?'#f3e9d2':'#ffb3d1';ctx.beginPath();ctx.ellipse(px,py-22+hb,9,6,0,0,TAU);ctx.fill();circ(px+7,py-27+hb,3.5,k&1?'#f3e9d2':'#ffb3d1')}
   tri(x-82,y-58,x+82,y-58,x,y-105,'#c4162a');tri(x-14,y-58,x+14,y-58,x,y-105,'#f3e9d2');circ(x,y-108,4,'#ffd36b');
   glows.push({x,y:y-70,r:140,c:'255,200,120',a:.4});
  }else if(ty===2){ // tenda de circo
   for(let k=0;k<8;k++){ctx.fillStyle=k&1?'#c9bda2':'#8a1f45';ctx.fillRect(x-80+k*20,y-58,20,58);tri(x-80+k*20,y-58,x-60+k*20,y-58,x,y-115,k&1?'#c9bda2':'#8a1f45')}
   tri(x-16,y,x+16,y,x,y-40,'#150a22');ctx.strokeStyle='#2a2238';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-115);ctx.lineTo(x,y-135);ctx.stroke();
   tri(x,y-135,x,y-121,x+18,y-128,'#ff7a1a');glows.push({x,y:y-20,r:120,c:'255,150,60',a:.35});
  }else if(ty===3){ // barraca de doces
   ctx.fillStyle='#3a2a52';ctx.fillRect(x-40,y-50,80,50);ctx.fillStyle='#6b4a9a';ctx.fillRect(x-44,y-28,88,6);
   for(let k=0;k<6;k++){ctx.fillStyle=k&1?'#f3e9d2':'#ff5fa2';ctx.fillRect(x-45+k*15,y-72,15,22)}
   ctx.font='22px serif';ctx.textAlign='center';ctx.fillText('🍭',x,y-34);glows.push({x,y:y-40,r:110,c:'255,120,200',a:.3});
  }else{ // balões
   for(let k=0;k<6;k++){const bx=x+(k-2.5)*14+Math.sin(t*1.5+k)*3,by=y-110-(k%3)*18+Math.sin(t*2+k)*4;
    ctx.strokeStyle='rgba(243,233,210,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(bx,by+14);ctx.stroke();
    ctx.fillStyle=['#ff7a1a','#ff5fa2','#4fd8ff','#ffd23f','#8cff5a','#b32bd1'][k];ctx.beginPath();ctx.ellipse(bx,by,10,13,0,0,TAU);ctx.fill()}
   circ(x,y-2,5,'#2a2238');
  }
 }}

// silhueta branca (cache) para o flash de dano dos sprites
const _sil=new Map();
function silhouette(im){let c=_sil.get(im);if(!c){c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);_sil.set(im,c)}return c}
// Palhaço: sprite de 8 direções virado para o jogador; balanço simulado (só há 1 quadro por direção)
function drawClownSprite(e,r,f){
 const dx=P.x-e.x,dy=P.y-e.y,hz=Math.abs(dx)>=Math.abs(dy),cyc=hz?(dx>=0?'east':'west'):dy<0?'north':'south'; // 4 direções, cada uma com ciclo próprio (diagonais seguem o eixo dominante)
 const fr=cyc&&ASSETS.get('clownw-'+cyc+'-'+(Math.floor(t*10+e.ph*2)%8)); // ~10 fps, defasado por inimigo
 ctx.imageSmoothingEnabled=false;
 if(fr){const s=r*6.65,y0=r*.73+4-s*.79,x0=-s/2+(cyc==='east'?-s*.07:cyc==='west'?s*.07:0); // pés ancorados no mesmo ponto em todos os quadros
  ctx.save();ctx.drawImage(fr,x0,y0,s,s);
  if(f){ctx.globalAlpha=.75;ctx.drawImage(silhouette(fr),x0,y0,s,s);ctx.globalAlpha=1}
  ctx.restore();return true}
 const im=ASSETS.get('clown-'+DIRS[((Math.round(Math.atan2(dy,dx)/(TAU/8))%8)+8)%8]);
 if(!im)return false; // sem sprite: desenho geométrico
 const s=r*4.2,y0=r*.9+4-s;ctx.rotate(Math.sin(t*9+e.ph)*.08);ctx.drawImage(im,-s/2,y0,s,s);
 if(f){ctx.globalAlpha=.75;ctx.drawImage(silhouette(im),-s/2,y0,s,s);ctx.globalAlpha=1}
 return true}
// Vampiro: ciclos east, west, north e south (cada um com quadros próprios); diagonais seguem o eixo dominante.
function drawVampSprite(e,r,f){
 const dx=P.x-e.x,dy=P.y-e.y,v=Math.abs(dy)>Math.abs(dx),cyc=v?(dy<0?'north':'south'):(dx<0?'west':'east'),n=Math.floor(t*12+e.ph*2)%9; // ~12 fps; ciclo pelo eixo dominante
 const fr=ASSETS.get('vamp-'+cyc+'-'+n);
 if(!fr)return false;
 const [fy,xc]={east:[.84,0],west:[0.84,0.02],north:[.82,0],south:[0.83,0.0]}[cyc]; // fração do pé e centro horizontal de cada ciclo
 const s=r*5.8,y0=r*.73+4-s*fy,x0=-s/2-s*xc; // pés ancorados no mesmo ponto em todos os quadros
 ctx.imageSmoothingEnabled=false;ctx.save();
 ctx.drawImage(fr,x0,y0,s,s);
 if(f){ctx.globalAlpha=.75;ctx.drawImage(silhouette(fr),x0,y0,s,s);ctx.globalAlpha=1}
 ctx.restore();return true}
// Chefões das fases 3 e 4 (PLACEHOLDER geométrico: faltam sprites definitivos)
function drawCountess(r,B){tri(-r*1.5,r,0,-r*1.3,r*1.5,r,B('#1a0b26'));tri(-r*.95,r,0,-r*.6,r*.95,r,B('#7a1fa2'));circ(0,r*.1,r*.8,B('#2a0f3d'));circ(0,-r*.35,r*.55,B('#efe6ee'));
 ctx.fillStyle=B('#b3123a');ctx.beginPath();ctx.arc(0,-r*.5,r*.62,Math.PI,TAU);ctx.fill();ctx.fillRect(-r*.62,-r*.5,r*.18,r*.9);ctx.fillRect(r*.44,-r*.5,r*.18,r*.9);
 circ(-r*.2,-r*.3,3,'#ff1a3a');circ(r*.2,-r*.3,3,'#ff1a3a');ctx.fillStyle='#fff';ctx.fillRect(-r*.15,-r*.1,4,8);ctx.fillRect(r*.15-4,-r*.1,4,8);
 ctx.strokeStyle='#ffd23f';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-r*.4,-r*.95);ctx.lineTo(-r*.2,-r*.75);ctx.lineTo(0,-r*.95);ctx.lineTo(r*.2,-r*.75);ctx.lineTo(r*.4,-r*.95);ctx.stroke()}
function drawAlpha(r,B){tri(-r*.9,-r*.2,-r*.45,-r*1.2,-r*.1,-r*.5,B('#4a2f1f'));tri(r*.9,-r*.2,r*.45,-r*1.2,r*.1,-r*.5,B('#4a2f1f'));
 circ(0,r*.3,r*1.1,B('#5a3b25'));circ(0,-r*.3,r*.85,B('#6b4630'));circ(0,-r*.05,r*.42,B('#a87a52'));
 circ(-r*.32,-r*.45,4,'#ff3a1a');circ(r*.32,-r*.45,4,'#ff3a1a');circ(0,-r*.1,4,'#111');
 for(let k=-2;k<=2;k++)tri(k*r*.14-3,r*.12,k*r*.14+3,r*.12,k*r*.14,r*.34,'#fff');
 ctx.strokeStyle='#d9c79a';ctx.lineWidth=4;for(const sg of[-1,1]){ctx.beginPath();ctx.moveTo(sg*r*1,r*.5);ctx.lineTo(sg*r*1.35,r*.8);ctx.stroke()}}
// Múmia: 7 ciclos de 8 quadros (east, north, north-east, north-west, south, south-east, south-west); west é o espelho de east
function drawMasterBossSprite(e,r,f){
 const locked=e.dash>0||e.warn>0?{x:e.dvx||e.wx,y:e.dvy||e.wy}:e.punch>0||e.punchWarn>0?{x:e.punchX,y:e.punchY}:{x:P.x-e.x,y:P.y-e.y};
 const angle=Math.atan2(locked.y,locked.x),dir=DIRS[((Math.round(angle/(Math.PI/4))%8)+8)%8],attacking=e.dash>0||e.punch>0;
 const frame=e.punch>0?Math.min(15,Math.floor((.53-e.punch)*30)):e.dash>0?Math.min(15,Math.floor((.55-e.dash)*30)):Math.floor(t*8+e.ph*2)%8;
 const key=attacking?'boss-attack-'+dir+'-'+frame:e.warn>0||e.punchWarn>0?'boss-idle-'+dir:'boss-walk-'+dir+'-'+frame;
 const im=ASSETS.get(key)||ASSETS.get('boss-idle-'+dir);if(!im)return false;
 const s=r*5.1,x=-s/2,y=r*.85-s*.8,pulse=.85+.15*Math.sin(t*5),color=e.rage?'255,45,65':'255,190,75';
 const aura=ctx.createRadialGradient(0,-r*.15,s*.08,0,-r*.15,s*.58);
 aura.addColorStop(0,`rgba(${color},${attacking?.28:.16})`);aura.addColorStop(1,`rgba(${color},0)`);
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=pulse;ctx.fillStyle=aura;ctx.beginPath();ctx.ellipse(0,-r*.15,s*.56,s*.62,0,0,TAU);ctx.fill();ctx.restore();
 ctx.imageSmoothingEnabled=false;ctx.save();ctx.drawImage(im,x,y,s,s);
 if(f){ctx.globalAlpha=.75;ctx.drawImage(silhouette(im),x,y,s,s);ctx.globalAlpha=1}
 ctx.restore();return true}
function drawMummySprite(e,r,f){
 // 8 setores de direção -> [ciclo, espelhar]. Ciclos: east (espelhado p/ west), north, north-east, north-west, south, south-east e south-west.
 const a=Math.atan2(P.y-e.y,P.x-e.x),M=[['east',0],['south-east',0],['south',0],['south-west',0],['east',1],['north-west',0],['north',0],['north-east',0]][((Math.round(a/(Math.PI/4))%8)+8)%8],k=M[0];
 const fr=ASSETS.get('mummy-'+k+'-'+(Math.floor(t*8+e.ph*2)%8)); // ~8 fps (andar pesado)
 if(!fr)return false; // sem sprite: desenho geométrico
 const [fy,xc]={east:[.79,.08],north:[.75,0],'north-east':[.77,.06],'north-west':[0.77,-0.06],south:[0.79,0.01],'south-east':[0.78,0.07],'south-west':[0.78,-0.07]}[k],s=r*6.65,y0=r*.73+4-s*fy,x0=-s/2-s*xc; // pés ancorados no mesmo ponto em todos os quadros
 ctx.imageSmoothingEnabled=false;ctx.save();if(M[1])ctx.scale(-1,1);
 ctx.drawImage(fr,x0,y0,s,s);
 if(f){ctx.globalAlpha=.75;ctx.drawImage(silhouette(fr),x0,y0,s,s);ctx.globalAlpha=1}
 ctx.restore();return true}
function drawEnemy(e,x,y){
 const r=e.r,f=e.hit>0,B=c=>f?'#fff':c,k=e.k;
 ctx.save();ctx.translate(x,y);
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,r*.85,r,r*.35,0,0,TAU);ctx.fill();
 if(e.slow>0){ctx.save();ctx.strokeStyle=`rgba(110,210,255,${.45+.25*Math.sin(t*10)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,r*.85,r*1.18,r*.48,0,0,TAU);ctx.stroke();ctx.restore()}
 if(e.elite){ctx.strokeStyle='#ffd23f';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,r*.85,r*1.2,r*.45,0,0,TAU);ctx.stroke();glows.push({x,y,r:60,c:'255,210,60',a:.25})}
 ctx.translate(0,Math.sin(t*9+e.ph)*1.5);
 if(k==='clown'&&drawClownSprite(e,r,f)){}
 else if(k==='clown'){circ(0,r*.3,r*.9,B('#ff4d6d'));circ(-r*.8,-r*.45,r*.38,B('#3ad0ff'));circ(r*.8,-r*.45,r*.38,B('#ffd23f'));
  circ(0,-r*.5,r*.7,B('#fff6ee'));circ(0,-r*.4,r*.22,'#e01e37');circ(-r*.25,-r*.7,2,'#111');circ(r*.25,-r*.7,2,'#111');
  ctx.strokeStyle='#e01e37';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-r*.35,r*.42,.2,Math.PI-.2);ctx.stroke()}
 else if(k==='vamp'&&drawVampSprite(e,r,f)){}
 else if(k==='vamp'){circ(0,r*.2,r*.95,B('#2a0f3d'));circ(0,-r*.45,r*.65,B('#e9dfea'));
  ctx.fillStyle=B('#12081f');ctx.beginPath();ctx.arc(0,-r*.6,r*.68,Math.PI,TAU);ctx.fill();
  circ(-r*.25,-r*.4,2,'#ff2a2a');circ(r*.25,-r*.4,2,'#ff2a2a');ctx.fillStyle='#fff';ctx.fillRect(-r*.22,-r*.2,3,5);ctx.fillRect(r*.22-3,-r*.2,3,5)}
 else if(k==='mummy'&&drawMummySprite(e,r,f)){}
 else if(k==='mummy'){circ(0,0,r,B('#d9c79a'));ctx.strokeStyle='#9c8656';ctx.lineWidth=2;
  for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(-r*.9,i*r*.35);ctx.lineTo(r*.9,i*r*.35+3);ctx.stroke()}
  ctx.fillStyle='#1a0d24';ctx.fillRect(-r*.6,-r*.45,r*1.2,r*.3);circ(-r*.28,-r*.3,2.5,'#ffe14d');circ(r*.28,-r*.3,2.5,'#ffe14d')}
 else if(k==='witch'){circ(0,r*.4,r*.85,B('#4a2a7a'));circ(0,-r*.35,r*.6,B('#6fd13b'));
  tri(-r*.95,-r*.6,r*.95,-r*.6,r*.1,-r*2,B('#150a22'));ctx.fillStyle='#ff7a1a';ctx.fillRect(-r*.5,-r*.8,r,3);
  circ(-r*.2,-r*.35,2,'#111');circ(r*.2,-r*.35,2,'#111');tri(0,-r*.3,r*.15,-r*.02,-r*.1,-r*.1,'#3f9a1c')}
 else if(k==='wolf'){tri(-r*.8,-r*.2,-r*.35,-r*.95,-r*.1,-r*.4,B('#6b4128'));tri(r*.8,-r*.2,r*.35,-r*.95,r*.1,-r*.4,B('#6b4128'));
  circ(0,r*.2,r*.9,B('#8a5a3a'));circ(0,-r*.3,r*.7,B('#a06b45'));circ(0,-r*.05,r*.36,B('#c79a72'));
  circ(-r*.28,-r*.4,2.3,'#ff2a2a');circ(r*.28,-r*.4,2.3,'#ff2a2a');circ(0,-r*.15,2.5,'#111');ctx.fillStyle='#fff';ctx.fillRect(-r*.2,r*.05,3,4);ctx.fillRect(r*.2-3,r*.05,3,4)}
 else if(k==='bat'){const w=Math.sin(t*25+e.ph)*r*.6;const BC=e.elite?'#9b1f55':'#4a2a6b';tri(0,0,-r*1.6,-w,-r*.6,r*.5,B(BC));tri(0,0,r*1.6,-w,r*.6,r*.5,B(BC));circ(0,0,r*.6,B('#2a1540'));circ(-2,-1,1.3,'#ff2a2a');circ(2,-1,1.3,'#ff2a2a')}
 else if(e.boss&&PH.boss.look==='clown'&&drawMasterBossSprite(e,r,f)){}
 else if(PH.boss.look==='countess'){drawCountess(r,B)}
 else if(PH.boss.look==='alpha'){drawAlpha(r,B)}
 else if(PH.boss.look){drawClownBoss(r,B)}
 else{tri(-r*1.4,r,0,-r*1.2,r*1.4,r,B('#0d0614'));tri(-r*.9,r,0,-r*.5,r*.9,r,B('#7a0f22'));
  circ(0,r*.1,r*.8,B('#1a0b26'));circ(0,-r*.35,r*.55,B('#efe6ee'));
  ctx.fillStyle=B('#12081f');ctx.beginPath();ctx.arc(0,-r*.5,r*.58,Math.PI,TAU);ctx.fill();
  circ(-r*.2,-r*.3,3,'#ff1a3a');circ(r*.2,-r*.3,3,'#ff1a3a');ctx.fillStyle='#fff';ctx.fillRect(-r*.15,-r*.1,4,8);ctx.fillRect(r*.15-4,-r*.1,4,8)}
 ctx.restore()}

// Sprite 2D de 8 direções (arquivos enviados). Existe 1 quadro por direção: o "andar" é simulado
// com bob e inclinação até haver spritesheets de corrida/ataque/dano/morte.
const DIRS=['east','south-east','south','south-west','west','north-west','north','north-east'];
function drawPlayer(x,y){
 if(P.inv>0&&Math.floor(t*20)%2)return; // pisca ao tomar dano
 const dn=DIRS[((Math.round(P.face/(TAU/8))%8)+8)%8],im=(!P.mv&&ASSETS.get('idle-'+dn))||ASSETS.get(dn); // parado = sprite idle; andando = sprite de corrida
 const WK={east:['east',0],west:['east',1],north:['north',0],'north-east':['north-east',0],'north-west':['north-east',1],south:['south',0],'south-east':['south-east',0],'south-west':['south-west',0]}[dn];
 const fr=P.mv&&WK?ASSETS.get('walk-'+WK[0]+'-'+(Math.floor(P.walk*.9)%6)):null; // quadro atual da caminhada (~9 fps)
 ctx.save();ctx.translate(x,y);
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,13,12,4,0,0,TAU);ctx.fill();
 if(fr){ctx.imageSmoothingEnabled=false;if(WK[1])ctx.scale(-1,1);ctx.drawImage(fr,-48,-63,96,96)} // pivô fixo nos pés: sem saltos entre quadros
 else if(im){const s=60,b=P.mv?Math.abs(Math.sin(P.walk*.5))*4:Math.sin(t*2);ctx.imageSmoothingEnabled=false;ctx.rotate(P.mv?Math.sin(P.walk*.5)*.07:0);ctx.drawImage(im,-s/2,14-s-b,s,s)}
 else{circ(0,6,11,'#ff7a1a');circ(0,-7,9,'#f6c9a0')} // fallback se o sprite não carregar
 ctx.restore()}

function drawGem(g,x,y){
 const ik=g.orb?'orb':g.heal?'heal':g.candy?'candy':'xp';if(ASSETS.get('icon-'+ik)){drawIcon(ik,'',x,y-4+Math.sin(t*3+(g.ph||0))*2,22);return} // ícone em imagem, se existir

 if(g.orb){const b=Math.sin(t*3+g.ph)*3;circ(x,y-6+b,11,'rgba(179,107,255,.3)');circ(x,y-6+b,7,'#b36bff');circ(x-2,y-9+b,2,'#fff');return}
 if(g.heal){ctx.font='18px serif';ctx.textAlign='center';ctx.fillText('🎃',x,y+6);return}
 if(g.candy){const c=g.candy>=10?'#ffd23f':g.candy>=4?'#4fd8ff':'#ff5fa2',b=Math.sin(t*4+g.ph)*2;candyIcon(x,y-4+b,c);if(Math.sin(t*6+g.ph)>.8)circ(x+5,y-10+b,1.5,'#fff');return}
 tri(x,y-6,x+4,y,x,y+6,'#8cff5a');tri(x,y-6,x-4,y,x,y+6,'#5fd13a')} // XP: cristal verde (doce = moeda, XP = cristal)

function render(){
 const shk=SAVE.d.set.shake?shake:0,sx=shk>0?R(-1,1)*shk*10:0,sy=shk>0?R(-1,1)*shk*10:0,cx=cameraStart(P.x,W,LX,sx),cy=cameraStart(P.y,H,LY,sy);
 const X=o=>o.x-cx,Y=o=>o.y-cy;
 glows=[];ctx.globalCompositeOperation='source-over';
 drawGround(cx,cy);fog();drawTraps(X,Y);if(DEVOB)drawObst(X,Y);
 // fora do mapa: escuridão total + cerca nas bordas
 ctx.fillStyle='#050209';ctx.beginPath();ctx.rect(-50,-50,W+100,H+100);ctx.rect(-LX-cx,-LY-cy,LX*2,LY*2);ctx.fill('evenodd');
 ctx.strokeStyle='#6b4a9a';ctx.lineWidth=5;ctx.strokeRect(-LX-cx,-LY-cy,LX*2,LY*2);
 if(!PH.bg){ctx.fillStyle='#3a2658'; // cerca de borda só nas fases procedurais
  const post=(px,py)=>{const x=px-cx,y=py-cy;if(x>-20&&x<W+20&&y>-20&&y<H+20)ctx.fillRect(x-4,y-14,8,28)};
  for(let k=-LX;k<=LX;k+=60){post(k,-LY);post(k,LY)}for(let k=-LY;k<=LY;k+=60){post(-LX,k);post(LX,k)}}
 for(const e of enemies){const x=X(e),y=Y(e);if(x>-90&&x<W+90&&y>-90&&y<H+90){drawEnemy(e,x,y);
  if(e.st==='warn'){ctx.strokeStyle='rgba(255,60,60,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,e.r*1.6*(1+.2*Math.sin(t*20)),0,TAU);ctx.stroke();txt('!',x,y-e.r*2.2,'bold 20px Georgia','#ff5a5a','center')} // aviso de habilidade
  if(!e.boss&&(e.elite||e.hp<e.mhp)){const w=e.r*2,by=y-e.r*2.5;ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(x-w/2-1,by-1,w+2,6);ctx.fillStyle=e.elite?'#ffd23f':'#ff5a5a';ctx.fillRect(x-w/2,by,w*Math.max(0,e.hp)/e.mhp,4)}}} // barra de vida (elites sempre; os demais após levar dano)
 drawPlayer(X(P),Y(P));
 if(P.root>0){const px=X(P),py=Y(P);ctx.strokeStyle='rgba(138,90,42,.9)';ctx.lineWidth=3;for(let k=0;k<6;k++){const an=k*1.05+t;ctx.beginPath();ctx.moveTo(px+Math.cos(an)*14,py+12+Math.sin(an)*4);ctx.lineTo(px+Math.cos(an)*24,py+6+Math.sin(an)*8);ctx.stroke()}} // preso
 // iluminação: escuridão com "buraco" de luz em volta do jogador
 const g=ctx.createRadialGradient(W/2+sx,H/2+sy,60,W/2+sx,H/2+sy,Math.max(W,H)*.6);
 g.addColorStop(0,'rgba(10,4,24,0)');const dk=PH.bg?.55:1; // arte já é escura: sombra mais leve
 g.addColorStop(.5,`rgba(10,4,24,${.5*dk})`);g.addColorStop(1,`rgba(6,2,16,${.9*dk})`);
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 // brilho aditivo de lampiões, abóboras e do próprio jogador
 ctx.globalCompositeOperation='lighter';
 glows.push({x:P.x-cx,y:P.y-cy,r:200,c:'255,170,80',a:.12});
 for(const l of glows){const gx=l.x,gy=l.y,gr=ctx.createRadialGradient(gx,gy,0,gx,gy,l.r);
  gr.addColorStop(0,`rgba(${l.c},${l.a*(.85+.15*Math.sin(t*10+l.x))})`);gr.addColorStop(1,`rgba(${l.c},0)`);ctx.fillStyle=gr;ctx.fillRect(gx-l.r,gy-l.r,l.r*2,l.r*2)}
 // poças de água benta
 for(const p of pools){const a=Math.min(1,p.life/.6),x=X(p),y=Y(p),gr=ctx.createRadialGradient(x,y,0,x,y,p.r);
  gr.addColorStop(0,`rgba(90,190,255,${.4*a})`);gr.addColorStop(1,`rgba(60,120,255,${.1*a})`);
  const holyAge=Math.max(0,p.max-p.life),holyFrame=Math.floor(holyAge*8)%4;
  const holy=drawAttackFrame('atk-holy-',4,holyFrame,x,y,p.r*2,p.r*2,0,a);
  if(!holy){ctx.fillStyle=gr;circ(x,y,p.r,gr);const pulse=.72+.28*Math.max(0,1-p.tick/.4);ctx.strokeStyle=`rgba(180,230,255,${.6*a*pulse})`;ctx.lineWidth=2;ctx.setLineDash([5,3]);ctx.beginPath();ctx.arc(x,y,p.r*(.96+.04*Math.sin(t*18)),0,TAU);ctx.stroke();ctx.setLineDash([])}
 }
 ctx.globalCompositeOperation='source-over';
 drawStructs(X,Y);for(const q of gems)drawGem(q,X(q),Y(q));
 // feixe da lanterna (pisca em "strobe")
 ctx.globalCompositeOperation='lighter';
 for(const b of beams){const fl=Math.floor(t*30)%2?.75:.3,x=X(P),y=Y(P),gr=ctx.createRadialGradient(x,y,0,x,y,b.len);
  gr.addColorStop(0,`rgba(255,250,200,${fl})`);gr.addColorStop(1,'rgba(255,240,150,0)');
  const cone=ASSETS.get('atk-light-cone');
  if(cone){ctx.save();ctx.translate(x,y);ctx.rotate(b.a);ctx.imageSmoothingEnabled=false;ctx.globalAlpha=fl;ctx.drawImage(cone,-b.len*.18,-b.len*.18,b.len*1.25,b.len*.36);ctx.restore();
   const tipX=x+Math.cos(b.a)*b.len,tipY=y+Math.sin(b.a)*b.len,flash=ASSETS.get('atk-light-flash');
    if(flash&&fl>.5){ctx.imageSmoothingEnabled=false;ctx.globalAlpha=fl;ctx.drawImage(flash,tipX-16,tipY-16,32,32)}
    circ(tipX,tipY,fl>.5?5:2.5,'rgba(255,255,220,.95)')
  }else{ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,b.len,b.a-b.half,b.a+b.half);ctx.fill()}
 }
 ctx.globalCompositeOperation='source-over';
 // arcos do chicote
 for(const f of fx){const a=f.life/f.max,x=f.x-cx,y=f.y-cy;
  if(f.k==='boom'){const prefix=f.style==='box'?'atk-box-boom-':'atk-mine-boom-',frames=6,frame=Math.min(frames-1,Math.floor((1-a)*frames));
   drawAttackFrame(prefix,frames,frame,x,y,f.r*1.25,f.r*1.25,0,a);
   ctx.save();ctx.strokeStyle=`rgba(255,230,170,${a*.9})`;ctx.lineWidth=2+5*a;ctx.beginPath();ctx.arc(x,y,f.r*(1-a)*.3+f.r*(1-a),0,TAU);ctx.stroke();ctx.restore();continue}
  if(f.k==='whip'||!f.k){const frame=Math.max(0,Math.min(4,Math.floor((1-a)*5)));
   if(!drawAttackFrame('atk-whip-',5,frame,x,y,96,96,f.a,a)){ctx.strokeStyle=`rgba(190,150,255,${a})`;ctx.lineWidth=(f.rear?3:4)+12*a;ctx.beginPath();ctx.arc(x,y,f.r*.9,f.a-.85,f.a+.85);ctx.stroke();
    ctx.strokeStyle=`rgba(255,255,255,${a})`;ctx.lineWidth=f.rear?2:3;ctx.beginPath();ctx.arc(x,y,f.r*.9,f.a-.85,f.a+.85);ctx.stroke()}
   if(a>.72){const tipX=x+Math.cos(f.a)*f.r*.9,tipY=y+Math.sin(f.a)*f.r*.9;ctx.fillStyle=`rgba(255,255,220,${a})`;circ(tipX,tipY,f.rear?4:5,'rgba(255,255,220,'+a+')')}
  }}
 // onda telecinética
 for(const r of rings){const a=1-r.r/r.max,x=X(r),y=Y(r);
  const frame=Math.floor((r.r/r.max)*8)%8;
  if(!drawAttackFrame('atk-tele-',8,frame,x,y,r.r*2,r.r*2,0,a)){ctx.strokeStyle=`rgba(255,90,160,${a})`;ctx.lineWidth=10*a+2;ctx.beginPath();ctx.arc(x,y,r.r,0,TAU);ctx.stroke();
   ctx.fillStyle=`rgba(255,90,160,${a*.12})`;ctx.fill()}
  ctx.save();ctx.strokeStyle=`rgba(255,200,220,${a*.7})`;ctx.lineWidth=1.5;
  for(let i=0;i<16;i++){const an=i*TAU/16,len=r.r*(.88+.12*Math.sin(i*2+t*8));ctx.beginPath();ctx.moveTo(x+Math.cos(an)*len,y+Math.sin(an)*len);ctx.lineTo(x+Math.cos(an)*(len+8+6*a),y+Math.sin(an)*(len+8+6*a));ctx.stroke()}ctx.restore();
 }
 // cruz e sino
 for(const p of projs){const x=X(p),y=Y(p);
  if(p.k==='cross'){const frame=Math.floor(p.rot*8/TAU)%8,dx=P.x-p.x,dy=P.y-p.y,returning=(dx*p.vx+dy*p.vy)<0;
   if(returning){for(let i=1;i<=2;i++)drawAttackFrame('atk-cross-',8,frame,x-p.vx*.018*i,y-p.vy*.018*i,38+i*5,38+i*5,p.rot,.22)}
   if(!drawAttackFrame('atk-cross-',8,frame,x,y,32,32,p.rot)){ctx.save();ctx.translate(x,y);ctx.rotate(p.rot);ctx.fillStyle='#f3e9d2';ctx.shadowColor='#fff';ctx.shadowBlur=12;ctx.fillRect(-3,-14,6,28);ctx.fillRect(-9,-8,18,6);ctx.restore()}}
  else if(p.k==='bul'){const bullet=ASSETS.get('atk-bullet');if(bullet){ctx.imageSmoothingEnabled=false;ctx.drawImage(bullet,x-8,y-8,16,16)}else{circ(x,y,7,'rgba(255,226,122,.3)');circ(x,y,4,'#ffe27a')}}
  else{const a=Math.min(1,p.life*2),frame=Math.floor((1.3-p.life)*8)%4;
   if(!drawAttackFrame('atk-bell-',4,frame,x,y,32,32,p.a,a)){ctx.strokeStyle=`rgba(255,230,120,${a})`;ctx.lineWidth=4;
    for(let i=0;i<2;i++){ctx.beginPath();ctx.arc(x-Math.cos(p.a)*p.r*(1+i*.4),y-Math.sin(p.a)*p.r*(1+i*.4),p.r*(1+i*.4),p.a-.7,p.a+.7);ctx.stroke()}}}}
 for(const b of eb){const x=X(b),y=Y(b),sprite=b.sprite&&ASSETS.get(b.sprite);
  if(b.power){ctx.save();ctx.globalAlpha=.22;circ(x,y,b.r+12,b.c);ctx.globalAlpha=.9;ctx.strokeStyle=b.c;ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,b.r+5,0,TAU);ctx.stroke();circ(x,y,b.r*.38,'#fff');ctx.restore()}
  else if(!sprite){circ(x,y,b.r+3,'rgba(255,255,255,.25)');circ(x,y,b.r,b.c)}
  if(sprite){const w=sprite.naturalWidth||sprite.width,h=sprite.naturalHeight||sprite.height,scale=(b.spriteSize||b.r*3)/Math.max(w,h);
   ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(b.vy,b.vx));ctx.imageSmoothingEnabled=false;ctx.drawImage(sprite,-w*scale/2,-h*scale/2,w*scale,h*scale);ctx.restore()}}
 for(const p of parts){ctx.globalAlpha=Math.max(0,p.l/p.m);circ(X(p),Y(p),p.s,p.c)}
 ctx.globalAlpha=1;
 for(const f of ftx){ctx.globalAlpha=Math.min(1,f.l/f.m*1.8);txt(String(f.s),X(f),Y(f),`bold ${f.big?19:13}px Georgia`,f.c,'center')}ctx.globalAlpha=1;
 hud();
}
function cameraStart(target,view,halfExtent,shakeOffset=0){
 const span=halfExtent*2;
 if(view>=span)return -halfExtent+(span-view)/2;
 return Math.max(-halfExtent,Math.min(halfExtent-view,target-view/2+shakeOffset))
}

// ---------- legibilidade: textos flutuantes, HUD extra, painel de atributos e ajuda ----------
// ---------- configurações (salvas no localStorage; não somem ao morrer nem ao reiniciar o progresso) ----------
function applySettings(){const c=SAVE.d.set;BAL.diff=c.diff;SFXon=!c.mute;if(MG)MG.gain.value=.9*c.vol;if(typeof GameMusic!=='undefined'){GameMusic.setMuted(c.mute);GameMusic.setVolume(c.vol)}const m=document.getElementById('mu');if(m)m.textContent=SFXon?'🔊':'🔇'}
function setOpt(k,v,back,quiet){SAVE.d.set[k]=v;applySettings();SAVE.save();if(!quiet)settingsScreen(back)}
function settingsScreen(back){const c=SAVE.d.set,tg=(k,v,l)=>`<button class="opt2${v?' sel':''}" onclick="setOpt('${k}',${!v},'${back}')">${v?'Ligado':'Desligado'}</button>`,
 df=(v,l)=>`<button class="opt2${c.diff===v?' sel':''}" onclick="setOpt('diff',${v},'${back}')">${l}</button>`;
 ov(`<div class="panel"><h2>Configurações</h2><div class="opts">
 <div class="row"><span>Som</span>${tg('mute',!c.mute)}</div>
 <div class="row"><span>Volume geral</span><input type="range" min="0" max="100" value="${Math.round(c.vol*100)}" oninput="setOpt('vol',this.value/100,'${back}',1)"></div>
 <div class="row"><span>Tremor de tela</span>${tg('shake',c.shake)}</div>
 <div class="row"><span>Números de dano</span>${tg('nums',c.nums)}</div>
 <div class="row"><span>Flash vermelho ao levar dano</span>${tg('flash',c.flash)}</div>
 <div class="row"><span>Dificuldade</span><span>${df(.85,'Fácil')}${df(1,'Normal')}${df(1.2,'Difícil')}</span></div>
 </div> <p class="sm">A dificuldade vale para os monstros que aparecerem a partir de agora.</p><button class="go" onclick="${back}">Voltar</button></div>`);if(back==='menu()'){OV.classList.add('is-menu');if(window.MenuVortex)window.MenuVortex.show(true)}}
function ftxt(x,y,s,c='#fff',big=0){if(SAVE.d.set.nums&&ftx.length<70)ftx.push({x,y,s,c,l:.8,m:.8,big})}
function hudExtra(){
 if(P.inv>.3&&SAVE.d.set.flash){ctx.fillStyle=`rgba(200,20,40,${(P.inv-.3)*.45})`;ctx.fillRect(0,0,W,H)} // flash vermelho ao tomar dano
 if(P.hp<P.max*.3){ctx.strokeStyle=`rgba(255,40,60,${.3+.3*Math.sin(t*8)})`;ctx.lineWidth=6;ctx.strokeRect(3,3,W-6,H-6)} // alerta de vida baixa
 if(!bossOn){const bw=130,pw=(t%BAL.waveLen)/BAL.waveLen;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(W/2-bw/2,50,bw,5);ctx.fillStyle='#ff7a1a';ctx.fillRect(W/2-bw/2,50,bw*pw,5)} // progresso da onda
 const ac=activeCombos().map(a=>a.c.n),tm=Object.keys(P.tmp).map(id=>{const it=ITEMS.find(x=>x.id===id);return it?it.n+(P.tmp[id]>1?' x'+P.tmp[id]:''):id});
 if(ac.length)txt('Sinergias: '+ac.join(', '),12,96,'12px Georgia','#ffd23f');
 if(tm.length)txt('Esfera (até o fim da fase): '+tm.join(', '),12,ac.length?112:96,'12px Georgia','#b36bff')}
function pausePanel(){
 const ks=['dmgPct','melee','ranged','elemental','engineering','attackSpeed','crit','range','armor','dodge','speed','luck','harvest','lifeSteal','hpRegen','pickup','xpGain'];
 const rows=ks.map(k=>{const n=STAT_NAMES[k],pct=n[0]==='%';return `<div><span>${n.replace(/^% de |^% /,'')}</span><b>${Math.round(ST[k]*10)/10}${pct?'%':''}</b></div>`}).join('');
 const ws=Object.keys(P.w).map(k=>`<div><span>${icon('w-'+k,WP[k].i,20)} ${WP[k].n}, nível ${P.w[k].l}</span><b>dano ${Math.round(wd(k,P.w[k].l)*10)/10}</b></div>`).join('');
 const own=ITEMS.map(i=>({i,n:(SAVE.d.inv[i.id]||0),tmp:P.tmp[i.id]||0})).filter(o=>o.n||o.tmp).map(o=>`<div><span>${o.i.n}${o.tmp?' (Esfera)':''}</span><b>x${o.n+o.tmp}</b></div>`).join('');
 const cb=activeCombos().map(a=>`<div><span>${a.c.n} (${a.n} de ${a.c.tag})</span><b>${fxText(a.fx)}</b></div>`).join('');
 ov(`<div class="panel shop"><h2>Pausado</h2><p class="sm">Vida ${Math.ceil(P.hp)} de ${P.max}. Fase ${SAVE.d.phase+1}, onda ${Math.min(curWave,10)}.</p>
 <h3>Armas (dano por golpe)</h3><div class="grid">${ws}</div>
 <h3>Atributos</h3><div class="grid">${rows}</div>
 ${own?`<h3>Itens da run</h3><div class="grid">${own}</div>`:''}${cb?`<h3>Sinergias ativas</h3><div class="grid">${cb}</div>`:''}
 <br><button class="go" onclick="togglePause()">Continuar</button><br><button class="opt2" onclick="helpScreen(true)">Como jogar</button> <button class="opt2" onclick="settingsScreen('pausePanel()')">Configurações</button></div>`)}
function helpScreen(fromPause){ov(`<div class="panel"><h2>Como jogar</h2>
 <p><b>Objetivo:</b> sobreviva 10 ondas de 60 segundos em cada região, derrote o chefão e vá ao Doceiro. São 5 regiões; a última tem o Verdadeiro Drácula.</p>
 <p><b>Controles:</b> W A S D ou setas (ou arraste o dedo no celular). Os ataques são automáticos. P ou o botão de pausa abre este painel.</p>
 <div class="grid" style="text-align:left"><div><span>Cristal verde</span><b>XP: sobe de nível</b></div><div><span>Doce embrulhado</span><b>moeda da loja</b></div><div><span>Esfera roxa</span><b>poder emprestado</b></div><div><span>Abóbora</span><b>cura</b></div></div>
 <p><b>Level-up (XP):</b> escolha armas e atributos. Eles valem só até o fim da fase.</p>
 <p><b>Doceiro (entre fases):</b> compre itens com doces. Eles valem pela run inteira. A loja vende cerca de 60% do que você desbloqueou.</p>
 <p><b>Morreu?</b> A run acaba e você vai ao Lobby: lá os doces viram desbloqueios permanentes de novos itens e poderes.</p>
 <p><b>Atributos:</b> armadura reduz dano (15/(15+armadura)), esquiva evita golpes (máx. 60%), sorte melhora raridade e doces, engenharia fortalece torres, minas e caixas, elemental causa queimadura e lentidão, colheita rende doces no fim de cada onda.</p>
 <button class="go" onclick="${fromPause?'pausePanel()':'menu()'}">Voltar</button></div>`);if(!fromPause){OV.classList.add('is-menu');if(window.MenuVortex)window.MenuVortex.show(true)}}
/* ===================== ARMADILHAS DAS FASES =====================
   Toda armadilha mostra um AVISO (contorno vermelho tracejado, "!" e preenchimento crescente) antes de causar dano.
   kind: zone (área que repete aviso > ativa > pausa), roots (zona que prende), spikes (espinhos), blast (aviso e explosão única),
         balloon (balão: pavio ao chegar perto, explode e fere também os monstros), knife (linha de facas).
   Quais aparecem em cada fase: PHASES[i].traps. Quantidade simultânea = round(cfg.trapDensity * 20). */
const TRAPDEF={
 confetti:{n:'Confete tóxico',kind:'zone',r:70,warn:1.2,act:2.6,cd:[3,5],dmg:5,col:'#c8ff3a'},
 poison:{n:'Poça de veneno',kind:'zone',r:75,warn:1.3,act:3.2,cd:[3,5],dmg:5,col:'#7dff5a'},
 energy:{n:'Energia vermelha',kind:'zone',r:80,warn:1.1,act:2.6,cd:[2.5,4],dmg:7,col:'#ff3a5a'},
 roots:{n:'Raízes que prendem',kind:'roots',r:68,warn:1.2,act:2.4,cd:[3,5],dmg:3,col:'#8a5a2a'},
 spikes:{n:'Espinhos no chão',kind:'spikes',r:34,warn:1.0,act:.7,cd:[2.5,4],dmg:11,col:'#cfd3e6'},
 blast:{n:'Explosão',kind:'blast',r:80,warn:1.3,dmg:12,col:'#ff7a1a'},
 log:{n:'Tronco que cai',kind:'blast',r:70,warn:1.3,dmg:13,col:'#8a5a2a'},
 balloon:{n:'Balão explosivo',kind:'balloon',r:90,warn:.9,trig:55,dmg:13,col:'#ff5fa2'},
 knife:{n:'Facas arremessadas',kind:'knife',warn:1.0,len:620,w:24,dmg:9,col:'#e8e8f0'}};
const trapDmg=b=>b*dmgMul(scaleW())*PH.cfg.enemyDamageMultiplier*(1+ST.eDmg/100);
function addTrap(type,x,y,o={}){const d=TRAPDEF[type],k=d.kind;
 traps.push({type,k,x,y,r:o.r||d.r||0,warn:o.warn||d.warn,st:k==='balloon'?'idle':'warn',tm:0,cdn:0,hit:0,first:0,ang:o.ang||0,sys:o.sys||0,life:o.life||(k==='blast'||k==='knife'?8:k==='balloon'?40:28)})}
function spawnTrap(){const list=PH.traps;if(!list||!list.length)return;const type=list[RI(0,list.length-1)];
 for(let n=0;n<8;n++){const a=R(0,TAU),dd=R(130,520),x=Math.max(-LX+60,Math.min(LX-60,P.x+Math.cos(a)*dd)),y=Math.max(-LY+60,Math.min(LY-60,P.y+Math.sin(a)*dd));
  if(OB.some(o=>pushOut(o,x,y,34)))continue; // não nasce dentro de obstáculo
  if(TRAPDEF[type].kind==='knife'){const an=R(0,TAU);addTrap(type,x-Math.cos(an)*310,y-Math.sin(an)*310,{ang:an})}else addTrap(type,x,y);return}}
function trapBoom(a){const d=TRAPDEF[a.type];burst(a.x,a.y,d.col,18,260);burst(a.x,a.y,'#fff',8,200);shake=Math.max(shake,.2);sfx('hit');
 if(P.inv<=0&&dist2(a,P)<(a.r+10)**2)hitPlayer(trapDmg(d.dmg));
 for(const e of enemies){if(e.dead||e.boss)continue;const dx=e.x-a.x,dy=e.y-a.y,dd=Math.hypot(dx,dy)||1;if(dd<a.r+e.r)hurt(e,Math.max(20,e.mhp*.15),dx/dd*220,dy/dd*220)}} // também fere monstros: dá para atraí-los
function fireKnives(a){const d=TRAPDEF[a.type],dx=Math.cos(a.ang),dy=Math.sin(a.ang);sfx('dash');
 for(let i=0;i<5;i++)eb.push({x:a.x-dx*i*70,y:a.y-dy*i*70,vx:dx*420,vy:dy*420,dm:trapDmg(d.dmg),life:1.9,r:5,c:'#e8e8f0'})}
function updateTraps(dt){
 trapT-=dt;if(t>60&&!bossOn&&trapT<=0&&traps.filter(a=>!a.sys).length<Math.max(1,Math.round(PH.cfg.trapDensity*20*Math.min(1,waveNum()/6)))){ // começam após 1 min e aumentam até a onda 6
  trapT=R(2.5,4.5);spawnTrap()}
 for(const a of traps){a.life-=dt;a.tm+=dt;const d=TRAPDEF[a.type];
  if(a.k==='balloon'){if(a.st==='idle'){if(dist2(a,P)<d.trig*d.trig||enemies.some(e=>!e.dead&&dist2(a,e)<(d.trig+e.r)**2)){a.st='warn';a.tm=0}}else if(a.tm>=a.warn){trapBoom(a);a.life=0}}
  else if(a.k==='blast'){if(a.tm>=a.warn){trapBoom(a);a.life=0}}
  else if(a.k==='knife'){if(a.tm>=a.warn){fireKnives(a);a.life=0}}
  else{
   if(a.st==='warn'&&a.tm>=a.warn){a.st='act';a.tm=0;a.hit=0;a.first=1}
   else if(a.st==='act'&&a.tm>=d.act){a.st='idle';a.tm=0;a.cdn=R(d.cd[0],d.cd[1])}
   else if(a.st==='idle'&&a.tm>=a.cdn){a.st='warn';a.tm=0}
   if(a.st==='act'&&dist2(a,P)<(a.r+8)**2){
    if(a.k==='roots')P.root=Math.max(P.root||0,.5); // prende: velocidade x0,25 enquanto estiver dentro
    if(P.inv<=0){if(a.k==='spikes'){if(a.first){a.first=0;hitPlayer(trapDmg(d.dmg))}}else{a.hit-=dt;if(a.hit<=0){a.hit=.5;hitPlayer(trapDmg(d.dmg))}}}}}}
 traps=traps.filter(a=>a.life>0)}
function warnRing(x,y,r,p){ctx.save();ctx.setLineDash([8,6]);ctx.strokeStyle=`rgba(255,70,70,${.55+.35*Math.sin(p*30)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle=`rgba(255,60,40,${.08+.22*p})`;ctx.beginPath();ctx.arc(x,y,r*p,0,TAU);ctx.fill();ctx.restore();txt('!',x,y+7,'bold 22px Georgia','#ff6a5a','center')}
function drawTraps(X,Y){for(const a of traps){const x=X(a),y=Y(a);if(x<-250||x>W+250||y<-250||y>H+250)continue;const d=TRAPDEF[a.type],p=Math.min(1,a.tm/a.warn);
  if(a.k==='knife'){const dx=Math.cos(a.ang),dy=Math.sin(a.ang);ctx.strokeStyle=`rgba(255,80,60,${.25+.4*Math.abs(Math.sin(a.tm*12))})`;ctx.lineWidth=d.w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx*d.len,y+dy*d.len);ctx.stroke();continue}
  if(a.k==='balloon'){const by=y-26+Math.sin(t*2+a.x)*3;ctx.strokeStyle='rgba(243,233,210,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,by+14);ctx.stroke();
   ctx.fillStyle=a.st==='warn'&&Math.floor(t*14)%2?'#fff':d.col;ctx.beginPath();ctx.ellipse(x,by,11,14,0,0,TAU);ctx.fill();if(a.st==='warn')warnRing(x,y,a.r,p);continue}
  if(a.k==='blast'||a.st==='warn'){warnRing(x,y,a.r,p);continue}
  if(a.st==='idle'){ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,a.r,0,TAU);ctx.stroke();continue}
  if(a.k==='spikes'){for(let k=0;k<5;k++){const ox=(k%3-1)*a.r*.55+(k>2?a.r*.27:0),oy=(k>2?1:-1)*a.r*.3;ctx.fillStyle=d.col;ctx.beginPath();ctx.moveTo(x+ox-6,y+oy+8);ctx.lineTo(x+ox,y+oy-12);ctx.lineTo(x+ox+6,y+oy+8);ctx.fill()}}
  else if(a.k==='roots'){ctx.strokeStyle=d.col;ctx.lineWidth=4;for(let k=0;k<8;k++){const an=k*.785+Math.sin(t*3+k)*.2;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(an+.5)*a.r*.6,y+Math.sin(an+.5)*a.r*.6,x+Math.cos(an)*a.r,y+Math.sin(an)*a.r);ctx.stroke()}}
  else{const g=ctx.createRadialGradient(x,y,0,x,y,a.r);g.addColorStop(0,d.col+'aa');g.addColorStop(1,d.col+'22');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,a.r,0,TAU);ctx.fill();
   for(let k=0;k<9;k++){const an=k*.7+t*1.5,rr=(k%4+1)*a.r/5;ctx.fillStyle=k%2?'#fff':d.col;ctx.fillRect(x+Math.cos(an)*rr,y+Math.sin(an)*rr-((t*40+k*9)%14),4,4)}}}}

/* ===================== HABILIDADES DOS INIMIGOS =====================
   Todas começam com um aviso (círculo vermelho e "!" sobre o inimigo) e têm recarga. Elites recarregam 25% mais rápido.
   Palhaço: investida (ou, em 1 de cada 4, joga uma bomba que vira armadilha 'blast'). Vampiro: investida rápida; 30% curam ao atacar.
   Múmia: bandagem que prende. Bruxa: poça de veneno e invoca morcegos (além do tiro). Lobisomem: salto. */
const sysTraps=()=>traps.filter(a=>a.sys).length; // limite de armadilhas criadas por inimigos (6 ao mesmo tempo)
function startWarn(e,kind,wt,o){e.st='warn';e.wk=kind;e.wT=wt;e.wo=o}
function abil(e,dt,dx,dy,d){if(e.sk===undefined)e.sk=!!e.elite||Math.random()<BAL.abilChance;if(!e.sk)return;const K=e.k,f=(e.elite?.75:1)*(1+Math.max(0,5-waveNum())*.25); // nas ondas iniciais as habilidades recarregam mais devagar (até 2x na onda 1)
 e.ac=(e.ac===undefined?R(2,6):e.ac)-dt;
 if(K==='witch'){e.ac2=(e.ac2===undefined?R(6,12):e.ac2)-dt;if(e.ac2<=0&&enemies.filter(x=>x.k==='bat').length<8){e.ac2=14*f;for(let i=0;i<2;i++)spawn('bat',e.x+R(-30,30),e.y+R(-30,30));burst(e.x,e.y,'#6fd13b',10,120)}}
 if(e.st==='warn'){e.wT-=dt;if(e.wT<=0){const o=e.wo;
   if(e.wk==='dash'){e.ux=dx/d;e.uy=dy/d;e.st='dash';e.dT=o.dur;e.dv=o.mult;burst(e.x,e.y,e.c,6,120)}
   else{e.st=null;if(e.wk==='band'&&d<150){P.root=1.3;ftxt(P.x,P.y-34,'Preso!','#d9c79a',1);burst(P.x,P.y,'#d9c79a',10,120)}}}return}
 if(e.st==='dash'){e.dT-=dt;if(Math.random()<.5)burst(e.x,e.y,e.c,1,60);if(e.dT<=0)e.st=null;return}
 if(e.ac>0||e.stun>0)return;
 if(K==='clown'){if(e.role==='thrower'){if(d<420&&sysTraps()<6){addTrap('blast',P.x,P.y,{r:55,warn:1.1,life:3,sys:1});e.ac=11*f}else e.ac=1.5}else if(d>110&&d<340){startWarn(e,'dash',.5,{dur:.4,mult:3.4});e.ac=10*f}}
 else if(K==='vamp'){if(d>120&&d<360){startWarn(e,'dash',.45,{dur:.28,mult:4.2});e.ac=9*f}}
 else if(K==='wolf'){if(d>160&&d<400){startWarn(e,'dash',.5,{dur:.35,mult:5});e.ac=8*f}}
 else if(K==='mummy'){if(d<115){startWarn(e,'band',.6);e.ac=12*f}}
 else if(K==='witch'){if(d<500&&sysTraps()<6){addTrap('poison',P.x,P.y,{warn:1.2,life:9,sys:1});e.ac=13*f}else e.ac=1.5}}
function hud(){hudExtra();
 // barra de XP
 ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,W,10);ctx.fillStyle='#8cff5a';ctx.fillRect(0,0,W*P.xp/P.next,10);
 // vida
 const bw=Math.min(190,W*.4);ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(12,20,bw,18);ctx.fillStyle='#c4162a';ctx.fillRect(12,20,bw*Math.max(0,P.hp)/P.max,18);
 ctx.strokeStyle='#f3e9d2';ctx.lineWidth=1.5;ctx.strokeRect(12,20,bw,18);
 txt(`${Math.ceil(Math.max(0,P.hp))}/${P.max}`,12+bw/2,34,'bold 13px Georgia','#fff','center');
 txt('Nível '+P.lvl,12,58,'bold 16px Georgia','#8cff5a');
 txt('Abates: '+kills,W-12,34,'bold 16px Georgia','#f3e9d2','right');
 txt(SAVE.d.candy,W-34,62,'bold 18px Georgia','#ffd23f','right');candyIcon(W-18,56,'#ff5fa2'); // doces (moeda)
 txt('Fase '+(SAVE.d.phase+1)+' - Onda '+Math.min(curWave,Math.floor(PH.cfg.duration/BAL.waveLen))+': '+PH.name,12,78,'13px Georgia','#b9a3dc');
 // cronômetro regressivo
 txt(fmt(Math.max(0,PH.cfg.duration-t)),W/2,44,'34px Creepster, Georgia','#ff7a1a','center');
 // barra do chefão
 if(boss){const w=Math.min(520,W-40),x=(W-w)/2;ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(x,56,w,14);ctx.fillStyle='#c4162a';ctx.fillRect(x,56,w*Math.max(0,boss.hp)/boss.mhp,14);
  ctx.strokeStyle='#f3e9d2';ctx.strokeRect(x,56,w,14);txt(boss.nm,W/2,92,'22px Creepster, Georgia','#f3e9d2','center')}
 // armas equipadas
 let i=0;for(const k in P.w){const x=12+i*44,y=H-52;ctx.fillStyle='rgba(20,8,36,.8)';ctx.fillRect(x,y,38,38);ctx.strokeStyle='#5b3a8a';ctx.lineWidth=2;ctx.strokeRect(x,y,38,38);
  ctx.fillStyle='#fff';drawIcon('w-'+k,WP[k].i,x+19,y+19,24);txt(P.w[k].l,x+32,y+34,'bold 12px Georgia','#ffd23f','center');i++}
 if(state==='bossintro'&&boss){ctx.fillStyle='#000';ctx.fillRect(0,0,W,H*.14);ctx.fillRect(0,H*.86,W,H*.14);txt(boss.nm,W/2,H*.5,'48px Creepster, Georgia','#ff4d6d','center')}
 if(banner.t>0){ctx.globalAlpha=Math.min(1,banner.t);txt(banner.txt,W/2,H*.28,'clamp(40px,7vw,60px) Creepster, Georgia'.replace('clamp(40px,7vw,60px)',Math.min(60,W/10)+'px'),'#ff7a1a','center');ctx.globalAlpha=1}
}
