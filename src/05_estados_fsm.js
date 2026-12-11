// ===== 05_estados_fsm.js: FSM: máquina de estados permitidos =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
// [fsm] máquina de estados: só transições listadas são aceitas
const FSM={menu:['play','lobby'],play:['pause','levelup','orb','bossintro','phasedone','over','menu'],pause:['play','menu'],levelup:['play'],orb:['play','over'],bossintro:['play','over'],phasedone:['merchant','complete'],merchant:['transition'],transition:['play'],over:['play','menu','lobby'],complete:['menu','lobby'],lobby:['play','menu','lobby']};
function go(n){if(!(FSM[state]||[]).includes(n)){console.warn('transição inválida',state,'->',n);return false}state=n;return true}
