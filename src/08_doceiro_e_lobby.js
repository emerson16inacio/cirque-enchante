// ===== 08_doceiro_e_lobby.js: Interface do Doceiro, fim de fase e LOBBY (desbloqueios) =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================== O DOCEIRO (mercador) E LOJA ===================== */
const QUOTES=['Doces, doces... todo mundo tem um preço.','Você sobreviveu? Que pena... digo, que maravilha!','Tenho exatamente o que você precisa. Só não pergunte de onde veio.','Na próxima área, tente não morrer. Minha clientela anda diminuindo.'];
let shopRoll=[],shopQuote='';
function openShop(){go('merchant');SAVE.d.rr=0;shopRoll=rollShop();shopQuote=QUOTES[RI(0,3)];renderShop()}
function renderShop(){recalc();
 const cards=shopRoll.map((o,i)=>{const e=entry(o.id),p=priceOf(e),can=SAVE.d.candy>=p&&!e.maxed,w=e.kind==='w';
  return `<div class="card t${e.t}"><span>${w?icon('w-'+e.k,WP[e.k].i):iconItem(e.it)}</span><b>${w?WP[e.k].n:e.it.n}</b><small>${TIER[e.t]}, nível ${e.lvl} de ${e.max}</small><i>${w?WP[e.k].d:fxText(e.it.fx)}</i><button class="go buy" ${can?'':'disabled'} onclick="buy(${i})">${e.maxed?'Esgotado':p+' doces'}</button></div>`}).join('');
 const st=['dmgPct','melee','ranged','elemental','engineering','attackSpeed','crit','range','armor','dodge','speed','luck','harvest','lifeSteal','hpRegen'].filter(k=>ST[k]!==BASE_STATS[k]).map(k=>`${STAT_NAMES[k].replace(/^% de |^% /,'')} ${Math.round(ST[k]*10)/10}`).join(', ');
 const cb=activeCombos().map(a=>`${a.c.n} (${a.n} de ${a.c.tag}: ${fxText(a.fx)})`).join('; ');
 const nx=PHASES[SAVE.d.phase+1];
 ov(`<div class="panel shop"><svg class="mer" viewBox="0 0 160 120" width="150"><ellipse cx="80" cy="112" rx="60" ry="6" fill="#0006"/><rect x="95" y="66" width="52" height="30" rx="4" fill="#6b3a1a"/><circle cx="108" cy="100" r="9" fill="#2a1a10"/><circle cx="136" cy="100" r="9" fill="#2a1a10"/><circle cx="106" cy="60" r="6" fill="#ff5fa2"/><circle cx="122" cy="58" r="6" fill="#ffd23f"/><circle cx="138" cy="60" r="6" fill="#4fd8ff"/><path d="M28 110 L40 52 Q60 40 80 52 L92 110Z" fill="#3a1f5c"/><ellipse cx="60" cy="52" rx="16" ry="14" fill="#c9a98a"/><path d="M26 46 Q60 38 94 46 L84 30 Q60 6 36 30Z" fill="#150a22"/><rect x="40" y="44" width="40" height="8" fill="#150a22"/><circle cx="53" cy="55" r="2.5" fill="#ffd23f"/><circle cx="67" cy="55" r="2.5" fill="#ffd23f"/></svg>
 <p class="sub">"${shopQuote}"</p><p class="bal">Seus doces: <b>${SAVE.d.candy}</b></p><div class="cards">${cards}</div>
 <p class="sm">Atributos: vida ${P.max}${st?', '+st:''}</p>${cb?`<p class="sm">Sinergias ativas: ${cb}</p>`:''}
 <button class="opt2" onclick="rerollShop()">Rolar a loja (${BAL.rerollBase+BAL.rerollStep*SAVE.d.rr} doces)</button><br>
 <button class="go" onclick="nextPhase()">Seguir para ${nx?nx.name:'o fim'}</button></div>`)}
function phaseComplete(bn){go('phasedone');endWave(waveNum());SAVE.d.kills+=kills;SAVE.d.best=Math.max(SAVE.d.best,SAVE.d.phase+1);SAVE.save();sfx('win');
 const last=SAVE.d.phase>=PHASES.length-1;
 ov(`<div class="panel"><h1>Fase concluída!</h1><p class="sub">${PH.boss.name} caiu.</p><p>${kills} monstros derrotados. Recompensa do chefão: ${bn} doces.</p><p>Doces guardados: ${SAVE.d.candy}</p><button class="go" onclick="${last?'gameComplete()':'openShop()'}">${last?'Ver o final':'Procurar o Doceiro'}</button></div>`)}
function nextPhase(){if(!go('transition'))return;SAVE.d.phase++;SAVE.save();
 ov(`<div class="panel"><h2>${PHASES[SAVE.d.phase].name}</h2><p class="sub">Poderes de combate reiniciados. Itens e doces permanecem.</p></div>`);
 setTimeout(()=>{if(state==='transition')start()},1600)}
