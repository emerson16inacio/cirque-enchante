// ===== 06_motor_atributos_armas.js: BAL (balanceamento), atributos, ITEMS, COMBOS, PS (level-up), WP (armas) e ícones =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================================================================
   MOTOR DE ATRIBUTOS, DANO E LOJA (inspirado na lista de itens do Brotato)
   Dano da arma  = (base * (1 + lvStep*(nível-1)) + soma(atributo * escala)) * (1 + %Dano/100)
   Vida do monstro = base * (1 + hpLin*W + hpQuad*W^2)      Dano do monstro = base * (1 + dmgLin*W)
   Armadura: dano recebido * 15/(15+armadura). Esquiva limitada a 60%. Regeneração e colheita seguem curvas do Brotato.
   =================================================================== */
const BAL={ // >>> TODAS as constantes de balanceamento ficam aqui <<<
 waveLen:60,phaseWaveCarry:5, // 10 ondas de 60s por fase; a fase N começa na onda (N-1)*phaseWaveCarry da fórmula (suaviza o salto)
 hpLin:.15,hpQuad:.03,dmgLin:.10,spdPerWave:.008, // escala dos monstros por onda W
 spawnBase:1.5,spawnPerWave:1.2,maxEnemies:300,   // inimigos por segundo = base + perWave*(onda-1)
 diff:1,                                           // multiplicador global de vida dos monstros: 0.85 fácil, 1 normal, 1.2 difícil
 lvStep:.3,critMult:2,armorK:15,dodgeCap:60,lsCd:.12,regenMul:4,
 priceInfl:.05,priceStack:.25,poolFraction:.6,rerollBase:10,rerollStep:8, // loja
 harvMul:2,harvGrow:.05,harvPeak:12,harvDecay:.10,                         // colheita: +5%/onda até a 12, depois -10%/onda
 orbBase:.006,orbElite:.12,orbLuck:.0025,                                  // chance de Esfera Mágica
 permadeath:true,
 abilChance:.5};                                                       // fração dos inimigos que usam habilidades (elites sempre usam)                                                         // false = morrer só repete a fase
