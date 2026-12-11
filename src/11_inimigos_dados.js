// ===== 11_inimigos_dados.js: ET: tabela de inimigos =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
/* ===================== DADOS: INIMIGOS ===================== */
// w = peso no sorteio. 'from' NÃO é mais usado: quando cada inimigo começa a aparecer é definido em PHASES[i].roster
const ET={
 clown:{n:'Palhaços',r:13,hp:10,sp:58,dm:5,xp:1,c:'#ff4d6d',from:0,w:5},
 vamp:{n:'Vampiros',r:13,hp:18,sp:78,dm:7,xp:1,c:'#b32bd1',from:60,w:4},
 mummy:{n:'Múmias',r:16,hp:44,sp:42,dm:10,xp:3,c:'#d9c79a',from:150,w:2.5},
 witch:{n:'Bruxas',r:13,hp:25,sp:62,dm:6,xp:2,c:'#6fd13b',from:240,w:2.5},
 wolf:{n:'Lobisomens',r:15,hp:37,sp:112,dm:11,xp:3,c:'#8a5a3a',from:330,w:3},
 bat:{n:'Morcegos',r:8,hp:7,sp:130,dm:5,xp:0,c:'#4a2a6b',from:1e9,w:0}
};
