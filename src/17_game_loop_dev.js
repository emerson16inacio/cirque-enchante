// ===== 17_game_loop_dev.js: Game loop e modo de teste (#dev) =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================== GAME LOOP ===================== */
let bossTestMode=false;
function startBossTest(punchOnly=false){const savedPhase=SAVE.d.phase;SAVE.d.phase=0;start();SAVE.d.phase=savedPhase;bossTestMode=true;P.hp=P.max=1000;P.inv=0;t=PH.cfg.duration;spawnBoss();boss.y=P.y-180;boss.t1=1e9;boss.t2=1e9;if(punchOnly){boss.dc=1e9;boss.punchCd=0}else boss.dc=0}
// requestAnimationFrame com delta-time limitado (evita saltos após troca de aba)
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(state==='play')update(dt);else if(state==='bossintro'){introT-=dt;banner.t-=dt;shake=Math.max(0,shake-dt*2);if(introT<=0)state='play'}
 render();requestAnimationFrame(loop)}
menu();requestAnimationFrame(loop);
if(location.hash==='#dev'){const d=document.createElement('div');d.style.cssText='position:fixed;left:8px;top:96px;z-index:9;display:flex;flex-direction:column;gap:4px';
 [['+100 doces',()=>{SAVE.d.candy+=100;SAVE.save()}],['Chefão agora',()=>{if(state==='play')t=PH.cfg.duration}],['Teste chefe fase 1',()=>startBossTest()],['Teste ataque de punho',()=>startBossTest(true)],['5 elites',()=>{for(let i=0;i<5;i++){spawn('clown',P.x+150,P.y+i*20);enemies[enemies.length-1].elite=true}}],['Próx. fase',()=>{SAVE.d.phase=(SAVE.d.phase+1)%PHASES.length;start()}],['+500 Lobby',()=>{SAVE.d.bank+=500;SAVE.save()}],['Loja',()=>{state='phasedone';openShop()}],['Colisões',()=>{DEVOB=!DEVOB}],['Armadilhas',()=>{for(const k of Object.keys(TRAPDEF))addTrap(k,P.x+R(-300,300),P.y+R(-200,200),{ang:R(0,TAU)})}]].forEach(([n,f])=>{const b=document.createElement('button');b.textContent=n;b.style.cssText='font-size:12px;padding:4px 8px';b.onclick=f;d.appendChild(b)});document.body.appendChild(d)}
var _b=document.getElementById('boot');if(_b)_b.remove();
