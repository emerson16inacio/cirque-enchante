// ===== 02_config_fases.js: TITLE, CFG, PHASES (as 5 regiões) e colisão com o cenário =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================================================================
   ARQUITETURA (Fase A). Continua 1 único HTML, mas dividido em módulos lógicos:
   CFG/PHASES (balanceamento) · SAVE (localStorage) · ASSETS (sprites) · ITEMS/Loja (economia)
   · FSM (estados) · núcleo de combate (mais abaixo, preservado do projeto original)
   =================================================================== */
// [config] valores de doces e preços ficam aqui para facilitar o balanceamento
const TITLE='Cirque Enchanté'; // nome do jogo: troque aqui (aparece no menu e na aba)
const STARTER_WEAPON='light'; // chave da arma equipada no início de uma run
const CFG={saveKey:'pte_save_v3',iconFiles:true, // iconFiles: true no projeto organizado = usa assets/icons/*.png se existirem
 dropChance:.22,
 bank:{keep:.5,perPhase:80,perWave:6,perKill:.05,win:400}, // doces levados ao Lobby ao fim da run
 shopSlots:6,
 // doces por tier de inimigo (configuráveis). Sorte multiplica o valor.
 candy:{normal:[1,1],special:[1,3],elite:[3,6],legendary:[10,20],boss:[60,100]}};
// [fases] cada fase é só dados. Para criar a Fase 3, acrescente um objeto (roster, cores, chefão, multiplicadores).
const PHASES=[
 {name:'Praça de Entrada Assombrada',roster:[['clown',0],['vamp',60]],deco:'park',traps:['confetti','balloon'],tint:['#1a1129','#1e1430'],fog:'150,120,210',
  // bg: mapa reduzido e na proporção de park1.jpg; iw/ih são a referência das coordenadas dos obstáculos.
  bg:{key:'park1',w:2448,h:1139,iw:1672,ih:941,obst:[['e',222,350,140,85],['r',835,240,185,90],['r',836,95,836,95],['r',1380,130,160,110],['r',1220,320,90,70],['r',215,735,150,125],['r',1440,740,125,105],['r',215,570,95,35],['r',1450,565,130,40],['c',520,330,14],['c',1085,335,14],['c',1537,425,14],['c',168,610,14],['c',1294,645,14],['c',528,825,14],['c',1147,827,14],['r',605,345,45,15],['r',300,472,45,15],['r',1425,360,50,18],['r',1495,562,50,18]],glows:[[.311,.239,170,'255,200,100',.5],[.649,.244,170,'255,200,100',.5],[.919,.34,170,'255,200,100',.5],[.1,.542,170,'255,200,100',.5],[.774,.579,170,'255,200,100',.5],[.316,.765,170,'255,200,100',.5],[.686,.767,170,'255,200,100',.5],[.132,.298,220,'255,190,110',.4],[.502,.159,260,'255,70,70',.35],[.822,.074,240,'255,120,200',.3],[.73,.319,150,'255,210,90',.35],[.861,.744,180,'255,120,200',.3],[.953,.613,90,'255,140,40',.5],[.87,.882,90,'255,140,40',.5],[.281,.335,90,'255,140,40',.5]]},
  boss:{name:'O Palhaço Mestre',look:'clown',hp:3800,summon:'clown',bc:'#ff4d6d'},
  cfg:{duration:600,enemyHealthMultiplier:1,enemyDamageMultiplier:1,enemySpeedMultiplier:1,spawnMultiplier:.9,eliteChance:.05,trapDensity:.1}},
 {name:'Circo dos Horrores',roster:[['clown',0],['vamp',40],['mummy',120]],tint:['#25101c','#2b1423'],fog:'210,90,90',deco:'circus',traps:['blast','knife','confetti'],dw:[.08,.08,.07,.05],lc:'255,170,100',
  boss:{name:'O Diretor do Circo',look:'ring',hp:6000,summon:'vamp',bc:'#ffd23f'},
  cfg:{duration:600,enemyHealthMultiplier:1.1,enemyDamageMultiplier:1.15,enemySpeedMultiplier:1.04,spawnMultiplier:1.1,eliteChance:.07,trapDensity:.15}},
 {name:'Castelo das Sombras',roster:[['vamp',0],['mummy',60],['witch',150]],tint:['#15161f','#1a1b27'],fog:'120,130,190',deco:'castle',traps:['spikes','poison','blast'],dw:[.2,.02,.02,.1],lc:'255,170,70',
  boss:{name:'A Condessa Vampira',look:'countess',hp:7500,summon:'vamp',bc:'#b36bff',tp:1},
  cfg:{duration:600,enemyHealthMultiplier:1.2,enemyDamageMultiplier:1.3,enemySpeedMultiplier:1.08,spawnMultiplier:1.2,eliteChance:.09,trapDensity:.2}},
 {name:'Floresta Maldita',roster:[['wolf',0],['witch',50],['mummy',140]],tint:['#0e1b15','#112019'],fog:'90,200,140',deco:'forest',traps:['roots','log','poison'],dw:[.02,.32,.06,.03],lc:'120,255,170',
  boss:{name:'O Alfa dos Lobisomens',look:'alpha',hp:9000,summon:'wolf',bc:'#ff9a3a'},
  cfg:{duration:600,enemyHealthMultiplier:1.3,enemyDamageMultiplier:1.45,enemySpeedMultiplier:1.12,spawnMultiplier:1.3,eliteChance:.11,trapDensity:.25}},
 {name:'Coração do Parque',roster:[['vamp',0],['wolf',40],['witch',100],['mummy',160],['clown',220]],tint:['#200a14','#260c18'],fog:'230,50,70',deco:'heart',traps:['energy','spikes','blast','knife'],dw:[.08,.16,0,.08],lc:'255,60,60',
  boss:{name:'O Verdadeiro Drácula',look:'',hp:12000,summon:'bat',bc:'#ff2a4a',tp:1},
  cfg:{duration:600,enemyHealthMultiplier:1.4,enemyDamageMultiplier:1.6,enemySpeedMultiplier:1.16,spawnMultiplier:1.4,eliteChance:.14,trapDensity:.3}}];
