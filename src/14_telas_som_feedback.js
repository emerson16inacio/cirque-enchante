// ===== 14_telas_som_feedback.js: Menu, derrota, pausa, som sintetizado e feedback =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================== TELAS ===================== */
function menu(){state='menu';document.title=TITLE;applySettings();GameMusic.play('stage');const d=SAVE.d,has=SAVE.has(),phase=Math.max(0,Math.min(PHASES.length-1,Number(d.phase)||0)),phaseName=PHASES[phase].name;
 const pz=document.getElementById('pz'),mu=document.getElementById('mu');if(pz)pz.style.display='none';if(mu)mu.style.display='none';
 ov(`<main class="menu-panel">
  <section class="menu-view" id="menu-main">
   <div class="menu-logo" aria-hidden="true"><svg viewBox="0 0 420 96"><path d="M40 76C110 24 310 24 380 76M75 82C135 42 285 42 345 82" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M210 14 168 58h84L210 14Z" fill="#6f192e" stroke="currentColor" stroke-width="2"/><path d="m210 14-18 44h36l-18-44Z" fill="#f5d076" fill-opacity=".2"/><path d="M210 3v13l16-7-16-6ZM60 84h300M210 78l6 6-6 6-6-6 6-6Z" fill="currentColor"/><path d="m136 36 2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5L127 45l6.5-2.5L136 36ZM284 36l2.5 6.5L293 45l-6.5 2.5-2.5 6.5-2.5-6.5L275 45l6.5-2.5L284 36Z" fill="currentColor"/><circle cx="105" cy="56" r="2" fill="currentColor"/><circle cx="315" cy="56" r="2" fill="currentColor"/></svg></div>
   <p class="menu-kicker">O espetáculo das ilusões</p><h1>${TITLE}</h1>
   <p class="menu-intro">As cortinas se abrem. Sobreviva às regiões amaldiçoadas, enfrente os chefões e descubra os segredos do circo.</p>
   <nav class="menu-buttons" aria-label="Menu principal">
    <button class="menu-btn primary" onclick="menuView('menu-play')">Jogar</button>
    <button class="menu-btn" onclick="menuView('menu-load')">Carregar jogo</button>
    <button class="menu-btn" onclick="openMenuHelp()">Como jogar</button>
    <button class="menu-btn" onclick="openMenuSettings()">Configurações</button>
    <button class="menu-btn" onclick="menuView('menu-credits')">Créditos</button>
   </nav>
   <p class="menu-footer">Use as setas e Enter ou clique para entrar no picadeiro</p>
  </section>
  <section class="menu-view" id="menu-play" hidden>
   <p class="menu-kicker">Primeiro ato</p><h2>Escolha seu destino</h2>
   <p class="menu-intro">Os ataques são automáticos. Mova-se com W A S D, as setas ou arraste na tela.</p>
   <div class="menu-buttons">
    <button class="menu-btn primary" onclick="start()">${has?'Continuar na fase '+(phase+1):'Começar jornada'}</button>
    ${has?'<button class="menu-btn" onclick="newGame()">Nova jornada</button>':''}
    <button class="menu-btn" onclick="lobby()">Lobby do Doceiro</button>
    <button class="menu-link" onclick="menuView('menu-main')">Voltar ao menu</button>
   </div>
  </section>
  <section class="menu-view" id="menu-load" hidden>
   <p class="menu-kicker">Memórias do picadeiro</p><h2>Carregar jogo</h2>
   ${has?`<div class="menu-save">
    <div><span>Próxima região</span><strong>${phaseName}</strong></div>
    <div><span>Melhor região concluída</span><strong>${d.best||0} de ${PHASES.length}</strong></div>
    <div><span>Doces da jornada</span><strong>${d.candy||0}</strong></div>
    <div><span>Doces do Lobby</span><strong>${d.bank||0}</strong></div>
    <div><span>Partidas concluídas</span><strong>${d.runs||0}</strong></div>
    <div><span>Monstros derrotados</span><strong>${d.kills||0}</strong></div>
   </div><p class="menu-note">O progresso salvo neste navegador será carregado. A jornada continua na fase registrada.</p>
   <div class="menu-buttons"><button class="menu-btn primary" onclick="start()">Carregar progresso</button><button class="menu-link" onclick="menuView('menu-main')">Voltar ao menu</button></div>`:
   `<p class="menu-empty">Nenhum progresso encontrado neste navegador. Comece uma jornada para criar seu save.</p><div class="menu-buttons"><button class="menu-btn primary" onclick="menuView('menu-play')">Começar jornada</button><button class="menu-link" onclick="menuView('menu-main')">Voltar ao menu</button></div>`}
  </section>
  <section class="menu-view" id="menu-credits" hidden>
   <p class="menu-kicker">Bastidores do espetáculo</p><h2>Créditos</h2>
   <div class="menu-credits">
    <div><strong>Emerson</strong><span>Programação / Design</span></div>
    <div><strong>Quiane</strong><span>Programação / Design</span></div>
    <div><strong>Pedro</strong><span>Programação</span></div>
   </div>
   <p class="menu-note">Agradecemos a todos que cruzaram as cortinas deste circo.</p>
   <div class="menu-buttons"><button class="menu-link" onclick="menuView('menu-main')">Voltar ao menu</button></div>
  </section>
  <button class="menu-audio" aria-label="${d.set.mute?'Ativar som':'Silenciar som'}" onclick="toggleSom();this.textContent=SAVE.d.set.mute?'Ativar som':'Silenciar som';this.setAttribute('aria-label',this.textContent)">${d.set.mute?'Ativar som':'Silenciar som'}</button>
 </main>`);
 OV.className='is-menu';if(window.MenuVortex)window.MenuVortex.show(false)}
