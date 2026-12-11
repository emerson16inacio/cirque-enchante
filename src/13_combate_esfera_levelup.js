// ===== 13_combate_esfera_levelup.js: hurt/die/hitPlayer, Esfera Mágica e level-up =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================== DANO, DROPS E MORTE ===================== */
function nearestTo(o,m=1e9){let b=null,bd=m*m;for(const e of enemies){if(e.dead)continue;const d=dist2(e,o);if(d<bd){bd=d;b=e}}return b}
// hurt: crítico, roubo de vida e chance de queimadura (Elemental). dot=1: dano de queimadura (não crita nem rouba vida)
function hurt(e,d,kx=0,ky=0,dot=0){if(e.dead)return;
 let cr=0;if(!dot&&P.crit&&Math.random()<P.crit){d*=BAL.critMult;cr=1}
 if(d>=1)ftxt(e.x+R(-8,8),e.y-e.r-8,Math.round(d),cr?'#ffd23f':dot?'#ff9a3a':'#ffffff',cr); // número de dano (amarelo = crítico, laranja = queimadura)
 e.hp-=d;e.hit=.1;if(!dot)sfx('hit');const k=e.boss?.15:1;e.kx+=kx*k;e.ky+=ky*k;burst(e.x,e.y,e.c,dot?1:3,90);
 if(!dot){if(ST.lifeSteal>0&&lsT<=0&&Math.random()<ST.lifeSteal/100){P.hp=Math.min(P.max,P.hp+1);lsT=BAL.lsCd}
  if(ST.elemental>0&&!(e.burn>0)&&Math.random()<Math.min(.4,.04+ST.elemental*.012)){e.burn=3;e.bd=2+ST.elemental*.6;e.bt=.5}}
 if(e.hp<=0)die(e)}
function boomAt(x,y,rad,dmg,stun=0,style='mine'){burst(x,y,'#ffd23f',16,260);burst(x,y,'#ff7a1a',12,200);fx.push({k:'boom',style,x,y,r:rad,life:.6,max:.6});shake=Math.max(shake,.15);
 for(const e of enemies){if(e.dead)continue;const dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy)||1;if(d<rad+e.r){hurt(e,dmg,dx/d*260,dy/d*260);if(stun)e.stun=stun}}}
function die(e){e.dead=true;kills++;burst(e.x,e.y,e.c,12,170);
 if(e.boss){shake=1.2;const wasMainBoss=e===boss&&PH.boss.look==='clown';boss=null;if(wasMainBoss)GameMusic.play('stage');if(bossTestMode){bossTestMode=false;bossOn=true;setBanner('Teste concluído');return}const bn=RI(...CFG.candy.boss);gainCandy(bn);phaseComplete(bn);return}
 if(e.xp)gems.push({x:e.x,y:e.y,v:e.xp}); // XP (cristal verde) e doces (moeda) são coisas separadas
 if(e.elite||Math.random()<CFG.dropChance)dropCandy(e,e.elite?'elite':(e.k==='mummy'||e.k==='witch'||e.k==='wolf')?'special':'normal');
 if(Math.random()<.015)gems.push({x:e.x+8,y:e.y,heal:1});
 // Esfera Mágica: chance maior em elites; Sorte aumenta. Sem nada desbloqueado, vira doces.
 if(Math.random()<(e.elite?BAL.orbElite:BAL.orbBase)+Math.max(0,ST.luck)*BAL.orbLuck*(e.elite?1:.2)){if(orbPool().length)gems.push({x:e.x,y:e.y,orb:1,ph:R(0,TAU)});else dropCandy(e,'elite')}
 if(ST.boom>0&&!inBoom&&Math.random()<ST.boom/100){inBoom=1;boomAt(e.x,e.y,70,(18+ST.engineering*1.2+ST.elemental*.8)*(1+ST.dmgPct/100));inBoom=0}}
