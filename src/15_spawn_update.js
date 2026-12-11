// ===== 15_spawn_update.js: spawn(), IA do chefão e update() (lógica por frame) =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================== SPAWN (HORDAS PROGRESSIVAS) ===================== */
function spawn(k,x,y){const d=ET[k],W=scaleW(),C=PH.cfg;
 const hp=d.hp*hpMul(W)*C.enemyHealthMultiplier*BAL.diff*(1+ST.eHp/100); // vida = base*(1+0,15W+0,03W^2)
 enemies.push({k,x,y,r:d.r,hp,mhp:hp,sp:d.sp*(1+BAL.spdPerWave*W)*C.enemySpeedMultiplier,dm:d.dm*dmgMul(W)*C.enemyDamageMultiplier*(1+ST.eDmg/100),xp:d.xp,c:d.c,kx:0,ky:0,hit:0,stun:0,ph:R(0,TAU)});
 {const l=enemies[enemies.length-1];if(k==='clown')l.role=Math.random()<.25?'thrower':'charger';if(k==='vamp'&&Math.random()<.3)l.drain=true}
 if(k!=='bat'&&Math.random()<C.eliteChance+W*.002){const e=enemies[enemies.length-1];e.elite=true;e.hp*=4;e.mhp*=4;e.dm*=1.5;e.r*=1.25;e.xp*=3}}
function spawnWave(dt){
 if(t>=PH.cfg.duration)return;
 for(const k in ET)if(rs(k)!==null&&rs(k)<=t&&!seen[k]){seen[k]=1;setBanner(ET[k].n+' se aproximam...')}
 spawnAcc+=(BAL.spawnBase+BAL.spawnPerWave*(waveNum()-1))*PH.cfg.spawnMultiplier*dt; // inimigos/s por onda
 while(spawnAcc>=1){spawnAcc--;if(enemies.length>=BAL.maxEnemies)continue;
  const o=Object.keys(ET).filter(k=>rs(k)!==null&&rs(k)<=t);let tot=0;o.forEach(k=>tot+=ET[k].w);
  let r=Math.random()*tot,ty=o[0];for(const k of o){r-=ET[k].w;if(r<=0){ty=k;break}}
  const a=R(0,TAU),d=Math.max(W,H)*.62+R(0,80);spawn(ty,P.x+Math.cos(a)*d,P.y+Math.sin(a)*d)}}
// IA do Drácula: investida com aviso (0,7s parado e brilhando) e fúria abaixo de 50% de vida
function bossAI(e,dt,d,dx,dy){
 if(!e.rage&&e.hp<e.mhp*.5){e.rage=true;setBanner(e.nm+' enfurece!');shake=.8;sfx('boss')}
 e.dc=(e.dc===undefined?4:e.dc)-dt;
  if(PH.boss.tp){e.tp=(e.tp===undefined?5:e.tp)-dt;if(e.tp<=0&&!(e.dash>0)&&!(e.warn>0)){e.tp=e.rage?5:7;burst(e.x,e.y,'#b36bff',14,200);const a=R(0,TAU);e.x=P.x+Math.cos(a)*190;e.y=P.y+Math.sin(a)*190;burst(e.x,e.y,'#b36bff',14,200);sfx('dash')}} // teleporte
 if(e.dash>0){e.dash-=dt;e.spm=6.5;if(Math.random()<.8)burst(e.x,e.y,'#e8e0f0',2,40);return [e.dvx,e.dvy]}
 e.spm=e.rage?1.35:1;
 if(PH.boss.look==='clown'){
  if(e.punch>0){e.punch-=dt;e.spm=0;if(!e.punchFired&&e.punch<=.36){e.punchFired=true;fireBossFist(e)}return [0,0]}
  if(e.punchWarn>0){e.punchWarn-=dt;e.spm=0;if(e.punchWarn<=0){e.punch=.53;e.punchFired=false;sfx('dash')}return [0,0]}
  e.punchCd=(e.punchCd===undefined?3.5:e.punchCd)-dt;
  if(e.punchCd<=0&&d<620){e.punchCd=e.rage?4.5:6;e.punchWarn=.35;e.punchX=dx/d;e.punchY=dy/d;return [0,0]}
 }
 if(e.warn>0){e.warn-=dt;burst(e.x,e.y,'#ff2a4a',3,80);if(e.warn<=0){e.dash=.55;e.dvx=e.wx;e.dvy=e.wy;if(PH.boss.look==='clown')fireBossPower(e);sfx('dash')}return [0,0]}
 if(e.dc<=0&&d<700){e.dc=e.rage?4.5:6.5;e.warn=.7;e.wx=dx/d;e.wy=dy/d}
 return null}