let ST={},ftx=[],traps=[],trapT=0,DEVOB=false,structs=[],curWave=0,lsT=0,inBoom=0;
const STAT_NAMES={maxHp:'vida máxima',hpRegen:'regeneração',lifeSteal:'% de roubo de vida',dmgPct:'% de dano',melee:'dano corpo a corpo',ranged:'dano à distância',elemental:'dano elemental',engineering:'engenharia',attackSpeed:'% vel. de ataque',crit:'% de crítico',range:'% de alcance',armor:'armadura',dodge:'% de esquiva',speed:'% de velocidade',luck:'sorte',harvest:'colheita',pickup:'% alcance de coleta',xpGain:'% de XP',eHp:'% vida dos monstros',eDmg:'% dano dos monstros',boom:'% de explosão ao matar',dodgeHeal:'cura ao esquivar',turretBonus:'torre extra'};
const BASE_STATS={maxHp:100,hpRegen:0,lifeSteal:0,dmgPct:0,melee:0,ranged:0,elemental:0,engineering:0,attackSpeed:0,crit:3,range:0,armor:0,dodge:0,speed:0,luck:0,harvest:0,pickup:0,xpGain:0,eHp:0,eDmg:0,boom:0,dodgeHeal:0,turretBonus:0};
ST={...BASE_STATS};
const fxText=fx=>Object.keys(fx).map(k=>{const v=fx[k],n=STAT_NAMES[k]||k;return `${v>0?'+':''}${v}${n[0]==='%'?'':' '}${n}`}).join(', ');
const TIER=['','Comum','Incomum','Raro','Lendário'],ICON={doce:'🍬',fogo:'🔥',circo:'🎪',mecanico:'🔧',sorte:'🍀',vampiro:'🦇',pontaria:'🎯',corrida:'👟'};
// Itens: tier (1-4), preço base, limite de acúmulos, tags (sinergias) e efeitos. Quase todo item tem um ponto fraco (trade-off).
const mk=(id,n,t,base,max,tags,fx)=>({id,n,t,base,max,tags,fx});
const ITEMS=[
 mk('algodao','Algodão-Doce',1,22,5,['doce'],{maxHp:8,hpRegen:1}),
 mk('luvas','Luvas de Palhaço',1,24,5,['circo'],{melee:2,armor:-1}),
 mk('estilingue','Estilingue',1,24,5,['pontaria'],{ranged:2,range:6}),
 mk('fosforo','Caixa de Fósforos',1,22,5,['fogo'],{elemental:2,maxHp:-3}),
 mk('chave','Chave Inglesa',1,22,5,['mecanico'],{engineering:2,melee:-1}),
 mk('trevo','Pé de Coelho',1,20,5,['sorte'],{luck:8,speed:-2}),
 mk('tenis','Tênis Veloz',1,22,4,['corrida'],{speed:6,armor:-1}),
 mk('ima','Ímã de Fliperama',1,20,4,['sorte'],{pickup:30,maxHp:-2}),
 mk('colete','Colete Salva-Vidas',1,25,5,['circo'],{armor:1,speed:-2}),
 mk('pilhas','Pilhas Novas',1,25,4,['mecanico'],{attackSpeed:8,range:-5}),
 mk('maca','Maçã do Amor',2,48,4,['doce'],{maxHp:14,hpRegen:1,dodge:-2}),
 mk('pipoca','Pipoca Quente',2,50,4,['fogo','doce'],{elemental:4,attackSpeed:3,armor:-1}),
 mk('ferro','Ferro de Marcar',2,52,4,['circo'],{melee:4,crit:3,range:-8}),
 mk('ingresso','Ingresso Dourado',2,55,3,['sorte'],{luck:14,harvest:2,dmgPct:-3}),
 mk('mola','Mola Maluca',2,52,4,['mecanico'],{engineering:4,speed:-3}),
 mk('dente','Dente de Plástico',2,55,4,['vampiro'],{lifeSteal:3,maxHp:-5}),
 mk('mascara','Máscara de Proteção',2,50,4,['circo'],{armor:2,speed:-3}),
 mk('capa','Capa Preta',2,48,4,['vampiro'],{dodge:6,maxHp:-6}),
 mk('luneta','Luneta Torta',2,52,4,['pontaria'],{ranged:4,range:15,attackSpeed:-4}),
 mk('cinto','Cinto de Ferramentas',2,55,3,['mecanico'],{engineering:3,armor:1,melee:-2}),
 mk('coracao','Coração de Pelúcia',3,82,3,['doce'],{maxHp:25,hpRegen:3,speed:-4}),
 mk('fogos','Fogos de Artifício',3,90,3,['fogo'],{elemental:7,dmgPct:5,boom:6}),
 mk('soco','Soco Inglês Dourado',3,88,3,['circo'],{melee:6,dmgPct:8,armor:-2}),
 mk('roda','Roda da Fortuna',3,90,2,['sorte'],{luck:22,harvest:4,eHp:6}),
 mk('tesla','Bobina Tesla',3,92,3,['mecanico'],{engineering:7,maxHp:-8}),
 mk('presas','Presas de Cristal',3,88,3,['vampiro'],{lifeSteal:6,crit:4,hpRegen:-1}),
 mk('escudo','Escudo de Carrossel',3,85,3,['circo'],{armor:4,dodge:3,attackSpeed:-6}),
 mk('colheita','Colheita Sinistra',3,80,3,['sorte'],{harvest:8,luck:5,maxHp:-12}),
 mk('pata','Pata de Gato Preto',3,80,2,['sorte','vampiro'],{dodge:10,dodgeHeal:1,maxHp:-8}),
 mk('mira','Mira de Parque de Tiro',3,86,3,['pontaria'],{ranged:6,crit:5,range:10,speed:-3}),
 mk('mestre','Cartola do Mestre',4,140,1,['circo'],{melee:4,ranged:4,elemental:4,engineering:4,speed:-5}),
 mk('estrela','Estrela da Sorte',4,135,1,['sorte'],{luck:35,crit:8,harvest:6,eDmg:10}),
 mk('imortal','Coração Imortal',4,150,1,['vampiro'],{lifeSteal:10,maxHp:30,dodge:8,dmgPct:-6}),
 mk('gerador','Gerador de Parque',4,140,1,['mecanico'],{engineering:12,attackSpeed:10,eHp:8,turretBonus:1}),
 mk('isqueiro','Isqueiro Infernal',4,145,1,['fogo'],{elemental:12,boom:12,armor:-2}),
 mk('lata','Armadura de Lata',4,130,1,['circo'],{armor:8,speed:-8,dodge:-8})];