// hitPlayer: esquiva (cap 60%) e redução por armadura 15/(15+armadura); armadura negativa aumenta o dano
function hitPlayer(d){
 if(Math.random()<Math.min(BAL.dodgeCap,ST.dodge)/100){P.inv=.25;burst(P.x,P.y,'#9fe3ff',6,90);ftxt(P.x,P.y-34,'Esquivou!','#9fe3ff',1);if(ST.dodgeHeal&&Math.random()<.5)P.hp=Math.min(P.max,P.hp+5);return}
 const a=ST.armor,mul=a>=0?BAL.armorK/(BAL.armorK+a):2-BAL.armorK/(BAL.armorK-a);
 d=Math.max(1,d*mul);P.hp-=d;P.inv=.6;ftxt(P.x,P.y-34,'-'+Math.round(d),'#ff5a5a',1);sfx('ouch');shake=.3;burst(P.x,P.y,'#ff2a2a',8,140);if(P.hp<=0)lose()}
function addXp(v){P.xp+=v*(1+ST.xpGain/100);if(P.xp>=P.next&&state==='play'){P.xp-=P.next;P.lvl++;P.next=Math.floor(5+P.lvl*3+P.lvl*P.lvl*.4);openLevelUp()}}

/* ===================== ESFERA MÁGICA ===================== */
// GATING: só entram itens/armas que o jogador JÁ COMPROU alguma vez (coleção). Nunca comprou = 0% de chance. Efeito vale até o fim da fase.
function orbPool(){const o=[];for(const id in SAVE.d.owned){const e=entry(id);if(!e)continue;
  if(e.kind==='i'){if((SAVE.d.inv[id]||0)+(P.tmp[id]||0)>=e.it.max)continue}else if((P.w[e.k]?P.w[e.k].l:0)>=5)continue;o.push(e)}return o}
function openOrb(){const pool=orbPool();if(!pool.length){gainCandy(5);return}
 const by={1:[],2:[],3:[],4:[]};pool.forEach(e=>by[e.t].push(e));choices=[];
 for(let n=0;n<3&&Object.values(by).some(a=>a.length);n++){const a=by[rollTier(by,ST.luck)];choices.push(a.splice(RI(0,a.length-1),1)[0])}
 if(!go('orb'))return;sfx('lvl');
 ov(`<div class="panel"><h2>Esfera Mágica</h2><p>Poder emprestado das suas compras passadas. Vale até o fim desta fase.</p><div class="cards">${choices.map((e,i)=>`<button class="card t${e.t}" onclick="pick(${i})"><span>${e.kind==='w'?icon('w-'+e.k,WP[e.k].i):iconItem(e.it)}</span><b>${e.kind==='w'?WP[e.k].n:e.it.n}</b><small>${TIER[e.t]}</small><i>${e.kind==='w'?WP[e.k].d:fxText(e.it.fx)}</i></button>`).join('')}</div></div>`)}
function orbPick(i){const e=choices[i];if(!e)return;
 if(e.kind==='i')P.tmp[e.id]=(P.tmp[e.id]||0)+1;else{if(P.w[e.k])P.w[e.k].l++;else P.w[e.k]={l:1,cd:.5}}
 recalc();hideOv();state='play';setBanner('Esfera: '+(e.kind==='w'?WP[e.k].n:e.it.n))}

