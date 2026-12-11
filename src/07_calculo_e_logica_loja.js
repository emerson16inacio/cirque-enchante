// ===== 07_calculo_e_logica_loja.js: recalc(), fórmulas por onda, colheita e lógica de sorteio/compra da loja =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ---------- recalc: soma itens da run + itens temporários (Esfera) + level-ups + sinergias ---------- */
function tagCounts(){const g={};for(const it of ITEMS){const n=(SAVE.d.inv[it.id]||0)+(P.tmp?(P.tmp[it.id]||0):0);if(n)for(const x of it.tags)g[x]=(g[x]||0)+n}return g}
function activeCombos(){const g=tagCounts(),o=[];for(const c of COMBOS)for(const[n,fx]of c.at)if((g[c.tag]||0)>=n)o.push({c,n,fx});return o}
function recalc(){
 const o={...BASE_STATS},add=(fx,m=1)=>{for(const k in fx)o[k]=(o[k]||0)+fx[k]*m};
 for(const it of ITEMS){const n=(SAVE.d.inv[it.id]||0)+(P.tmp[it.id]||0);if(n)add(it.fx,n)}
 for(const a of activeCombos())add(a.fx);
 for(const p of PS)if(P.pas[p.id])add(p.fx,P.pas[p.id]);
 const was=P.max;ST=o;P.max=Math.max(20,Math.round(o.maxHp));if(P.max>was)P.hp+=P.max-was;P.hp=Math.min(P.hp,P.max);
 P.spd=150*Math.max(.4,1+o.speed/100);P.mag=Math.max(.3,1+o.pickup/100);P.cdm=1/Math.max(.4,1+o.attackSpeed/100);P.crit=Math.max(0,o.crit)/100}
function applyLoadout(){P.tmp={};P.pas={};for(const k in SAVE.d.wlv)P.w[k]={l:SAVE.d.wlv[k],cd:.5};P.w[STARTER_WEAPON]=P.w[STARTER_WEAPON]||{l:1,cd:.5};recalc();P.hp=P.max}
function dropCandy(e,tier){const[a,b]=CFG.candy[tier];let v=RI(a,b)*(1+Math.max(0,ST.luck)/100);
 if(Math.random()<Math.max(0,ST.luck)*.004)v*=2; // evento de sorte: doce dobrado
 gems.push({x:e.x+R(-8,8),y:e.y+R(-8,8),candy:Math.max(1,Math.round(v)),ph:R(0,TAU)})}
function gainCandy(n){SAVE.d.candy+=n}

/* ---------- ondas: escala dos monstros e colheita ---------- */
const rs=k=>{const r=PH.roster.find(x=>x[0]===k);return r?r[1]:null}; // início (s) de cada inimigo na fase
const waveNum=()=>Math.min(Math.floor(PH.cfg.duration/BAL.waveLen),Math.floor(t/BAL.waveLen)+1);
const scaleW=()=>waveNum()+SAVE.d.phase*BAL.phaseWaveCarry; // W usado nas fórmulas de vida/dano
const hpMul=W=>1+BAL.hpLin*W+BAL.hpQuad*W*W,dmgMul=W=>1+BAL.dmgLin*W;
function endWave(w){if(ST.harvest<=0)return; // colheita: cresce 5%/onda até a 12, depois decai 10%/onda
 const W=w+SAVE.d.phase*BAL.phaseWaveCarry,g=W<=BAL.harvPeak?1+BAL.harvGrow*(W-1):(1+BAL.harvGrow*(BAL.harvPeak-1))*Math.pow(1-BAL.harvDecay,W-BAL.harvPeak),n=Math.round(ST.harvest*BAL.harvMul*g);
 if(n>0){gainCandy(n);setBanner('Colheita: +'+n+' doces')}}

/* ---------- loja: pool sorteado por run, remoção de itens esgotados, raridade por sorte ---------- */
function ensurePool(){if(SAVE.d.pool)return;const ids=[...ITEMS.map(i=>i.id),...Object.keys(WP).map(k=>'w:'+k)].filter(id=>SAVE.d.unlocked[id]);ids.sort(()=>Math.random()-.5);
 SAVE.d.pool=ids.slice(0,Math.ceil(ids.length*BAL.poolFraction));SAVE.save()} // o Doceiro NÃO vende tudo: só ~60% do catálogo nesta run
function entry(id){if(id.startsWith('w:')){const k=id.slice(2);if(!WP[k])return null;const l=SAVE.d.wlv[k]||(k===STARTER_WEAPON?1:0);return{id,kind:'w',k,t:WP[k].t,lvl:l,max:5,maxed:l>=5}}
 const it=ITEMS.find(x=>x.id===id);if(!it)return null;const n=SAVE.d.inv[id]||0;return{id,kind:'i',it,t:it.t,lvl:n,max:it.max,maxed:n>=it.max}}
const shopWave=()=>SAVE.d.phase*BAL.phaseWaveCarry+10;
function rollTier(by,L){const w=shopWave(),W={1:Math.max(8,70-3.5*w-L*.3),2:25+1.5*w+L*.15,3:5+1.6*w+L*.25,4:Math.max(0,(w-6)*.8+L*.2)};
 let tot=0;for(const k in by)if(by[k].length)tot+=W[k]+.01;let r=Math.random()*tot;
 for(const k in by){if(!by[k].length)continue;r-=W[k]+.01;if(r<=0)return +k}return +Object.keys(by).find(k=>by[k].length)}
function rollShop(){ensurePool();const by={1:[],2:[],3:[],4:[]};
 SAVE.d.pool.map(entry).filter(e=>e&&!e.maxed).forEach(e=>by[e.t].push(e)); // maximizados/esgotados saem do pool
 const out=[];for(let i=0;i<CFG.shopSlots&&Object.values(by).some(a=>a.length);i++){const a=by[rollTier(by,ST.luck)];out.push(a.splice(RI(0,a.length-1),1)[0])}return out}
function priceOf(e){const b=e.kind==='w'?WP[e.k].price:e.it.base;return Math.max(1,Math.round(b*(1+BAL.priceInfl*shopWave())*(1+BAL.priceStack*e.lvl)))}
function buy(i){const o=shopRoll[i];if(!o)return;const e=entry(o.id),p=priceOf(e);if(e.maxed||SAVE.d.candy<p){sfx('ouch');return}
 SAVE.d.candy-=p;if(e.kind==='w')SAVE.d.wlv[e.k]=e.lvl+1;else SAVE.d.inv[e.id]=e.lvl+1;
 SAVE.d.owned[e.id]=1; // já comprado alguma vez: agora pode cair na Esfera Mágica
 SAVE.save();sfx('lvl');renderShop()}
function rerollShop(){const c=BAL.rerollBase+BAL.rerollStep*SAVE.d.rr;if(SAVE.d.candy<c){sfx('ouch');return}SAVE.d.candy-=c;SAVE.d.rr++;shopRoll=rollShop();renderShop()}