// Sinergias: ao acumular 3 e 6 itens da mesma tag, o bônus abaixo é somado
const COMBOS=[
 {tag:'doce',n:'Banquete de Doces',at:[[3,{maxHp:15,hpRegen:2}],[6,{maxHp:35,hpRegen:5,pickup:30}]]},
 {tag:'fogo',n:'Pirotecnia',at:[[3,{elemental:4}],[6,{elemental:10,boom:6}]]},
 {tag:'circo',n:'Trupe do Circo',at:[[3,{melee:3,armor:1}],[6,{melee:8,dmgPct:10}]]},
 {tag:'mecanico',n:'Oficina Maluca',at:[[3,{engineering:3,attackSpeed:5}],[6,{engineering:9,turretBonus:1}]]},
 {tag:'sorte',n:'Cassino do Parque',at:[[3,{luck:10,harvest:2}],[6,{luck:25,harvest:5,crit:5}]]},
 {tag:'vampiro',n:'Linhagem Maldita',at:[[3,{lifeSteal:3}],[6,{lifeSteal:6,dodge:6}]]},
 {tag:'pontaria',n:'Tiro ao Alvo',at:[[3,{ranged:3,range:10}],[6,{ranged:8,crit:6}]]}];
// Melhorias de level-up (XP): pequenos aumentos de atributo, até 5 vezes cada. Resetam a cada fase.
const PS=[
 {id:'p_hp',n:'Marmita Reforçada',i:'🎃',fx:{maxHp:8}},{id:'p_reg',n:'Descanso',i:'💤',fx:{hpRegen:1}},
 {id:'p_spd',n:'Pernas Leves',i:'👟',fx:{speed:4}},{id:'p_pow',n:'Fantasia Heróica',i:'🦸',fx:{dmgPct:5}},
 {id:'p_asp',n:'Refri Gelado',i:'⚡',fx:{attackSpeed:5}},{id:'p_crit',n:'Olho de Águia',i:'🎯',fx:{crit:2}},
 {id:'p_arm',n:'Casaco Grosso',i:'🧥',fx:{armor:1}},{id:'p_dod',n:'Reflexos',i:'💨',fx:{dodge:3}},
 {id:'p_mel',n:'Braço Forte',i:'💪',fx:{melee:2}},{id:'p_ran',n:'Boa Mira',i:'🏹',fx:{ranged:2}},
 {id:'p_ele',n:'Faísca',i:'✨',fx:{elemental:2}},{id:'p_eng',n:'Manual de Truques',i:'🔧',fx:{engineering:2}},
 {id:'p_luk',n:'Dedo Cruzado',i:'🍀',fx:{luck:6}},{id:'p_har',n:'Bolso Furado',i:'💰',fx:{harvest:2}},
 {id:'p_mag',n:'Saco de Doces',i:'🍬',fx:{pickup:20}},{id:'p_xp',n:'Curioso',i:'📖',fx:{xpGain:8}}];