/* ===================== SISTEMA DE UPGRADES (level-up por XP) ===================== */
function openLevelUp(){
 const pool=[];
 for(const k in WP){const l=P.w[k]?P.w[k].l:0;if(l<5)pool.push({t:'w',k,l})}
 for(const p of PS){const l=P.pas[p.id]||0;if(l<5)pool.push({t:'p',k:p.id,l})}
 pool.sort(()=>Math.random()-.5);choices=pool.slice(0,3);
 if(!choices.some(c=>c.t==='w')){const w=pool.find(c=>c.t==='w');if(w)choices[2]=w} // sempre oferece ao menos uma arma/upgrade de arma
 while(choices.length<3)choices.push({t:'h'});
 state='levelup';sfx('lvl');
 const inf=c=>c.t==='h'?{i:icon('h','🍬'),n:'Doce Misterioso',d:'Recupera 30 de vida.',g:'Cura'}:
  c.t==='w'?{i:icon('w-'+c.k,WP[c.k].i),n:WP[c.k].n,d:WP[c.k].d,g:c.l?`Nível ${c.l} para ${c.l+1}`:'Nova arma'}:
  (p=>({i:icon(p.id,p.i),n:p.n,d:fxText(p.fx),g:c.l?`Nível ${c.l} para ${c.l+1}`:'Novo atributo'}))(PS.find(x=>x.id===c.k));
 ov(`<div class="panel"><h2>Nível ${P.lvl}</h2><p>Escolha uma melhoria (clique ou tecle 1, 2, 3)</p><div class="cards">${
  choices.map((c,i)=>{const o=inf(c);return `<button class="card" onclick="pick(${i})"><span>${o.i}</span><b>${o.n}</b><small>${o.g}</small><i>${o.d}</i></button>`}).join('')}</div></div>`);
}
function pick(i){if(state==='orb')return orbPick(i);const c=choices[i];if(!c||state!=='levelup')return;
 if(c.t==='w'){if(P.w[c.k])P.w[c.k].l++;else P.w[c.k]={l:1,cd:.5}}
 else if(c.t==='p'){P.pas[c.k]=(P.pas[c.k]||0)+1;recalc()}
 else P.hp=Math.min(P.max,P.hp+30);
 hideOv();state='play';addXp(0)} // addXp(0) encadeia outro nível se houver XP sobrando

function drawStructs(X,Y){for(const s of structs){const x=X(s),y=Y(s);
 if(s.k==='t'){const frame=s.kick>0?1:0,kx=s.kick>0?-Math.sin(t*40)*2:0,ky=s.kick>0?Math.abs(Math.sin(t*40))*1.5:0;if(!drawAttackFrame('atk-turret-',2,frame,x+kx,y+ky,48,48)){circ(x+kx,y-8+ky,9,'#7a4a2a');circ(x+kx,y-18+ky,6,'#8a5a3a');circ(x-4+kx,y-24+ky,3,'#8a5a3a');circ(x+4+kx,y-24+ky,3,'#8a5a3a');ctx.fillStyle='#ffd23f';ctx.fillRect(x+4+kx,y-12+ky,10,3)}
  if(s.life<3){ctx.save();ctx.globalAlpha=.55+.45*Math.abs(Math.sin(t*18));ctx.strokeStyle='#ff9a3a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,24,0,TAU);ctx.stroke();ctx.restore()}
 }
 else if(s.k==='m'){const armed=s.age>.6,frame=armed&&Math.floor(t*10)%2?1:0;if(!drawAttackFrame('atk-mine-',2,frame,x,y,32,32)){circ(x,y,7,'#2a2238');circ(x,y,3,armed&&Math.floor(t*6)%2?'#ff2a2a':'#6b4a9a')}
  if(armed){ctx.save();ctx.strokeStyle=`rgba(255,80,70,${.35+.35*Math.sin(t*12)})`;ctx.lineWidth=1.5;ctx.setLineDash([3,4]);ctx.beginPath();ctx.arc(x,y,30,0,TAU);ctx.stroke();ctx.setLineDash([]);ctx.restore()}
 }
 else{const k=Math.min(1,s.age/1.2),frame=Math.floor(k*4),shake=k>.55&&k<1?Math.sin(t*35)*2*(k/.35):0;if(!drawAttackFrame('atk-box-',4,frame,x+shake,y,32,32)){ctx.fillStyle='#6b2a9a';ctx.fillRect(x-10+shake,y-16,20,16);circ(x+shake,y-20-k*6*Math.abs(Math.sin(t*20)),6,'#ffd23f')}
  if(k>.45){ctx.save();ctx.strokeStyle=`rgba(255,210,80,${.25+.35*k})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,26+k*12,0,TAU);ctx.stroke();ctx.restore()}}}}