let lastRw=0,lobbyPage=0;
// Recompensa do Lobby: metade dos doces não gastos + bônus por fases concluídas, ondas, abates e vitória
function runReward(win){const d=SAVE.d,b=CFG.bank;return Math.round(d.candy*b.keep+(d.phase+(win?1:0))*b.perPhase+Math.min(curWave,10)*b.perWave+kills*b.perKill+(win?b.win:0))}
function gameComplete(){go('complete');SAVE.d.best=PHASES.length;SAVE.d.kills+=kills;lastRw=runReward(true);SAVE.d.bank+=lastRw;SAVE.newRun();
 ov(`<div class="panel"><h1>O parque está livre!</h1><p class="sub">Você derrotou ${PH.boss.name} e encerrou a maldição.</p><p>Levou ${lastRw} doces para o Lobby.</p><button class="go" onclick="lobby()">Ir ao Lobby</button></div>`)}
// ---------- LOBBY: gasta o banco para desbloquear novos itens e poderes no catálogo do Doceiro ----------
const UNLOCK_PRICE={1:40,2:90,3:180,4:320},WUNLOCK={1:0,2:150,3:260};
const LOBBY_BACKGROUND='assets/icons/Gemini_Generated_Image_czi7evczi7evczi7.jpeg';
const LOBBY_MASCOT='assets/icons/Idle_custom-Dancing_animation_south.gif';
const unlockPrice=e=>e.kind==='w'?(WUNLOCK[WP[e.k].t]??200):UNLOCK_PRICE[e.t];
function lobbyList(){const ids=[...Object.keys(WP).map(k=>'w:'+k),...ITEMS.map(i=>i.id)];
 return ids.filter(id=>!SAVE.d.unlocked[id]).map(entry).filter(Boolean).sort((a,b)=>a.t-b.t||(a.kind==='w'?-1:1))}
function lobby(){if(!go('lobby'))return;GameMusic.play('lobby');lobbyPage=0;lobbyRender()}
function lobbyRender(){const L=lobbyList(),per=6,pages=Math.max(1,Math.ceil(L.length/per));lobbyPage=Math.min(lobbyPage,pages-1);
 const total=ITEMS.length+Object.keys(WP).length,got=total-L.length;
 const cards=L.slice(lobbyPage*per,lobbyPage*per+per).map(e=>{const p=unlockPrice(e),w=e.kind==='w';
  return `<div class="card t${e.t}"><span>${w?icon('w-'+e.k,WP[e.k].i):iconItem(e.it)}</span><b>${w?WP[e.k].n:e.it.n}</b><small>${TIER[e.t]}, bloqueado</small><i>${w?WP[e.k].d:fxText(e.it.fx)}</i><button class="go buy" ${SAVE.d.bank>=p?'':'disabled'} onclick="unlockItem('${e.id}')">${p} doces</button></div>`}).join('');
 ov(`<div class="lobby-backdrop" aria-hidden="true"><img class="lobby-backdrop__image" src="${LOBBY_BACKGROUND}" alt=""></div>
 <div class="panel shop lobby-panel"><img class="lobby-mascot" src="${LOBBY_MASCOT}" alt="" aria-hidden="true"><h2>Lobby do Doceiro</h2><p class="sub">"Doces velhos, poderes novos. Escolha bem, a próxima run pode ser a última."</p>
 <p class="bal">Doces do Lobby: <b>${SAVE.d.bank}</b></p><p class="sm">Desbloqueados: ${got} de ${total}. O Doceiro só vende, durante a run, o que você já desbloqueou aqui.</p>
 <div class="cards">${cards||'<p>Tudo desbloqueado! Você domina o catálogo do parque.</p>'}</div>
 ${pages>1?`<p class="sm">Página ${lobbyPage+1} de ${pages}</p><button class="opt2" onclick="lobbyPage=(lobbyPage+${pages}-1)%${pages};lobbyRender()">Anterior</button> <button class="opt2" onclick="lobbyPage=(lobbyPage+1)%${pages};lobbyRender()">Próxima</button><br>`:''}
 <button class="go" onclick="start()">Começar nova run</button><br><button class="opt2" onclick="menu()">Menu</button></div>`);
 OV.classList.add('is-lobby')}
function unlockItem(id){const e=entry(id);if(!e||SAVE.d.unlocked[id])return;const p=unlockPrice(e);if(SAVE.d.bank<p){sfx('ouch');return}
 SAVE.d.bank-=p;SAVE.d.unlocked[id]=1;SAVE.save();sfx('lvl');lobbyRender()}
function wipeAsk(then){ov(`<div class="panel"><h2>Apagar progresso?</h2><p>Doces, compras e fases serão perdidos.</p><button class="go" onclick="SAVE.wipe();${then}">Sim, apagar</button><br><button class="opt2" onclick="menu()">Cancelar</button></div>`)}
function newGame(){if(SAVE.has())wipeAsk('start()');else start()}