const lvm=l=>1+BAL.lvStep*(l-1),rg=()=>Math.max(.5,1+ST.range/100);
// Dano preciso de uma arma (ver cabeçalho). Cada arma escala com atributos específicos.
function wd(k,l){const w=WP[k];let d=w.base*lvm(l);for(const a in w.scale)d+=ST[a]*w.scale[a];return Math.max(1,d*(1+ST.dmgPct/100))}
const WP={
 whip:{n:'Chicote Espectral',i:'⚔️',t:1,price:60,base:14,scale:{melee:1},d:'Golpe em arco no inimigo mais próximo (corpo a corpo). No nível 3 também ataca para trás.',cd:l=>1.05-.07*l,
  fire(l){const rr=(80+10*l)*rg(),dm=wd('whip',l);
   const tg=nearest(rr+40),a0=tg?Math.atan2(tg.y-P.y,tg.x-P.x):P.face; // mira automática no inimigo mais próximo
   (l>=3?[a0,a0+Math.PI]:[a0]).forEach((a,i)=>{fx.push({x:P.x,y:P.y,a,r:rr,life:.22,max:.22,k:'whip',rear:l>=3&&i===1});
    for(const e of enemies){const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1;if(d<rr+e.r&&Math.abs(angDiff(Math.atan2(dy,dx),a))<.85)hurt(e,dm,dx/d*160,dy/d*160)}})}},
 holy:{n:'Água Benta',i:'💧',t:2,price:90,base:4,scale:{elemental:.6},d:'Poças sagradas que ferem e deixam inimigos lentos. Escala com Elemental.',cd:l=>2.8-.22*l,
  fire(l){for(let i=0;i<1+(l>>1);i++){const c=enemies.filter(e=>dist2(e,P)<360*360),tg=c.length?c[RI(0,c.length-1)]:null;
   const x=tg?tg.x:P.x+R(-130,130),y=tg?tg.y:P.y+R(-130,130);
   pools.push({x,y,r:(40+6*l)*rg(),life:3+.5*l,max:3+.5*l,tick:0,dmg:wd('holy',l)});burst(x,y,'#7fd4ff',10,120)}}},
 cross:{n:'Cruz Bumerangue',i:'✝️',t:2,price:90,base:11,scale:{ranged:.8},d:'Cruz que atravessa inimigos e volta. Escala com dano à distância.',cd:l=>2.5-.16*l,
  fire(l){const n=1+(l>=3)+(l>=5),tg=nearest(),b=tg?Math.atan2(tg.y-P.y,tg.x-P.x):P.face;
   for(let i=0;i<n;i++){const a=b+(i-(n-1)/2)*.35;projs.push({k:'cross',x:P.x,y:P.y,vx:Math.cos(a)*430*rg(),vy:Math.sin(a)*430*rg(),r:16,dmg:wd('cross',l),life:4,age:0,hit:new Map(),rot:0})}}},
 tele:{n:'Onda Telecinética',i:'🔮',t:2,price:90,base:8,scale:{elemental:.5,melee:.3},d:'Pulso que empurra e fere em área (Elemental e corpo a corpo).',cd:l=>6-.4*l,
  fire(l){rings.push({x:P.x,y:P.y,r:10,max:(130+22*l)*rg(),dmg:wd('tele',l),hit:new Set()})}},
 light:{n:'Lanterna Estroboscópica',i:'🔦',t:2,price:90,base:1.8,scale:{ranged:.12,elemental:.12},d:'Feixe piscante que persegue o inimigo mais próximo, atordoa e queima.',cd:l=>3.6-.3*l,
  fire(l){beams.push({life:.9+.15*l,tick:0,a:P.face,len:(240+32*l)*rg(),half:.2+.03*l,dmg:wd('light',l)})}},
 bell:{n:'Sino da Bicicleta',i:'🔔',t:2,price:90,base:6,scale:{engineering:.5,ranged:.25},d:'Ondas sonoras que atravessam e atordoam. Escala com Engenharia.',cd:l=>2.9-.2*l,
  fire(l){const n=l<3?4:l<5?6:8,o=R(0,TAU);
   for(let i=0;i<n;i++){const a=o+i*TAU/n;projs.push({k:'bell',x:P.x,y:P.y,vx:Math.cos(a)*250,vy:Math.sin(a)*250,a,r:18,dmg:wd('bell',l),life:1.3,age:0,hit:new Set()})}}},
 // --- Estruturas (Engenharia): dano e cadência escalam com o atributo Engenharia ---
 turret:{n:'Torre de Pelúcia',i:'🧸',t:3,price:110,base:5,scale:{engineering:.7},d:'Instala torres que atiram no inimigo mais próximo. Mais Engenharia: mais torres e tiros mais rápidos.',cd:l=>8-.5*l,
  fire(l){const mx=1+Math.floor(Math.max(0,ST.engineering)/8)+ST.turretBonus+(l>=4?1:0),ts=structs.filter(s=>s.k==='t');
   if(ts.length>=mx)ts[0].life=0;structs.push({k:'t',x:P.x+R(-60,60),y:P.y+R(-60,60),life:14+2*l,cd:.4,l,age:0})}},
 mine:{n:'Mina de Confete',i:'💣',t:3,price:110,base:20,scale:{engineering:1.2},d:'Minas que explodem em área quando um inimigo se aproxima.',cd:l=>5.5-.35*l,
  fire(l){for(let i=0;i<1+(l>>1);i++)structs.push({k:'m',x:P.x+R(-110,110),y:P.y+R(-110,110),life:22,l,age:0,rad:(55+4*l)*rg(),dmg:wd('mine',l)})}},
 box:{n:'Caixa Surpresa',i:'🎁',t:3,price:110,base:26,scale:{engineering:1.4},d:'Caixa que abre depois de um instante: explosão em área e atordoamento longo.',cd:l=>7-.4*l,
  fire(l){const tg=nearest(400);structs.push({k:'b',x:tg?tg.x:P.x+R(-90,90),y:tg?tg.y:P.y+R(-90,90),life:3,l,age:0,rad:(80+6*l)*rg(),dmg:wd('box',l)})}}
};