function fireBossFist(e){
 const a=Math.atan2(e.punchY,e.punchX),ox=e.x+e.punchX*48,oy=e.y+e.punchY*48;
 for(const offset of[-.18,-.09,0,.09,.18]){
  const angle=a+offset;
  eb.push({x:ox,y:oy,vx:Math.cos(angle)*310,vy:Math.sin(angle)*310,dm:e.dm*.5,life:2.2,r:8,c:'#ffd23f',sprite:'boss-combo-orb',spriteSize:24});
 }
 burst(ox,oy,'#ffd23f',10,100);
}
function fireBossPower(e){
 const a=Math.atan2(e.wy,e.wx),ox=e.x+e.wx*42,oy=e.y+e.wy*42;
 for(const offset of[-.28,-.18,-.09,0,.09,.18,.28]){
  const angle=a+offset,power=offset===0,speed=power?390:340;
  const b={x:ox,y:oy,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,dm:e.dm*(power?1.1:.55),life:1.5,r:power?36:9,c:PH.boss.bc,power};
  if(power){b.sprite='boss-central-star';b.spriteSize=72}
  else{b.sprite='boss-radial-card';b.spriteSize=28}
  eb.push(b);
 }
 for(const offset of[-.68,-.48,-.34,.34,.48,.68]){
  const angle=a+offset;
  eb.push({x:ox,y:oy,vx:Math.cos(angle)*320,vy:Math.sin(angle)*320,dm:e.dm*.4,life:1.5,r:8,c:PH.boss.bc,sprite:'boss-radial-card',spriteSize:28});
 }
 burst(ox,oy,PH.boss.bc,18,150);
}
function fireBossRadial(e){
 const o=R(0,TAU),firstBoss=PH.boss.look==='clown';
 for(let i=0;i<14;i++){
  const a=o+i*TAU/14,b={x:e.x,y:e.y,vx:Math.cos(a)*(e.rage?200:170),vy:Math.sin(a)*(e.rage?200:170),dm:12,life:5,r:7,c:PH.boss.bc};
  if(firstBoss){b.sprite='boss-radial-card';b.spriteSize=28}
  eb.push(b);
 }
}
function spawnBoss(){ // aos 10:00: limpa a horda e abre a entrada cinematográfica do chefão da fase
 bossOn=true;enemies.forEach(e=>burst(e.x,e.y,e.c,4,100));enemies=[];eb=[];
 const B=PH.boss,C=PH.cfg,hp=B.hp*C.enemyHealthMultiplier;
 if(B.look==='clown')GameMusic.play('boss');
 boss={k:'boss',boss:true,nm:B.name,x:P.x,y:P.y-380,r:40,hp,mhp:hp,sp:68*C.enemySpeedMultiplier,dm:22*C.enemyDamageMultiplier,xp:0,c:'#e8e0f0',kx:0,ky:0,hit:0,stun:0,ph:0,t1:2,t2:5};
 enemies.push(boss);setBanner(B.name+' surge!');shake=1;sfx('boss');introT=2.6;go('bossintro')}

