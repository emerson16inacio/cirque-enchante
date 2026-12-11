// Testes automáticos do Cirque Enchanté.   Uso:  node tests/run.js
// Carrega cada arquivo de src/ como um script separado (na ordem do index.html, como o navegador),
// simula o navegador sem tela e roda as verificações. Também confere se as imagens citadas existem.
const fs=require('fs'),path=require('path'),vm=require('vm'),root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const files=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
const refs=[...fs.readFileSync(path.join(root,'src/04_assets.js'),'utf8').matchAll(/"(assets\/[^"]+)"/g)].map(m=>m[1]);
const bossDirs=['east','south-east','south','south-west','west','north-west','north','north-east'];
for(const dir of bossDirs){
 refs.push(`assets/enemies/Mestre de Cerimônias/rotations/${dir}.png`);
 for(let frame=0;frame<8;frame++)refs.push(`assets/enemies/Mestre de Cerimônias/animations/Walking/${dir}/frame_${String(frame).padStart(3,'0')}.png`);
 for(let frame=0;frame<16;frame++)refs.push(`assets/enemies/Mestre de Cerimônias/animations/Two_Punch_Combo/${dir}/frame_${String(frame).padStart(3,'0')}.png`);
}
const missing=refs.filter(p=>!fs.existsSync(path.join(root,p)));
const quiet=(f)=>(...a)=>{if(String(a[0]).includes('transição inválida'))return;f(...a)};
const sb={console:{log:quiet(console.log),warn:quiet(console.warn),error:console.error},setTimeout,clearTimeout,performance,Promise,Math,JSON,navigator:{},process};
vm.createContext(sb);
vm.runInContext(`
const ctxP=new Proxy(function(){},{get:(t,k)=>k==='measureText'?()=>({width:10}):k==='createRadialGradient'?()=>({addColorStop(){}}):ctxP,set:()=>true,apply:()=>ctxP});
const el=new Proxy({},{get:(t,k)=>k==='getContext'?()=>ctxP:(k in t?t[k]:()=>el),set:(t,k,v)=>{t[k]=v;return true}});
var document={getElementById:()=>el,createElement:()=>el,body:{appendChild(){}}};
var window={addEventListener(){}},innerWidth=1000,innerHeight=700,devicePixelRatio=1,location={hash:''};
var addEventListener=()=>{},requestAnimationFrame=()=>{};
var _ls={};var localStorage={getItem:k=>_ls[k]||null,setItem:(k,v)=>{_ls[k]=v}};
class Image{set src(v){this._s=v;setTimeout(()=>this.onload&&this.onload(),0)}}
`,sb);
for(const f of files){try{vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),sb,{filename:f})}catch(e){console.log('FALHA ao carregar '+f+': '+e.message.split('\n')[0]);process.exit(1)}}
console.log('OK    '+files.length+' scripts carregaram em ordem (como no navegador)');
console.log(missing.length?'FALHA imagens ausentes: '+missing.join(', '):'OK    '+refs.length+' arquivos de imagem referenciados existem em assets/');
const checks=`
;(async()=>{
const out=[];const ck=(n,v)=>out.push((v?'OK    ':'FALHA ')+n);const near=(a,b,e=1e-6)=>Math.abs(a-b)<e;const bh=e=>e.hp/(e.elite?4:1);const bossDirs=['east','south-east','south','south-west','west','north-west','north','north-east'];
const outside=(o,x,y,r)=>{const p=pushOut(o,x,y,r);return !p||Math.hypot(p[0]-x,p[1]-y)<.05}; // fora do obstáculo (tolerância de arredondamento)
const quietWorld=()=>{trapT=1e9;BAL.spawnBase=0;BAL.spawnPerWave=0;enemies.length=0;eb.length=0;traps.length=0;P.w={};P.hp=P.max=1000;P.inv=0;state='play'}; // isola o teste: sem hordas, sem armas
const run=(sec)=>{for(let i=0;i<Math.round(sec/.05);i++){P.inv=Math.min(P.inv,0)+(P.inv>0?0:0);update(.05)}};
await new Promise(r=>setTimeout(r,60));
const SB0={spawnBase:BAL.spawnBase,spawnPerWave:BAL.spawnPerWave};
SAVE.wipe();start();
// ---- fórmulas de escala ----
ck('vida W=10 -> x5.5',near(hpMul(10),5.5));ck('vida W=20 -> x16',near(hpMul(20),16));ck('dano W=10 -> x2',near(dmgMul(10),2));
PH.cfg.eliteChance=0;t=0;enemies.length=0;spawn('clown',500,0);ck('clown onda 1 = base*1.18',near(bh(enemies[0]),ET.clown.hp*hpMul(1),1e-3));
t=540;enemies.length=0;spawn('clown',500,0);ck('clown onda 10 = base*5.5',near(bh(enemies[0]),ET.clown.hp*5.5,1e-3));
SAVE.d.phase=1;PH=PHASES[1];const el0=PH.cfg.eliteChance;PH.cfg.eliteChance=0;t=0;enemies.length=0;spawn('clown',500,0);
ck('fase 2 onda 1 usa W=1+carry e multiplicador da fase',near(bh(enemies[0]),ET.clown.hp*hpMul(1+BAL.phaseWaveCarry)*PH.cfg.enemyHealthMultiplier,1e-3));PH.cfg.eliteChance=el0;SAVE.d.phase=0;PH=PHASES[0];
// ---- dano das armas ----
ST={...BASE_STATS};ck('arma nível 1 sem atributos = base',near(wd('whip',1),WP.whip.base));
ST={...BASE_STATS,melee:10,dmgPct:20};ck('(base+10)*1.2',near(wd('whip',1),(WP.whip.base+10)*1.2));
ST={...BASE_STATS};ck('nível 5 = base*2.2',near(wd('whip',5),WP.whip.base*2.2));
// ---- itens e sinergias ----
SAVE.d.inv={fosforo:3};recalc();ck('3 itens de fogo ativam Pirotecnia (+4 elemental)',ST.elemental===10&&activeCombos().some(c=>c.c.tag==='fogo'));
ck('trade-off aplicado (vida máx. 100-9)',ST.maxHp===91);SAVE.d.inv={};recalc();
// ---- loja ----
SAVE.wipe();ck('catálogo inicial = itens comuns + chicote',ITEMS.filter(i=>i.t===1).every(i=>SAVE.d.unlocked[i.id])&&SAVE.d.unlocked['w:whip']&&!SAVE.d.unlocked.mestre);
SAVE.d.pool=null;ensurePool();const unl=Object.keys(SAVE.d.unlocked).length;
ck('pool ~60% do catálogo desbloqueado ('+SAVE.d.pool.length+'/'+unl+')',SAVE.d.pool.length===Math.ceil(unl*.6)&&SAVE.d.pool.every(id=>SAVE.d.unlocked[id]));
ck('loja: até 6 itens, sem repetir',(()=>{const r=rollShop();return r.length<=6&&new Set(r.map(e=>e.id)).size===r.length})());
SAVE.d.candy=100000;for(const it of ITEMS)SAVE.d.unlocked[it.id]=1;for(const k in WP)SAVE.d.unlocked['w:'+k]=1;SAVE.d.pool=ITEMS.map(i=>i.id).concat(Object.keys(WP).map(k=>'w:'+k));
shopRoll=[{id:'mestre'}];buy(0);buy(0);ck('item de limite 1 só uma vez',SAVE.d.inv.mestre===1);
ck('item maximizado sai da loja',!Array.from({length:30},()=>rollShop()).flat().some(e=>e.id==='mestre'));
shopRoll=[{id:'w:holy'}];for(let i=0;i<7;i++)buy(0);ck('arma sobe até o nível 5 e para',SAVE.d.wlv.holy===5);
ck('arma maximizada sai da loja',!Array.from({length:30},()=>rollShop()).flat().some(e=>e.id==='w:holy'));
SAVE.d.candy=3;shopRoll=[{id:'ferro'}];const bf=JSON.stringify(SAVE.d.inv);buy(0);ck('compra sem saldo é bloqueada',JSON.stringify(SAVE.d.inv)===bf);
// ---- Esfera Mágica ----
SAVE.wipe();start();ck('sem compras: esfera vazia',orbPool().length===0);
SAVE.d.owned={trevo:1,'w:bell':1};const ids=new Set();for(let i=0;i<200;i++)orbPool().forEach(e=>ids.add(e.id));ck('esfera só oferece o que já foi comprado',ids.size===2&&ids.has('trevo')&&ids.has('w:bell'));
state='play';openOrb();const c0=choices[0];orbPick(0);ck('esfera dá efeito temporário',c0.kind==='i'?P.tmp[c0.id]===1:P.w[c0.k].l>=1);
reset();ck('efeito da esfera some no reset da fase',Object.keys(P.tmp).length===0);
// ---- morte, lobby e banco ----
SAVE.wipe();start();SAVE.d.candy=200;kills=100;curWave=5;const rw=runReward(false);ck('recompensa de morte = 50% doces + ondas + abates',rw===Math.round(100+30+5));
SAVE.d.inv={trevo:2};SAVE.d.owned={trevo:1};SAVE.d.unlocked.estrela=1;state='play';lose();
ck('morte: itens/doces/fase zeram e pool re-sorteia',SAVE.d.candy===0&&Object.keys(SAVE.d.inv).length===0&&SAVE.d.phase===0&&SAVE.d.pool===null);
ck('morte: coleção e banco permanecem',SAVE.d.owned.trevo===1&&SAVE.d.unlocked.estrela===1&&SAVE.d.bank===rw);
state='over';lobby();ck('lobby abre após a derrota',state==='lobby');
SAVE.d.bank=100;const b0=SAVE.d.bank;unlockItem('mestre');ck('item T4 (320) sem saldo: bloqueado',!SAVE.d.unlocked.mestre&&SAVE.d.bank===b0);
unlockItem('ferro');ck('item T2 custa 90 e entra no catálogo',SAVE.d.unlocked.ferro===1&&SAVE.d.bank===b0-90);
ck('desbloquear não libera a Esfera (precisa comprar)',!orbPool().some(e=>e.id==='ferro'));
// ---- combate ----
start();ST={...BASE_STATS,dodge:60};let ev=0;for(let i=0;i<2000;i++){P.hp=100;P.inv=0;hitPlayer(10);if(P.hp===100)ev++;state='play'}
ck('esquiva 60% (obs '+ev/20+'%)',ev>1050&&ev<1350);ST={...BASE_STATS,dodge:200};ev=0;for(let i=0;i<2000;i++){P.hp=100;P.inv=0;hitPlayer(10);if(P.hp===100)ev++;state='play'}ck('esquiva limitada a 60%',ev<1350);
ST={...BASE_STATS,armor:15};P.hp=100;P.inv=0;hitPlayer(20);ck('armadura 15 reduz 20 -> 10',near(P.hp,90));
ST={...BASE_STATS,armor:-15};P.hp=100;P.inv=0;hitPlayer(20);ck('armadura negativa aumenta o dano (x1.5)',near(P.hp,70));
ST={...BASE_STATS,lifeSteal:100};P.hp=50;lsT=0;enemies.length=0;spawn('clown',50,0);enemies[0].hp=1e6;hurt(enemies[0],1);ck('roubo de vida cura 1',P.hp===51);hurt(enemies[0],1);ck('cooldown do roubo de vida',P.hp===51);
start();recalc();ST.harvest=10;let c1=SAVE.d.candy;endWave(1);ck('colheita onda 1 = 10*2',SAVE.d.candy-c1===20);
c1=SAVE.d.candy;endWave(10);ck('colheita onda 10 = +45%',SAVE.d.candy-c1===Math.round(20*1.45));
SAVE.d.phase=1;c1=SAVE.d.candy;endWave(10);ck('colheita decai após a onda 12',SAVE.d.candy-c1===Math.round(20*1.55*Math.pow(.9,10+BAL.phaseWaveCarry-12)));SAVE.d.phase=0;
start();structs.length=0;projs.length=0;enemies.length=0;ST={...BASE_STATS,engineering:16};WP.turret.fire(1);spawn('clown',P.x+120,P.y);enemies[0].hp=1e6;
for(let i=0;i<30;i++){for(const s of structs)s.cd=Math.min(s.cd,0);update(.05);ST={...BASE_STATS,engineering:16}}
ck('torre atira e fere',enemies[0].hp<1e6);ck('dano da torre escala com engenharia',near(wd('turret',1),WP.turret.base+16*WP.turret.scale.engineering));
start();enemies.length=0;spawn('clown',P.x,P.y+60);enemies[0].hp=1e6;P.face=0;const h_=enemies[0].hp;WP.whip.fire(1);ck('chicote mira sozinho no inimigo mais próximo',enemies[0].hp<h_);
state='play';reset();state='play';openLevelUp();ck('level-up: 3 opções e ao menos 1 arma',choices.length===3&&choices.some(c=>c.t==='w'));state='play';
// ---- visualização ----
start();enemies.length=0;ftx.length=0;spawn('clown',P.x+40,P.y);enemies[0].hp=1e6;P.crit=0;hurt(enemies[0],25);ck('número de dano aparece',ftx.some(f=>f.s===25));
P.w={};enemies.length=0;for(let i=0;i<30;i++)update(.05);ck('textos flutuantes expiram',ftx.length===0);
let okv=true;try{state='play';togglePause();ck('pausa mostra atributos e armas',state==='pause'&&el.innerHTML.includes('Atributos')&&el.innerHTML.includes('Armas'));helpScreen(true);helpScreen();menu();render();togglePause()}catch(e){okv=false;console.log(e.stack)}ck('pausa/ajuda/menu/render sem erro',okv);
// ---- múmia com sprite ----
start();let okm=['east','north','north-east','north-west','south','south-east','south-west'].every(k=>ASSETS.get('mummy-'+k+'-7')&&ASSETS.get('mummy-'+k+'-0'));try{enemies.length=0;for(const [dx,dy] of[[-90,0],[90,0],[0,90],[0,-90],[70,-70],[-70,-70],[70,70],[-70,70]]){spawn('mummy',P.x+dx,P.y+dy);const m=enemies[enemies.length-1];m.hit=.1;drawEnemy(m,100,100);m.hit=0;for(let i=0;i<20;i++){t+=.07;drawEnemy(m,100,100)}}}catch(e){okm=false;console.log(e.stack)}ck('múmia desenhada nas 8 direções (quadros, espelho e flash)',okm);

// ---- chefe da fase 1 com sprite ----
let okb=bossDirs.every(dir=>ASSETS.get('boss-idle-'+dir)&&ASSETS.get('boss-walk-'+dir+'-0')&&ASSETS.get('boss-walk-'+dir+'-7')&&ASSETS.get('boss-attack-'+dir+'-0')&&ASSETS.get('boss-attack-'+dir+'-15'));
try{PH=PHASES[0];const b={k:'boss',boss:true,x:0,y:0,r:40,hp:100,mhp:100,hit:0,ph:0,dash:0,warn:0};enemies.length=0;enemies.push(b);
 for(let i=0;i<8;i++){const a=i*Math.PI/4;P.x=Math.cos(a)*100;P.y=Math.sin(a)*100;drawEnemy(b,100,100);b.dash=.3;drawEnemy(b,100,100);b.dash=0;b.warn=.5;drawEnemy(b,100,100);b.warn=0;b.punchX=Math.cos(a);b.punchY=Math.sin(a);b.punch=.3;drawEnemy(b,100,100);b.punch=0;b.punchWarn=.3;drawEnemy(b,100,100);b.punchWarn=0}
 b.hit=.1;drawEnemy(b,100,100)}catch(e){okb=false;console.log(e.stack)}
ck('chefe da fase 1 usa rotações, caminhada, combo e flash nas 8 direções',okb);
let okPower=false;
try{PH=PHASES[0];eb.length=0;const be={x:0,y:0,hp:100,mhp:100,dm:22,dc:1,warn:.01,dash:0,wx:0,wy:1};bossAI(be,.02,100,0,100);
 const volley=eb.slice(),power=volley.find(b=>b.power),cards=volley.filter(b=>b.sprite==='boss-radial-card'),card=cards[0];
 const originalCards=cards.filter(b=>b.r===9&&b.dm===be.dm*.55&&Math.abs(Math.hypot(b.vx,b.vy)-340)<.001),extraCards=cards.filter(b=>b.r===8&&b.dm===be.dm*.4&&Math.abs(Math.hypot(b.vx,b.vy)-320)<.001);
 okPower=volley.length===13&&power&&Math.abs(power.vx)<1&&power.vy>0&&power.sprite==='boss-central-star'&&power.spriteSize===72&&cards.length===12&&volley.every(b=>b===power||b.sprite==='boss-radial-card')&&cards.every(b=>b.spriteSize===28&&b.life===1.5)&&originalCards.length===6&&extraCards.length===6;
 quietWorld();t=0;bossOn=true;P.x=power.x+power.vx*.05;P.y=power.y+power.vy*.05;eb=[power];const hpBefore=P.hp;update(.05);okPower=okPower&&P.hp<hpBefore&&eb.length===0;
 quietWorld();t=0;bossOn=true;ST={...BASE_STATS,dodge:0};P.x=card.x+card.vx*.05;P.y=card.y+card.vy*.05;eb=[card];const cardHpBefore=P.hp;update(.05);okPower=okPower&&P.hp<cardHpBefore&&eb.length===0;
}catch(e){okPower=false;console.log(e.stack)}
ck('ataque central: estrela e 12 cartas usam sprites próprios e causam dano',okPower);
let okFist=false;
try{PH=PHASES[0];eb.length=0;const be={x:0,y:0,dm:22,dc:10,punchWarn:.01,punchCd:10,punchX:0,punchY:1};const stopped=bossAI(be,.02,100,0,100);
 for(let i=0;i<9;i++)bossAI(be,.02,100,0,100);
 const balls=eb.slice();okFist=stopped[0]===0&&stopped[1]===0&&balls.length===5&&Math.abs(balls[2].vx)<1&&balls[2].vy>0&&balls.every(b=>b.sprite==='boss-combo-orb'&&b.spriteSize===24);
 quietWorld();t=0;bossOn=true;ST={...BASE_STATS,dodge:0};P.x=balls[2].x+balls[2].vx*.05;P.y=balls[2].y+balls[2].vy*.05;eb=[balls[2]];const hpBefore=P.hp;update(.05);okFist=okFist&&P.hp<hpBefore;
}catch(e){okFist=false;console.log(e.stack)}
ck('combo Two_Punch_Combo: cinco orbes mantêm o dano',okFist);
let okRadial=false;
try{PH=PHASES[0];eb.length=0;fireBossRadial({x:12,y:-4,rage:false});const ring=eb.slice();
 okRadial=ring.length===14&&ring.every(b=>b.sprite==='boss-radial-card'&&b.spriteSize===28&&b.dm===12&&b.life===5&&b.r===7&&Math.abs(Math.hypot(b.vx,b.vy)-170)<.001);
}catch(e){okRadial=false;console.log(e.stack)}
ck('ataque radial do chefe: 14 cartas preservam velocidade e dano',okRadial);
let okOtherRadial=false;
try{const other=PHASES.find(p=>p.boss.look!=='clown');if(other){PH=other;eb.length=0;fireBossRadial({x:0,y:0,rage:false});okOtherRadial=eb.length===14&&eb.every(b=>!b.sprite&&b.dm===12&&b.life===5&&Math.abs(Math.hypot(b.vx,b.vy)-170)<.001)}}catch(e){okOtherRadial=false;console.log(e.stack)}
ck('outros chefões mantêm os projéteis radiais originais',okOtherRadial);

// =================== NOVOS: configurações ===================
SAVE.wipe();start();
setOpt('mute',true,'menu()',1);ck('configuração: mudo desliga os sons',SFXon===false&&SAVE.d.set.mute===true);setOpt('mute',false,'menu()',1);ck('configuração: som volta',SFXon===true);
setOpt('diff',1.2,'menu()',1);ck('configuração: dificuldade muda BAL.diff',BAL.diff===1.2);setOpt('diff',1,'menu()',1);
setOpt('nums',false,'menu()',1);ftx.length=0;ftxt(0,0,'x');ck('configuração: números de dano desligados',ftx.length===0);setOpt('nums',true,'menu()',1);ftxt(0,0,'x');ck('configuração: números ligados',ftx.length===1);
setOpt('vol',.3,'menu()',1);ck('configuração: volume salvo',near(SAVE.d.set.vol,.3));
SAVE.wipe();ck('reiniciar progresso mantém as configurações',near(SAVE.d.set.vol,.3));
SAVE.d.set.diff=.85;SAVE.newRun();ck('fim de run mantém as configurações',SAVE.d.set.diff===.85);SAVE.d.set.diff=1;
let oks=true;try{settingsScreen('menu()');ck('tela de configurações abre',el.innerHTML.includes('Dificuldade')&&el.innerHTML.includes('Volume'));settingsScreen('pausePanel()')}catch(e){oks=false;console.log(e.stack)}ck('tela de configurações sem erro',oks);
setOpt('shake',false,'menu()',1);shake=1;render();setOpt('shake',true,'menu()',1);

// =================== NOVOS: ícones por imagem ===================
const ic0=ASSETS.img['icon-w-whip'];delete ASSETS.img['icon-w-whip'];
ck('ícone: sem arquivo usa o emoji',icon('w-whip','E')==='E');
ASSETS.img['icon-w-whip']={src:'assets/icons/w-whip.png'};ck('ícone: com arquivo usa a imagem',icon('w-whip','E').includes('<img')&&icon('w-whip','E').includes('w-whip.png'));
const it0=ITEMS[0];delete ASSETS.img['icon-i-'+it0.id];delete ASSETS.img['icon-t-'+it0.tags[0]];ck('ícone de item: sem imagem usa o emoji do tag',iconItem(it0)===ICON[it0.tags[0]]);
ASSETS.img['icon-t-'+it0.tags[0]]={src:'t.png'};ck('ícone de item: cai para a imagem do tag',iconItem(it0).includes('t.png'));
ASSETS.img['icon-i-'+it0.id]={src:'i.png'};ck('ícone de item: imagem própria vence',iconItem(it0).includes('i.png'));
let oki=true;try{drawIcon('w-whip','E',10,10,24);ASSETS.img['icon-candy']={};drawGem({candy:3,ph:1},50,50);drawGem({orb:1},50,50);render()}catch(e){oki=false;console.log(e.stack)}ck('ícones no canvas (HUD e itens do chão) sem erro',oki);
delete ASSETS.img['icon-w-whip'];delete ASSETS.img['icon-candy'];delete ASSETS.img['icon-t-'+it0.tags[0]];delete ASSETS.img['icon-i-'+it0.id];
ck('todas as chaves de ícone são únicas e cobrem armas, level-ups, itens e tags',new Set(ICON_KEYS).size===ICON_KEYS.length&&ICON_KEYS.length===Object.keys(WP).length+PS.length+ITEMS.length+Object.keys(ICON).length+5);

// =================== NOVOS: colisão com o cenário ===================
SAVE.d.phase=0;start();quietWorld();
ck('fase 1 tem obstáculos da arte ('+OBS_BG.length+')',OBS_BG.length>=15);
OB=currentObst();const carr=OB[0];P.x=carr.x;P.y=carr.y;update(.05);ck('jogador não fica dentro do carrossel',outside(carr,P.x,P.y,10));
P.x=0;P.y=0;ck('ponto inicial (centro da praça) está livre',OB.every(o=>outside(o,0,0,10)));
// empurrar o jogador contra o portão: não atravessa
const gate=OB.find(o=>o.k==='r'&&o.hw>300&&o.y<-200)||OB[1];P.x=gate.x;P.y=gate.y+gate.hh+60;keys.KeyW=true;for(let i=0;i<80;i++){P.inv=0;update(.05)}keys.KeyW=false;
ck('jogador andando para cima não atravessa o obstáculo do topo',OB.every(o=>outside(o,P.x,P.y,9)));
quietWorld();enemies.length=0;const rect=OB.find(o=>o.k==='r'&&o.hw<100&&o.hh<100&&o.hw>60);spawn('clown',rect.x,rect.y);enemies[0].hp=1e9;update(.05);ck('inimigo nascido dentro do obstáculo é empurrado para fora',outside(rect,enemies[0].x,enemies[0].y,enemies[0].r*.7));
quietWorld();enemies.length=0;spawn('bat',rect.x,rect.y);const bx=enemies[0].x;enemies[0].hp=1e9;update(.05);ck('morcego (voador) ignora colisão',pushOut(rect,enemies[0].x,enemies[0].y,5)!==null||Math.abs(enemies[0].x-bx)<40);
SAVE.d.phase=2;start();quietWorld();P.x=500;P.y=500;OB=currentObst();ck('fase procedural gera obstáculos (lápides, troncos, postes)',OB.length>20);
const c_=OB.find(o=>o.k==='c');P.x=c_.x;P.y=c_.y;update(.05);ck('fase procedural: jogador é empurrado para fora de lápide/tronco',outside(c_,P.x,P.y,10));
SAVE.d.phase=1;start();quietWorld();P.x=400;P.y=400;OB=currentObst();ck('circo gera obstáculos das atrações',OB.some(o=>o.k==='e'));
for(const o of [{k:'c',x:0,y:0,r:10},{k:'e',x:0,y:0,rx:20,ry:10},{k:'r',x:0,y:0,hw:15,hh:15}])ck('pushOut devolve ponto fora ('+o.k+')',(()=>{const p=pushOut(o,1,1,5);return p&&pushOut(o,p[0]+.01*Math.sign(p[0]-o.x||1),p[1],5-.1)===null})());

// =================== NOVOS: armadilhas ===================
const hpOf=()=>P.hp;
for(const type of Object.keys(TRAPDEF)){
 const d=TRAPDEF[type];SAVE.d.phase=0;start();quietWorld();P.x=0;P.y=0;OB=[];t=100;
 if(d.kind==='knife'){addTrap(type,P.x-310,P.y,{ang:0});run(d.warn*.8);ck('armadilha '+type+': nenhuma faca antes do aviso acabar',eb.length===0&&hpOf()===1000);run(d.warn*.4);ck('armadilha '+type+': faz as facas depois do aviso',eb.length>0);for(let i=0;i<50;i++){P.inv=0;update(.05)}ck('armadilha '+type+': facas atingem o jogador na linha',hpOf()<1000);continue}
 if(d.kind==='balloon'){addTrap(type,P.x+200,P.y);run(.5);ck('armadilha '+type+': balão fica parado se ninguém chega perto',traps[0]&&traps[0].st==='idle'&&hpOf()===1000);traps[0].x=P.x;traps[0].y=P.y;run(.1);ck('armadilha '+type+': pavio acende (aviso) ao chegar perto',traps[0]&&traps[0].st==='warn'&&hpOf()===1000);run(d.warn+.2);ck('armadilha '+type+': explode e fere depois do aviso',hpOf()<1000&&traps.length===0);continue}
 addTrap(type,P.x,P.y);run(d.warn*.8);ck('armadilha '+type+': sem dano durante o aviso',hpOf()===1000);run(d.warn*.4+.6);ck('armadilha '+type+': causa dano depois do aviso',hpOf()<1000);
 if(d.kind==='roots')ck('armadilha '+type+': prende o jogador',P.root>0);
}
SAVE.d.phase=0;start();quietWorld();P.x=0;P.y=0;OB=[];addTrap('confetti',P.x+400,P.y);run(6);ck('armadilha longe do jogador não causa dano',hpOf()===1000);
addTrap('spikes',P.x,P.y);run(1.2);const hs=hpOf();P.inv=0;run(.3);ck('espinhos: ciclo repete (aviso, ativo, pausa)',traps.some(a=>a.k==='spikes'&&['warn','act','idle'].includes(a.st)));
// spawner de armadilhas por fase
for(let p=0;p<5;p++){SAVE.d.phase=p;start();quietWorld();t=590;trapT=0;P.x=0;P.y=0;OB=currentObst();let made=0;for(let i=0;i<400;i++){P.hp=1000;updateTraps(.05);made=Math.max(made,traps.length)}
 const mx=Math.round(PH.cfg.trapDensity*20);ck('fase '+(p+1)+': armadilhas surgem (máx. simultâneo '+made+' de '+mx+') e só do tipo da fase',made>=1&&made<=mx&&traps.every(a=>PH.traps.includes(a.type)||a.sys))}

// =================== NOVOS: habilidades dos inimigos ===================
{enemies.length=0;PH.cfg.eliteChance=0;let on=0,N=400;for(let i=0;i<N;i++){spawn('clown',500,0);const e=enemies[enemies.length-1];e.ac=0;abil(e,.05,500,0,500);if(e.sk)on++}ck('só parte dos inimigos usa habilidades (abilChance ~'+Math.round(on/N*100)+'%)',Math.abs(on/N-BAL.abilChance)<.1)}
const setup=(k,dist,extra={})=>{SAVE.d.phase=0;PH.cfg.eliteChance=0;start();quietWorld();OB=[];P.x=0;P.y=0;spawn(k,dist,0);const e=enemies[0];e.hp=e.mhp=1e9;e.ac=0;e.sk=true;Object.assign(e,extra);return e};
{const e=setup('clown',200,{role:'charger'});update(.05);const x0=e.x;ck('palhaço: avisa antes da investida (parado em aviso)',e.st==='warn');for(let i=0;i<5;i++)update(.05);ck('palhaço: não anda durante o aviso',near(e.x,x0,1));
 for(let i=0;i<12;i++){P.inv=1;update(.05)}ck('palhaço: investe depois do aviso (muito mais rápido)',e.st==='dash'||e.x<x0-60);}
{const e=setup('clown',300,{role:'thrower'});update(.05);ck('palhaço lançador: joga bomba (armadilha de explosão com aviso)',traps.some(a=>a.type==='blast'&&a.sys));}
{const e=setup('vamp',250);update(.05);ck('vampiro: avisa antes da investida',e.st==='warn');}
{const e=setup('vamp',20,{drain:true});e.hp=100;e.mhp=1000;P.inv=0;P.hp=P.max=1000;update(.05);ck('vampiro com dreno: cura ao atacar',e.hp>100);}
{const e=setup('wolf',300);update(.05);ck('lobisomem: avisa antes do salto',e.st==='warn');}
{const e=setup('mummy',90);update(.05);ck('múmia: avisa antes de prender',e.st==='warn'&&!(P.root>0));for(let i=0;i<14;i++){P.inv=1;update(.05)}ck('múmia: bandagem prende o jogador',P.root>0||e.st==null);}
{const e=setup('witch',350);e.ac2=0;update(.05);ck('bruxa: cria poça de veneno com aviso',traps.some(a=>a.type==='poison'));ck('bruxa: invoca morcegos',enemies.filter(x=>x.k==='bat').length>=2);}
ck('jogador preso anda mais devagar',(()=>{start();quietWorld();P.root=1;P.x=0;P.y=0;keys.KeyD=true;update(.1);const a=P.x;P.root=0;P.x=0;update(.1);keys.KeyD=false;return a<P.x*.5})());

// =================== limites da câmera no mapa ===================
SAVE.d.phase=0;PH=PHASES[0];setMap();innerWidth=4000;innerHeight=2400;resize();
ck('câmera não enxerga além da imagem em telas grandes',W<=LX*2+1e-6&&H<=LY*2+1e-6);
ck('câmera fica dentro das bordas mesmo com tremor',near(cameraStart(-LX-100,W,LX,-30),-LX)&&near(cameraStart(LX+100,W,LX,30),LX-W)&&near(cameraStart(-LY-100,H,LY,-30),-LY)&&near(cameraStart(LY+100,H,LY,30),LY-H));
innerWidth=1000;innerHeight=700;resize();

// =================== 5 fases (partida simulada com armadilhas e habilidades) ===================
BAL.spawnBase=SB0.spawnBase;BAL.spawnPerWave=SB0.spawnPerWave;
ck('o jogo tem 5 fases',PHASES.length===5);ck('última fase = Verdadeiro Drácula',PHASES[4].boss.name==='O Verdadeiro Drácula');
for(let p=0;p<5;p++){SAVE.d.phase=p;state='play';PH=PHASES[p];start();let ok=true,tr=0;try{for(let i=0;i<1500;i++){while(state==='levelup'||state==='orb')pick(0);P.hp=P.max;update(.05);tr=Math.max(tr,traps.length);if(i%250===0)render()}
 for(const e of enemies)if(e.k!=='bat'&&rs(e.k)===null)ok=false;render();t=PH.cfg.duration;while(state==='levelup'||state==='orb')pick(0);update(.05);if(!boss)ok=false;state='play';for(let i=0;i<60;i++){while(state==='levelup'||state==='orb')pick(0);update(.05);P.hp=P.max}render();
 hurt(boss,1e9);if(state!=='phasedone')ok=false}catch(e){ok=false;console.log(e.stack)}ck('fase '+(p+1)+' ('+PHASES[p].name+'): 75 s de jogo, armadilhas (máx. '+tr+'), chefão, desenho e vitória',ok&&tr>=1)}
SAVE.d.phase=4;gameComplete();ck('final do jogo leva ao lobby com recompensa',state==='complete'&&SAVE.d.phase===0&&SAVE.d.bank>0);lobby();ck('lobby abre após a vitória',state==='lobby');
console.log(out.join('\\n'));const f=out.filter(x=>x.startsWith('FALHA')).length;console.log('\\nTOTAL OK:',out.length-f,' FALHAS:',f);process.exitCode=f?1:0;
})().catch(e=>{console.log('ERRO',e.stack);process.exitCode=1})
`;
vm.runInContext(checks,sb,{filename:'checks'});
