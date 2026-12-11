// ===== 12_estado_particulas.js: Estado do jogo, reset() e partículas =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================== ESTADO DO JOGO ===================== */
let P,enemies,gems,projs,pools,beams,rings,fx,eb,parts,glows,t,kills,spawnAcc,boss,bossOn,shake,banner,choices,seen;
function reset(){
 P={x:0,y:0,hp:100,max:100,spd:150,face:0,lvl:1,xp:0,next:6,inv:0,dmg:1,cdm:1,mag:1,walk:0,w:{[STARTER_WEAPON]:{l:1,cd:.5}},pas:{},tmp:{},mv:false};applyLoadout(); // poderes de combate resetam; compras da loja reaplicadas
 enemies=[];gems=[];structs=[];projs=[];ftx=[];traps=[];trapT=0;pools=[];beams=[];rings=[];fx=[];eb=[];parts=[];glows=[];
 t=0;kills=0;spawnAcc=0;boss=null;bossOn=false;shake=0;banner={txt:'',t:0};seen={[PH.roster[0][0]]:1};candyRun=0;curWave=0;lsT=0;inBoom=0;
}
reset();
function setBanner(s){banner={txt:s,t:3}}
function nearest(maxd=1e9){let b=null,bd=maxd*maxd;for(const e of enemies){if(e.dead)continue;const d=dist2(e,P);if(d<bd){bd=d;b=e}}return b}

/* ===================== PARTÍCULAS ===================== */
// Sistema simples: cada partícula tem posição, velocidade e vida; some com fade
function burst(x,y,c,n,sp){if(parts.length>700)return;for(let i=0;i<n;i++){const a=R(0,TAU),s=R(.2,1)*sp;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:R(.3,.7),m:.7,c,s:R(2,4)})}}