/* ===================== UPDATE (lógica por frame) ===================== */
// Separação por grade espacial: empurra inimigos sobrepostos (colisão círculo-círculo)
function separate(){const g=new Map();
 for(const e of enemies){e.cx=Math.floor(e.x/40);e.cy=Math.floor(e.y/40);const k=e.cx*100003+e.cy;let a=g.get(k);if(!a)g.set(k,a=[]);a.push(e)}
 for(const e of enemies)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const c=g.get((e.cx+i)*100003+e.cy+j);if(!c)continue;
  for(const o of c){if(o===e)continue;const dx=e.x-o.x,dy=e.y-o.y,d=Math.hypot(dx,dy),m=e.r+o.r;
   if(d<m&&d>0){const f=(m-d)*.25/d;e.x+=dx*f;e.y+=dy*f}}}}

function update(dt){
 t+=dt;
 // --- movimento do jogador ---
 let mx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),my=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);
 if(joy){const l=Math.hypot(joy.dx,joy.dy);if(l>12){mx=joy.dx/l;my=joy.dy/l}}
 const ml=Math.hypot(mx,my);
 P.mv=ml>0;if(ml>0){mx/=ml;my/=ml;const rs=P.root>0?.25:1;P.x+=mx*P.spd*rs*dt;P.y+=my*P.spd*rs*dt;P.face=Math.atan2(my,mx);P.walk+=dt*10}
 P.inv-=dt;lsT-=dt;P.root=(P.root||0)-dt;if(ST.hpRegen>0)P.hp=Math.min(P.max,P.hp+(1+(ST.hpRegen-1)/2.25)/5*BAL.regenMul*dt); // regeneração estilo Brotato
 // --- limite do mapa ---
 P.x=Math.max(-LX,Math.min(LX,P.x));P.y=Math.max(-LY,Math.min(LY,P.y));
 OB=currentObst();collide(P,10); // colisão com o cenário
 for(const e of enemies){e.x=Math.max(-LX-40,Math.min(LX+40,e.x));e.y=Math.max(-LY-40,Math.min(LY+40,e.y))}
 // --- ataques automáticos por cooldown ---
 for(const k in P.w){const w=P.w[k];w.cd-=dt;if(w.cd<=0){WP[k].fire(w.l);sfx(k);w.cd=WP[k].cd(w.l)*P.cdm}}
  {const wn=Math.floor(t/BAL.waveLen)+1;if(wn!==curWave){if(curWave>0)endWave(Math.min(curWave,Math.floor(PH.cfg.duration/BAL.waveLen)));curWave=wn;if(t<PH.cfg.duration)setBanner('Onda '+wn+' de '+Math.floor(PH.cfg.duration/BAL.waveLen))}}
  spawnWave(dt);updateTraps(dt);
  for(const s of structs){s.life-=dt;s.age+=dt; // estruturas de Engenharia
   if(s.k==='t'){s.kick=Math.max(0,(s.kick||0)-dt);s.cd-=dt;if(s.cd<=0){const tg=nearestTo(s,320*rg());if(tg){s.cd=.9/(1+Math.max(0,ST.engineering)*.025+ST.attackSpeed/100);const a=Math.atan2(tg.y-s.y,tg.x-s.x);s.kick=.09;projs.push({k:'bul',x:s.x,y:s.y,vx:Math.cos(a)*520,vy:Math.sin(a)*520,r:6,dmg:wd('turret',s.l),life:.9,age:0,hit:new Set()})}else s.cd=.2}}
   else if(s.age>(s.k==='m'?.6:1.2)&&(s.k==='b'||enemies.some(e=>!e.dead&&dist2(e,s)<(30+e.r)**2))){boomAt(s.x,s.y,s.rad,s.dmg,s.k==='b'?1.2:.4,s.k==='b'?'box':'mine');s.life=0}}
  structs=structs.filter(s=>s.life>0);
 if(t>=PH.cfg.duration&&!bossOn&&state==='play')spawnBoss(); // espera um level-up pendente fechar
 // --- inimigos ---
 for(const e of enemies){
  const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;
  e.hit-=dt;e.stun-=dt;if(e.boss)e.stun=0;
   if(e.burn>0){e.burn-=dt;e.bt-=dt;if(e.bt<=0){e.bt=.5;hurt(e,e.bd*.5,0,0,1)}}if(e.slow>0)e.slow-=dt;if(!e.boss&&e.k!=='bat')abil(e,dt,dx,dy,d); // queimadura e lentidão
  let mvx=dx/d,mvy=dy/d;
  if(e.boss){e.t1-=dt;e.t2-=dt;const bm=bossAI(e,dt,d,dx,dy);if(bm){mvx=bm[0];mvy=bm[1]}
   if(e.t1<=0){e.t1=e.hp<e.mhp/2?1.5:2.4;fireBossRadial(e)}
   if(e.t2<=0){e.t2=e.rage?4.5:6;const nb=e.rage?7:5;for(let i=0;i<nb;i++){spawn(PH.boss.summon,e.x+R(-60,60),e.y+R(-60,60));const b=enemies[enemies.length-1];b.hp=b.mhp=b.mhp*4;b.r=11;b.sp*=1.15;b.elite=true;b.sk=false}}}
  if(e.k==='witch'){ // bruxa mantém distância e atira
   if(d<230){mvx*=-.3;mvy*=-.3}
   e.cdw=(e.cdw===undefined?R(1,2.5):e.cdw)-dt;
   if(e.cdw<=0&&d<420){e.cdw=2.6;eb.push({x:e.x,y:e.y,vx:dx/d*150,vy:dy/d*150,dm:e.dm,life:4,r:6,c:'#9dff4a'})}}
  if(e.k==='wolf'||e.k==='vamp'){const w=Math.sin(t*3+e.ph)*.4;[mvx,mvy]=[mvx-mvy*w,mvy+mvx*w]} // trajetória sinuosa
  const sp=(e.stun>0?e.sp*.2:e.sp)*(e.spm||1)*(e.slow>0?.6:1);
  let sp2=sp;if(e.st==='warn'){mvx=mvy=0}else if(e.st==='dash'){mvx=e.ux;mvy=e.uy;sp2=sp*e.dv}
  e.x+=(mvx*sp2+e.kx)*dt;e.y+=(mvy*sp2+e.ky)*dt;if(!e.boss&&e.k!=='bat')collide(e,e.r*.7);
  const f=Math.pow(.02,dt);e.kx*=f;e.ky*=f;
  if(!e.boss&&d>Math.max(W,H)*1.1){const a=R(0,TAU),r=Math.max(W,H)*.62;e.x=P.x+Math.cos(a)*r;e.y=P.y+Math.sin(a)*r} // reposiciona retardatários
  if(d<e.r+13&&P.inv<=0){hitPlayer(e.dm);if(e.drain){e.hp=Math.min(e.mhp,e.hp+e.mhp*.2);burst(e.x,e.y,'#b32bd1',5,90)}}}
 separate();
 // --- projéteis do jogador (cruz e sino) ---
 for(const p of projs){p.age+=dt;p.life-=dt;
  if(p.k==='cross'){const dx=P.x-p.x,dy=P.y-p.y,d=Math.hypot(dx,dy)||1;p.vx+=dx/d*380*dt;p.vy+=dy/d*380*dt;p.rot+=dt*12;if(p.age>.5&&d<24)p.life=0}
  else if(p.k!=='bul')p.r+=dt*14;
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  for(const e of enemies){if(e.dead||dist2(p,e)>=(p.r+e.r)**2)continue;
   if(p.k==='cross'){if(p.age-(p.hit.get(e)??-9)>.4){p.hit.set(e,p.age);hurt(e,p.dmg,p.vx*.3,p.vy*.3)}}
   else if(!p.hit.has(e)){p.hit.add(e);hurt(e,p.dmg,p.vx*.6,p.vy*.6);if(p.k==='bul')p.life=0;   else{e.stun=.5;if(p.k==='bell')burst(e.x,e.y,'#ffd23f',5,70)}}}}
 projs=projs.filter(p=>p.life>0);
 // --- onda telecinética: anel que cresce e empurra ---
 for(const r of rings){r.r+=460*dt;r.x=P.x;r.y=P.y;
  for(const e of enemies){if(e.dead||r.hit.has(e))continue;const dx=e.x-r.x,dy=e.y-r.y,d=Math.hypot(dx,dy)||1;
   if(Math.abs(d-r.r)<e.r+22){r.hit.add(e);hurt(e,r.dmg,dx/d*700,dy/d*700);burst(e.x,e.y,'#ff8bb7',4,90)}}
  eb=eb.filter(b=>Math.abs(Math.hypot(b.x-r.x,b.y-r.y)-r.r)>26)}
 rings=rings.filter(r=>r.r<r.max);
 // --- lanterna: mira no inimigo mais próximo e causa dano em ticks ---
 for(const b of beams){b.life-=dt;b.tick-=dt;const tg=nearest(b.len+80);
  if(tg)b.a+=angDiff(Math.atan2(tg.y-P.y,tg.x-P.x),b.a)*Math.min(1,dt*6);
  if(b.tick<=0){b.tick=.1;for(const e of enemies){const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1;
   if(!e.dead&&d<b.len+e.r&&Math.abs(angDiff(Math.atan2(dy,dx),b.a))<b.half+e.r/d){hurt(e,b.dmg,dx/d*30,dy/d*30);e.stun=.3;if(!(e.burn>0)&&Math.random()<.2){e.burn=2;e.bd=2+ST.elemental*.5;e.bt=.5}}}}}
 beams=beams.filter(b=>b.life>0);
 // --- poças de água benta ---
 for(const p of pools){p.life-=dt;p.tick-=dt;
  if(p.tick<=0){p.tick=.4;for(const e of enemies)if(!e.dead&&dist2(p,e)<(p.r+e.r)**2){hurt(e,p.dmg);e.slow=1.5+ST.elemental*.05}}
  if(Math.random()<.25)parts.push({x:p.x+R(-p.r,p.r)*.8,y:p.y+R(-p.r,p.r)*.8,vx:0,vy:-30,l:.6,m:.6,c:'#9fe3ff',s:2.5})}
 pools=pools.filter(p=>p.life>0);
 // --- projéteis inimigos ---
 for(const b of eb){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
  if(P.inv<=0&&dist2(b,P)<(b.r+11)**2){b.life=0;hitPlayer(b.dm)}}
 eb=eb.filter(b=>b.life>0);
 // --- doces/orbes de XP com ímã ---
 for(const g of gems){const dx=P.x-g.x,dy=P.y-g.y,d=Math.hypot(dx,dy)||1;
  if(d<70*P.mag)g.fly=true;
  if(g.fly){const s=Math.min(d,420*dt);g.x+=dx/d*s;g.y+=dy/d*s}
  if(d<16){g.done=true;sfx(g.heal?'heal':'gem');if(g.heal){P.hp=Math.min(P.max,P.hp+25);burst(P.x,P.y,'#8cff5a',8,90)}else if(g.orb)openOrb();else if(g.candy){gainCandy(g.candy);ftxt(g.x,g.y-10,'+'+g.candy,'#ffd23f')}else addXp(g.v)}}
 gems=gems.filter(g=>!g.done);if(gems.length>700)gems.splice(0,gems.length-700);
 // --- partículas, efeitos e brasas ambientes ---
 if(Math.random()<.35)parts.push({x:P.x+R(-W/2,W/2),y:P.y+R(-H/2,H/2),vx:R(-8,8),vy:R(-25,-8),l:4,m:4,c:'#ffb347',s:2});
 for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}
 parts=parts.filter(p=>p.l>0);
 for(const f of ftx){f.y-=30*dt;f.l-=dt}ftx=ftx.filter(f=>f.l>0);
 for(const f of fx)f.life-=dt;fx=fx.filter(f=>f.life>0);
 banner.t-=dt;shake=Math.max(0,shake-dt*2);
 enemies=enemies.filter(e=>!e.dead);
}
