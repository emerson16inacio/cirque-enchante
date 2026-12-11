// ===== 01_setup.js: Setup básico: canvas, funções auxiliares e tratamento de erros =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* =====================================================================================
   CIRQUE ENCHANTÉ - ÍNDICE DO CÓDIGO (use Ctrl+F no nome da seção)
   -------------------------------------------------------------------------------------
   SETUP BÁSICO ............ canvas, funções auxiliares (R, RI, rnd, fmt)
   [config] / [fases] ...... TITLE, CFG (doces, bônus do lobby), PHASES (as 5 regiões)
   [save] .................. SAVE (localStorage: run atual + coleção + banco do Lobby)
   [assets] ................ ASSETS (carrega sprites; imagens embutidas neste arquivo)
   [fsm] ................... FSM (estados permitidos: menu, play, pause, orb, ...)
   MOTOR DE ATRIBUTOS ...... BAL (TODO o balanceamento), ITEMS, COMBOS, PS, WP (armas)
   recalc / ondas / loja ... recalc(), fórmulas de vida/dano por onda, rollShop(), buy()
   O DOCEIRO E LOJA ........ renderShop(), phaseComplete(), nextPhase(), LOBBY
   ENTRADA / DADOS / ESTADO  teclado, ET (inimigos), reset()
   DANO, DROPS E MORTE ..... hurt(), die(), hitPlayer(), Esfera Mágica, level-up
   TELAS / SOM / FEEDBACK .. menu(), lose(), pausa, sons sintetizados
   SPAWN / UPDATE .......... spawn(), bossAI(), update() = lógica de cada frame
   DESENHO ................. drawGround(), drawEnemy(), drawPlayer(), render(), hud()
   GAME LOOP ............... loop() + modo de teste (#dev na URL)
   COMO MODIFICAR: veja GUIA_DE_MODIFICACAO.md (no projeto organizado) ou os comentários de cada seção.
   ===================================================================================== */
function _showErr(m){var b=document.getElementById('boot');if(!b){b=document.createElement('div');b.style.cssText='position:fixed;left:0;right:0;top:60px;padding:12px;background:#400;color:#fff;font:13px monospace;z-index:99';document.body.appendChild(b)}b.style.pointerEvents='auto';b.textContent='Erro: '+m}
window.onerror=function(m,s,l,c){_showErr(m+' (linha '+l+')')};
window.addEventListener('unhandledrejection',function(e){_showErr(String(e.reason&&e.reason.message||e.reason))});
'use strict';
/* ===================== SETUP BÁSICO ===================== */
const cv=document.getElementById('c'),ctx=cv.getContext('2d'),OV=document.getElementById('ov');
let W,H,state='menu',LX=1500,LY=1500; // estados e limites do mapa
function resize(){const d=Math.min(devicePixelRatio||1,2),base=Math.min(1,Math.max(.55,Math.min(innerWidth,innerHeight)/700)),fit=Math.max(innerWidth/(LX*2),innerHeight/(LY*2))*1.001,Z=Math.max(base,fit);cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';W=innerWidth/Z;H=innerHeight/Z;cv.width=innerWidth*d;cv.height=innerHeight*d;ctx.setTransform(d*Z,0,0,d*Z,0,0);}
addEventListener('resize',resize);resize();
const TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1));
const dist2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
const angDiff=(a,b)=>{let d=(a-b+Math.PI)%TAU;if(d<0)d+=TAU;return d-Math.PI};
// ruído determinístico por célula do mapa (decoração infinita sem guardar nada)
function rnd(i,j,k){let n=(Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(k,1274126177))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296}
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
function ov(h){if(window.MenuVortex)window.MenuVortex.hide();OV.className='';OV.innerHTML=h;OV.style.display='flex'}
function hideOv(){if(window.MenuVortex)window.MenuVortex.hide();OV.style.display='none'}