let PH=PHASES[0],introT=0,candyRun=0,OBS_BG=[],OB=[];
function setMap(){LX=PH.bg?PH.bg.w/2:1500;LY=PH.bg?PH.bg.h/2:1500;OBS_BG=buildBgObst();resize()} // ajusta mapa e câmera juntos
setMap();

/* ===================== COLISÃO COM O CENÁRIO =====================
   Obstáculos: círculo {k:'c',x,y,r}, elipse {k:'e',x,y,rx,ry} ou retângulo {k:'r',x,y,hw,hh} (coordenadas do mundo).
   Fase com arte (bg): os obstáculos são listados em PHASES[i].bg.obst em PIXELS DA IMAGEM: ['c',x,y,r] ['e',x,y,rx,ry] ['r',x,y,halfW,halfH].
   Fases procedurais: obstáculos gerados da mesma "semente" que desenha lápides, troncos, postes e atrações. */
function buildBgObst(){if(!PH.bg||!PH.bg.obst)return[];const b=PH.bg,sx=b.w/b.iw,sy=b.h/b.ih,cx=b.iw/2,cy=b.ih/2;
 return b.obst.map(o=>{const x=(o[1]-cx)*sx,y=(o[2]-cy)*sy;return o[0]==='c'?{k:'c',x,y,r:o[3]*Math.min(sx,sy)}:o[0]==='e'?{k:'e',x,y,rx:o[3]*sx,ry:o[4]*sy}:{k:'r',x,y,hw:o[3]*sx,hh:o[4]*sy}})}
function procObst(){const o=[],dw=PH.dw||[.1,.08,.07,.05],c1=dw[0],c2=c1+dw[1],c3=c2+dw[2],c4=c3+dw[3],S=160,Rr=900;
 for(let i=Math.floor((P.x-Rr)/S);i<=Math.floor((P.x+Rr)/S);i++)for(let j=Math.floor((P.y-Rr)/S);j<=Math.floor((P.y+Rr)/S);j++){
  const r=rnd(i,j,0),x=(i+rnd(i,j,1))*S,y=(j+rnd(i,j,2))*S;
  if(r<c1)o.push({k:'c',x,y:y-6,r:13});else if(r<c2)o.push({k:'c',x,y:y-4,r:9});else if(r>=c3&&r<c4)o.push({k:'c',x,y:y-3,r:6})}
 if(PH.deco==='circus'){const S2=420;for(let i=Math.floor((P.x-Rr)/S2);i<=Math.floor((P.x+Rr)/S2);i++)for(let j=Math.floor((P.y-Rr)/S2);j<=Math.floor((P.y+Rr)/S2);j++){
  if(rnd(i,j,9)>.6)continue;const ty=Math.floor(rnd(i,j,10)*5),rx=[45,72,80,42,0][ty];
  if(rx)o.push({k:'e',x:(i+.15+rnd(i,j,11)*.7)*S2,y:(j+.4+rnd(i,j,12)*.5)*S2-4,rx,ry:[14,22,20,16,0][ty]})}}
 return o}
const currentObst=()=>PH.bg?OBS_BG:procObst();
function pushOut(o,x,y,rad){ // devolve a nova posição se (x,y) estiver dentro do obstáculo
 if(o.k==='c'){const dx=x-o.x,dy=y-o.y,m=o.r+rad,q=dx*dx+dy*dy;if(q<m*m){const d=Math.sqrt(q)||1;return[o.x+(q?dx:1)/d*m,o.y+(q?dy:0)/d*m]}}
 else if(o.k==='e'){const a=o.rx+rad,b=o.ry+rad,nx=(x-o.x)/a,ny=(y-o.y)/b,q=nx*nx+ny*ny;if(q<1){const d=Math.sqrt(q)||1;return[o.x+(q?nx:1)/d*a,o.y+(q?ny:0)/d*b]}}
 else{const hw=o.hw+rad,hh=o.hh+rad,dx=x-o.x,dy=y-o.y;if(Math.abs(dx)<hw&&Math.abs(dy)<hh){const px=hw-Math.abs(dx),py=hh-Math.abs(dy);return px<py?[o.x+(dx<0?-hw:hw),y]:[x,o.y+(dy<0?-hh:hh)]}}
 return null}
function collide(ent,rad){for(const o of OB){const p=pushOut(o,ent.x,ent.y,rad);if(p){ent.x=p[0];ent.y=p[1]}}}
function drawObst(X,Y){ctx.strokeStyle='rgba(0,255,255,.8)';ctx.lineWidth=2;for(const o of OB){const x=X(o),y=Y(o);ctx.beginPath();
 if(o.k==='c')ctx.arc(x,y,o.r,0,TAU);else if(o.k==='e')ctx.ellipse(x,y,o.rx,o.ry,0,0,TAU);else ctx.rect(x-o.hw,y-o.hh,o.hw*2,o.hh*2);ctx.stroke()}}