SAVE.load(); // carrega o save depois que ITEMS e WP existem
// ---------- ícones: arquivos da pasta assets/icons, mapeados para as chaves do jogo ----------
ASSETS.loadOpt=function(map){for(const k in map){const i=new Image();i.onload=()=>{this.img[k]=i};i.onerror=()=>{};i.src=map[k]}}; // arquivos opcionais: falhar é normal
const ICON_FILES={
 'w-whip':'assets/icons/armas_ataques/chicote_espectral.png','w-holy':'assets/icons/armas_ataques/agua_benta.png','w-cross':'assets/icons/armas_ataques/cruz_bumerangue.png',
 'w-tele':'assets/icons/armas_ataques/onda_telecinetica.png','w-light':'assets/icons/armas_ataques/lanterna_estroboscopica.png','w-bell':'assets/icons/armas_ataques/sino_da_bicicleta.png',
 'w-turret':'assets/icons/armas_ataques/torre_de_pelucia.png','w-mine':'assets/icons/armas_ataques/mina_de_confete.png','w-box':'assets/icons/armas_ataques/caixa_surpresa.png',
 p_hp:'assets/icons/melhorias_level_up/marmita_reforcada.png',p_reg:'assets/icons/melhorias_level_up/descanso.png',p_spd:'assets/icons/melhorias_level_up/pernas_leves.png',
 p_pow:'assets/icons/melhorias_level_up/fantasia_heroica.png',p_asp:'assets/icons/melhorias_level_up/refri_gelado.png',p_crit:'assets/icons/melhorias_level_up/olho_de_aguia.png',
 p_arm:'assets/icons/melhorias_level_up/casaco_grosso.png',p_dod:'assets/icons/melhorias_level_up/reflexos.png',p_mel:'assets/icons/melhorias_level_up/braco_forte.png',
 p_ran:'assets/icons/melhorias_level_up/boa_mira.png',p_ele:'assets/icons/melhorias_level_up/faisca.png',p_eng:'assets/icons/melhorias_level_up/manual_de_truques.png',
 p_luk:'assets/icons/melhorias_level_up/dedo_cruzado.png',p_har:'assets/icons/melhorias_level_up/bolso_furado.png',p_mag:'assets/icons/melhorias_level_up/saco_de_doces.png',
 p_xp:'assets/icons/melhorias_level_up/curioso.png',
 'i-algodao':'assets/icons/itens_doceiro/algodao_doce.png','i-luvas':'assets/icons/itens_doceiro/luvas_de_palhaco.png','i-estilingue':'assets/icons/itens_doceiro/estilingue.png',
 'i-fosforo':'assets/icons/itens_doceiro/caixa_de_fosforos.png','i-chave':'assets/icons/itens_doceiro/chave_inglesa.png','i-trevo':'assets/icons/itens_doceiro/pe_de_coelho.png',
 'i-tenis':'assets/icons/itens_doceiro/tenis_veloz.png','i-ima':'assets/icons/itens_doceiro/ima_de_fliperama.png','i-colete':'assets/icons/itens_doceiro/colete_salva_vidas.png',
 'i-pilhas':'assets/icons/itens_doceiro/pilhas_novas.png','i-maca':'assets/icons/itens_doceiro/maca_do_amor.png','i-pipoca':'assets/icons/itens_doceiro/pipoca_quente.png',
 'i-ferro':'assets/icons/itens_doceiro/ferro_de_marcar.png','i-ingresso':'assets/icons/itens_doceiro/ingresso_dourado.png','i-mola':'assets/icons/itens_doceiro/mola_maluca.png',
 'i-dente':'assets/icons/itens_doceiro/dente_de_plastico.png','i-mascara':'assets/icons/itens_doceiro/mascara_de_protecao.png','i-capa':'assets/icons/itens_doceiro/capa_preta.png',
 'i-luneta':'assets/icons/itens_doceiro/luneta_torta.png','i-cinto':'assets/icons/itens_doceiro/cinto_de_ferramentas.png','i-coracao':'assets/icons/itens_doceiro/coracao_de_pelucia.png',
 'i-fogos':'assets/icons/itens_doceiro/fogos_de_artificio.png','i-soco':'assets/icons/itens_doceiro/soco_ingles_dourado.png','i-roda':'assets/icons/itens_doceiro/roda_da_fortuna.png',
 'i-tesla':'assets/icons/itens_doceiro/bobina_tesla.png','i-presas':'assets/icons/itens_doceiro/presas_de_cristal.png','i-escudo':'assets/icons/itens_doceiro/escudo_de_carrossel.png',
 'i-colheita':'assets/icons/itens_doceiro/colheita_sinistra.png','i-pata':'assets/icons/itens_doceiro/pata_de_gato_preto.png','i-mira':'assets/icons/itens_doceiro/mira_de_parque.png',
 'i-mestre':'assets/icons/itens_doceiro/cartola_do_mestre.png','i-estrela':'assets/icons/itens_doceiro/estrela_da_sorte.png','i-imortal':'assets/icons/itens_doceiro/coracao_imortal.png',
 'i-gerador':'assets/icons/itens_doceiro/gerador_de_parque.png','i-isqueiro':'assets/icons/itens_doceiro/isqueiro_infernal.png','i-lata':'assets/icons/itens_doceiro/armadura_de_lata.png',
 't-doce':'assets/icons/sinergias/doce.png','t-fogo':'assets/icons/sinergias/fogo.png','t-circo':'assets/icons/sinergias/circo.png','t-mecanico':'assets/icons/sinergias/mecanico.png',
 't-sorte':'assets/icons/sinergias/sorte.png','t-vampiro':'assets/icons/sinergias/vampiro.png','t-pontaria':'assets/icons/sinergias/pontaria.png',
 orb:'assets/icons/coletaveis_hud/esfera_magica.png',heal:'assets/icons/coletaveis_hud/cura.png',candy:'assets/icons/coletaveis_hud/doce_moeda.png',
 xp:'assets/icons/coletaveis_hud/cristal_xp.png'
};
if(CFG.iconFiles){const m={};for(const k in ICON_FILES)m['icon-'+k]=ICON_FILES[k];ASSETS.loadOpt(m)}
function icon(key,emoji,px=34){const im=ASSETS.get('icon-'+key);return im?`<img class="ic" src="${im.src}" width="${px}" height="${px}" alt="">`:emoji}
function iconItem(it,px){return icon('i-'+it.id,'',px)||icon('t-'+it.tags[0],ICON[it.tags[0]],px)}
function drawIcon(key,emoji,x,y,px){const im=ASSETS.get('icon-'+key);if(im){ctx.imageSmoothingEnabled=false;ctx.drawImage(im,x-px/2,y-px/2,px,px)}else{ctx.font=Math.round(px*.85)+'px serif';ctx.textAlign='center';ctx.fillText(emoji,x,y+px*.3)}}