function menuView(id){const views=OV.querySelectorAll('.menu-view');for(const view of views)view.hidden=view.id!==id;const next=document.getElementById(id);if(next){const first=next.querySelector('button:not(:disabled)');if(first)first.focus()}if(window.MenuVortex)window.MenuVortex.setSubmenu(id!=='menu-main')}
function openMenuHelp(){helpScreen(false);OV.classList.add('is-menu');if(window.MenuVortex)window.MenuVortex.show(true)}
function openMenuSettings(){settingsScreen('menu()');OV.classList.add('is-menu');if(window.MenuVortex)window.MenuVortex.show(true)}
/* ===================== SOM (tudo sintetizado, sem arquivos) ===================== */
let AC,MG,NB,SFXon=true,SL={},SILENT=false;
function unlockAudio(){if(typeof GameMusic!=='undefined')GameMusic.resumePending();try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();const cp=AC.createDynamicsCompressor();MG=AC.createGain();MG.gain.value=.9*(SAVE.d.set?SAVE.d.set.vol:1);MG.connect(cp);cp.connect(AC.destination)}
 if(AC.state!=='running')AC.resume();
 if(!SILENT){SILENT=true;try{const a=new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=');const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{})}catch(e){}}}catch(e){}}
['pointerdown','touchstart','keydown','click'].forEach(n=>addEventListener(n,unlockAudio,{passive:true}));
function toggleSom(){SFXon=!SFXon;SAVE.d.set.mute=!SFXon;SAVE.save();applySettings();unlockAudio()}
function tone(f,f2,d,ty,v,dl){if(!AC||!SFXon)return;try{const n=AC.currentTime+(dl||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,n);if(f2!==f)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(MG);o.start(n);o.stop(n+d+.03)}catch(e){}}
function noise(d,f0,f1,v,dl){if(!AC||!SFXon)return;try{if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const b=NB.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1}
 const n=AC.currentTime+(dl||0),s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NB;s.loop=true;fl.type='bandpass';fl.Q.value=1.2;fl.frequency.setValueAtTime(f0,n);fl.frequency.exponentialRampToValueAtTime(f1,n+d);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(fl);fl.connect(g);g.connect(MG);s.start(n);s.stop(n+d+.03)}catch(e){}}
// efeitos leves; SG = intervalo mínimo (ms) para não encher os ouvidos
const SG={hit:80,gem:45,ouch:200};
function sfx(k){if(!SFXon||!AC||AC.state!=='running')return;const now=performance.now();if(SG[k]){if(now-(SL[k]||0)<SG[k])return;SL[k]=now}
 switch(k){
 case 'whip':noise(.2,3000,700,.09);break;
 case 'holy':tone(700,1100,.16,'sine',.05);tone(1100,520,.22,'sine',.035,.06);break;
 case 'cross':noise(.3,600,1600,.05);tone(260,180,.25,'triangle',.03);break;
 case 'tele':tone(130,55,.45,'sine',.12);break;
 case 'light':tone(1500,1500,.05,'square',.02);tone(1900,1900,.05,'square',.02,.08);break;
 case 'bell':tone(1320,1320,.5,'sine',.06);tone(1980,1980,.35,'sine',.025);break;
 case 'hit':tone(240,120,.06,'triangle',.035);break;
 case 'gem':tone(880,1320,.08,'sine',.04);break;
 case 'heal':tone(523,523,.12,'sine',.07);tone(784,784,.18,'sine',.07,.09);break;
 case 'ouch':tone(170,60,.25,'sawtooth',.1);noise(.15,500,150,.08);break;
 case 'lvl':[523,659,784,1047].forEach((f,i)=>tone(f,f,.22,'sine',.07,i*.08));break;
 case 'boss':tone(55,38,2.2,'sawtooth',.16);tone(58,40,2.2,'square',.05);noise(1.5,200,80,.12);break;
 case 'dash':noise(.35,300,2200,.12);tone(90,45,.35,'sawtooth',.1);break;
 case 'win':[523,659,784,1047,1319].forEach((f,i)=>tone(f,f,.4,'triangle',.08,i*.14));break}}
function jumpscare(){GameMusic.play('scare');try{navigator.vibrate&&navigator.vibrate([300,100,300,100,400])}catch(e){}
 const s=document.createElement('div');s.id='scare';
 s.innerHTML='<div class="w"><img src="assets/images/vampire-jumpscare.webp" alt="" aria-hidden="true"></div>';
 document.body.appendChild(s)}
function start(){bossTestMode=false;unlockAudio();applySettings();GameMusic.play('stage');PH=PHASES[Math.min(SAVE.d.phase,PHASES.length-1)];setMap();reset();hideOv();const pz=document.getElementById('pz'),mu=document.getElementById('mu');if(pz)pz.style.display='';if(mu)mu.style.display='';state='play';setBanner(PH.name)}
function lose(){if(state==='over')return;state='over';SAVE.d.kills+=kills;if(BAL.permadeath){lastRw=runReward(false);SAVE.d.bank+=lastRw;SAVE.newRun()}else SAVE.save(); // morrer encerra a run: loja re-sorteada, coleção permanece
 jumpscare();setTimeout(showLose,1500)}
function showLose(){const s=document.getElementById('scare');if(s)s.remove();if(state!=='over')return;ov(`<div class="panel"><h1 style="color:var(--blood)">Você foi devorado</h1><p>Sobreviveu por ${fmt(t)}</p><p>Nível ${P.lvl}, ${kills} monstros derrotados</p><p>Você levou ${lastRw} doces para o Lobby.</p><button class="go" onclick="lobby()">Ir ao Lobby</button><br><button class="opt2" onclick="feedback()">⭐ Dar feedback sobre o jogo</button></div>`)}
function win(){state='win';sfx('win');ov(`<div class="panel"><h1>Amanheceu!</h1><p class="sub">Drácula virou pó e a maldição do parque se desfez.</p><p>Nível ${P.lvl}, ${kills} monstros derrotados</p><button class="go" onclick="start()">Jogar de novo</button><br><button class="opt2" onclick="feedback()">⭐ Dar feedback sobre o jogo</button></div>`)}
/* ===================== FEEDBACK ===================== */
let FB={};
function feedback(){FB={nota:'',dif:'',susto:'',cel:''};
 const row=(k,a)=>a.map(([v,l])=>`<button class="opt" data-k="${k}" data-v="${v}" onclick="fbSet(this)">${l}</button>`).join('');
 ov(`<div class="panel"><h2>Sua opinião</h2><p class="sub">Leva 1 minuto e ajuda a melhorar o jogo!</p>
<p><b>Nota geral</b></p><div class="opts">${row('nota',[[1,'1 ★'],[2,'2 ★'],[3,'3 ★'],[4,'4 ★'],[5,'5 ★']])}</div>
<p><b>Dificuldade</b></p><div class="opts">${row('dif',[['Fácil','Fácil'],['Na medida','Na medida'],['Difícil','Difícil']])}</div>
<p><b>O susto ao morrer</b></p><div class="opts">${row('susto',[['Fraco','Fraco'],['Bom','Bom'],['Forte demais','Forte demais']])}</div>
<p><b>Funcionou bem no celular?</b></p><div class="opts">${row('cel',[['Sim','Sim'],['Mais ou menos','Mais ou menos'],['Não','Não'],['Joguei no computador','Computador']])}</div>
<textarea id="fbt" placeholder="O que você mais gostou? O que melhoraria?"></textarea>
<input id="fbn" placeholder="Seu nome (opcional)">
<button class="go" onclick="fbSend()">Enviar feedback</button><br><button class="opt2" onclick="fbBack()">Voltar</button><p id="fbm"></p></div>`)}
function fbSet(el){FB[el.dataset.k]=el.dataset.v;for(const b of el.parentNode.children)b.classList.remove('on');el.classList.add('on')}
function fbBack(){if(state==='win')win();else showLose()}
// guarda o feedback no armazenamento do artefato (quando o visitante tem permissão); senão devolve false
async function fbSave(rec){try{if(!window.claude||!window.claude.use)return false;const db=await Promise.race([window.claude.use('db'),new Promise(r=>setTimeout(()=>r(null),2500))]);if(!db)return false;const id='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);await db.doc('feedbacks/'+id).set(rec);return true}catch(e){return false}}
function fbSend(){
 const c=document.getElementById('fbt').value.trim(),n=document.getElementById('fbn').value.trim(),m=document.getElementById('fbm');
 const tx=`🎃 Feedback – Cirque Enchanté\nNota: ${FB.nota||'-'}/5\nDificuldade: ${FB.dif||'-'}\nSusto: ${FB.susto||'-'}\nCelular: ${FB.cel||'-'}\nComentário: ${c||'-'}\nNome: ${n||'-'}\n(Sobrevivi ${fmt(t)}, nível ${P.lvl}, ${kills} abates)`;
 const manual=()=>{const a=document.getElementById('fbt');a.value=tx;a.style.height='200px';a.select();m.textContent='Copie o texto acima e envie por mensagem para quem te mandou o jogo.'};
 const copy=()=>{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(tx).then(()=>{m.textContent='Copiado! Cole numa mensagem e envie para quem te mandou o jogo. 🎃'}).catch(manual);else manual()};
 const fallback=()=>{if(navigator.share)navigator.share({text:tx}).then(()=>{m.textContent='Obrigado pelo feedback! 🎃'}).catch(e=>{if(!e||e.name!=='AbortError')copy()});else copy()};
 m.textContent='Enviando...';
 fbSave({nota:FB.nota||'',dificuldade:FB.dif||'',susto:FB.susto||'',celular:FB.cel||'',comentario:c,nome:n,tempo:fmt(t),nivel:P.lvl,abates:kills,quando:new Date().toISOString()}).then(ok=>{if(ok)m.textContent='Obrigado! Seu feedback foi salvo. 🎃';else fallback()})}
function togglePause(){
 if(state==='play'){state='pause';pausePanel()}
 else if(state==='pause'){hideOv();state='play'}}
