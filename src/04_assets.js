// ===== 04_assets.js: ASSETS: carregamento de sprites e fundos (caminhos em assets/) =====
// (Faz parte de um único programa: os arquivos são carregados em ordem pelo index.html e compartilham variáveis globais.)
// [assets] carregamento com cache, erro registrado e fallback visual (desenho geométrico) se faltar sprite
const ASSETS={img:{},missing:[],
 load(map){return Promise.all(Object.keys(map).map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{this.img[k]=i;r()};i.onerror=()=>{this.missing.push(k);console.warn('asset ausente:',k);r()};i.src=map[k]})))},
 get(k){return this.img[k]||null},
 loadOptional(map){return Promise.all(Object.keys(map).map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{this.img[k]=i;r()};i.onerror=()=>r();i.src=map[k]})))}};
ASSETS.load({
 "east":"assets/player/run/east.png",
 "south-east":"assets/player/run/south-east.png",
 "south":"assets/player/run/south.png",
 "south-west":"assets/player/run/south-west.png",
 "west":"assets/player/run/west.png",
 "north-west":"assets/player/run/north-west.png",
 "north":"assets/player/run/north.png",
 "north-east":"assets/player/run/north-east.png"
});
// sprites parados (idle), 8 direções: usados quando o jogador não está se movendo
ASSETS.load({
 "idle-east":"assets/player/idle/east.png",
 "idle-south-east":"assets/player/idle/south-east.png",
 "idle-south":"assets/player/idle/south.png",
 "idle-south-west":"assets/player/idle/south-west.png",
 "idle-west":"assets/player/idle/west.png",
 "idle-north-west":"assets/player/idle/north-west.png",
 "idle-north":"assets/player/idle/north.png",
 "idle-north-east":"assets/player/idle/north-east.png"
});
// ciclos de caminhada (6 quadros, 80x80) para east, north e north-east; west e north-west usam o espelho
ASSETS.load({
 "walk-east-0":"assets/player/walk/east-0.png",
 "walk-east-1":"assets/player/walk/east-1.png",
 "walk-east-2":"assets/player/walk/east-2.png",
 "walk-east-3":"assets/player/walk/east-3.png",
 "walk-east-4":"assets/player/walk/east-4.png",
 "walk-east-5":"assets/player/walk/east-5.png",
 "walk-north-0":"assets/player/walk/north-0.png",
 "walk-north-1":"assets/player/walk/north-1.png",
 "walk-north-2":"assets/player/walk/north-2.png",
 "walk-north-3":"assets/player/walk/north-3.png",
 "walk-north-4":"assets/player/walk/north-4.png",
 "walk-north-5":"assets/player/walk/north-5.png",
 "walk-north-east-0":"assets/player/walk/north-east-0.png",
 "walk-north-east-1":"assets/player/walk/north-east-1.png",
 "walk-north-east-2":"assets/player/walk/north-east-2.png",
 "walk-north-east-3":"assets/player/walk/north-east-3.png",
 "walk-north-east-4":"assets/player/walk/north-east-4.png",
 "walk-north-east-5":"assets/player/walk/north-east-5.png"
});
// ciclos de caminhada de south, south-east e south-west (6 quadros cada)
ASSETS.load({
 "walk-south-0":"assets/player/walk/south-0.png",
 "walk-south-1":"assets/player/walk/south-1.png",
 "walk-south-2":"assets/player/walk/south-2.png",
 "walk-south-3":"assets/player/walk/south-3.png",
 "walk-south-4":"assets/player/walk/south-4.png",
 "walk-south-5":"assets/player/walk/south-5.png",
 "walk-south-east-0":"assets/player/walk/south-east-0.png",
 "walk-south-east-1":"assets/player/walk/south-east-1.png",
 "walk-south-east-2":"assets/player/walk/south-east-2.png",
 "walk-south-east-3":"assets/player/walk/south-east-3.png",
 "walk-south-east-4":"assets/player/walk/south-east-4.png",
 "walk-south-east-5":"assets/player/walk/south-east-5.png",
 "walk-south-west-0":"assets/player/walk/south-west-0.png",
 "walk-south-west-1":"assets/player/walk/south-west-1.png",
 "walk-south-west-2":"assets/player/walk/south-west-2.png",
 "walk-south-west-3":"assets/player/walk/south-west-3.png",
 "walk-south-west-4":"assets/player/walk/south-west-4.png",
 "walk-south-west-5":"assets/player/walk/south-west-5.png"
});
// fundo da Fase 1 (arte enviada) e sprites do Palhaço (8 direções, 1 quadro por direção)
ASSETS.load({
 "bg-park1":"assets/backgrounds/park1.jpg",
 "clown-east":"assets/enemies/clown/static/east.png",
 "clown-south-east":"assets/enemies/clown/static/south-east.png",
 "clown-south":"assets/enemies/clown/static/south.png",
 "clown-south-west":"assets/enemies/clown/static/south-west.png",
 "clown-west":"assets/enemies/clown/static/west.png",
 "clown-north-west":"assets/enemies/clown/static/north-west.png",
 "clown-north":"assets/enemies/clown/static/north.png",
 "clown-north-east":"assets/enemies/clown/static/north-east.png"
});
// ciclos de caminhada do Palhaço (8 quadros, 80x80): east (espelhado p/ west) e north; south ainda sem ciclo
ASSETS.load({
 "clownw-east-0":"assets/enemies/clown/walk/east-0.png",
 "clownw-east-1":"assets/enemies/clown/walk/east-1.png",
 "clownw-east-2":"assets/enemies/clown/walk/east-2.png",
 "clownw-east-3":"assets/enemies/clown/walk/east-3.png",
 "clownw-east-4":"assets/enemies/clown/walk/east-4.png",
 "clownw-east-5":"assets/enemies/clown/walk/east-5.png",
 "clownw-east-6":"assets/enemies/clown/walk/east-6.png",
 "clownw-east-7":"assets/enemies/clown/walk/east-7.png",
 "clownw-north-0":"assets/enemies/clown/walk/north-0.png",
 "clownw-north-1":"assets/enemies/clown/walk/north-1.png",
 "clownw-north-2":"assets/enemies/clown/walk/north-2.png",
 "clownw-north-3":"assets/enemies/clown/walk/north-3.png",
 "clownw-north-4":"assets/enemies/clown/walk/north-4.png",
 "clownw-north-5":"assets/enemies/clown/walk/north-5.png",
 "clownw-north-6":"assets/enemies/clown/walk/north-6.png",
 "clownw-north-7":"assets/enemies/clown/walk/north-7.png"
});
// ciclos de caminhada do Palhaço: south e west (8 quadros cada). Agora as 4 direções cardeais têm ciclo próprio.
ASSETS.load({
 "clownw-south-0":"assets/enemies/clown/walk/south-0.png",
 "clownw-south-1":"assets/enemies/clown/walk/south-1.png",
 "clownw-south-2":"assets/enemies/clown/walk/south-2.png",
 "clownw-south-3":"assets/enemies/clown/walk/south-3.png",
 "clownw-south-4":"assets/enemies/clown/walk/south-4.png",
 "clownw-south-5":"assets/enemies/clown/walk/south-5.png",
 "clownw-south-6":"assets/enemies/clown/walk/south-6.png",
 "clownw-south-7":"assets/enemies/clown/walk/south-7.png",
 "clownw-west-0":"assets/enemies/clown/walk/west-0.png",
 "clownw-west-1":"assets/enemies/clown/walk/west-1.png",
 "clownw-west-2":"assets/enemies/clown/walk/west-2.png",
 "clownw-west-3":"assets/enemies/clown/walk/west-3.png",
 "clownw-west-4":"assets/enemies/clown/walk/west-4.png",
 "clownw-west-5":"assets/enemies/clown/walk/west-5.png",
 "clownw-west-6":"assets/enemies/clown/walk/west-6.png",
 "clownw-west-7":"assets/enemies/clown/walk/west-7.png"
});
// ciclo de caminhada do Vampiro (9 quadros, 64x64, lado east). Para west é espelhado.
ASSETS.load({
 "vamp-east-0":"assets/enemies/vampire/walk/east-0.png",
 "vamp-east-1":"assets/enemies/vampire/walk/east-1.png",
 "vamp-east-2":"assets/enemies/vampire/walk/east-2.png",
 "vamp-east-3":"assets/enemies/vampire/walk/east-3.png",
 "vamp-east-4":"assets/enemies/vampire/walk/east-4.png",
 "vamp-east-5":"assets/enemies/vampire/walk/east-5.png",
 "vamp-east-6":"assets/enemies/vampire/walk/east-6.png",
 "vamp-east-7":"assets/enemies/vampire/walk/east-7.png",
 "vamp-east-8":"assets/enemies/vampire/walk/east-8.png"
});
// ciclo do Vampiro de costas (north, 9 quadros)
ASSETS.load({
 "vamp-north-0":"assets/enemies/vampire/walk/north-0.png",
 "vamp-north-1":"assets/enemies/vampire/walk/north-1.png",
 "vamp-north-2":"assets/enemies/vampire/walk/north-2.png",
 "vamp-north-3":"assets/enemies/vampire/walk/north-3.png",
 "vamp-north-4":"assets/enemies/vampire/walk/north-4.png",
 "vamp-north-5":"assets/enemies/vampire/walk/north-5.png",
 "vamp-north-6":"assets/enemies/vampire/walk/north-6.png",
 "vamp-north-7":"assets/enemies/vampire/walk/north-7.png",
 "vamp-north-8":"assets/enemies/vampire/walk/north-8.png"
});
// ciclo do Vampiro de frente (south, 9 quadros)
ASSETS.load({
 "vamp-south-0":"assets/enemies/vampire/walk/south-0.png",
 "vamp-south-1":"assets/enemies/vampire/walk/south-1.png",
 "vamp-south-2":"assets/enemies/vampire/walk/south-2.png",
 "vamp-south-3":"assets/enemies/vampire/walk/south-3.png",
 "vamp-south-4":"assets/enemies/vampire/walk/south-4.png",
 "vamp-south-5":"assets/enemies/vampire/walk/south-5.png",
 "vamp-south-6":"assets/enemies/vampire/walk/south-6.png",
 "vamp-south-7":"assets/enemies/vampire/walk/south-7.png",
 "vamp-south-8":"assets/enemies/vampire/walk/south-8.png"
});
// ciclo do Vampiro west (9 quadros): substitui o espelho do east
ASSETS.load({
 "vamp-west-0":"assets/enemies/vampire/walk/west-0.png",
 "vamp-west-1":"assets/enemies/vampire/walk/west-1.png",
 "vamp-west-2":"assets/enemies/vampire/walk/west-2.png",
 "vamp-west-3":"assets/enemies/vampire/walk/west-3.png",
 "vamp-west-4":"assets/enemies/vampire/walk/west-4.png",
 "vamp-west-5":"assets/enemies/vampire/walk/west-5.png",
 "vamp-west-6":"assets/enemies/vampire/walk/west-6.png",
 "vamp-west-7":"assets/enemies/vampire/walk/west-7.png",
 "vamp-west-8":"assets/enemies/vampire/walk/west-8.png"
});
// ciclo de caminhada da Múmia (8 quadros, 80x80, lado east). Para west é espelhado.
ASSETS.load({
 "mummy-east-0":"assets/enemies/mummy/walk/east-0.png",
 "mummy-east-1":"assets/enemies/mummy/walk/east-1.png",
 "mummy-east-2":"assets/enemies/mummy/walk/east-2.png",
 "mummy-east-3":"assets/enemies/mummy/walk/east-3.png",
 "mummy-east-4":"assets/enemies/mummy/walk/east-4.png",
 "mummy-east-5":"assets/enemies/mummy/walk/east-5.png",
 "mummy-east-6":"assets/enemies/mummy/walk/east-6.png",
 "mummy-east-7":"assets/enemies/mummy/walk/east-7.png"
});
// ciclos da Múmia: north e north-east (8 quadros cada)
ASSETS.load({
 "mummy-north-0":"assets/enemies/mummy/walk/north-0.png",
 "mummy-north-1":"assets/enemies/mummy/walk/north-1.png",
 "mummy-north-2":"assets/enemies/mummy/walk/north-2.png",
 "mummy-north-3":"assets/enemies/mummy/walk/north-3.png",
 "mummy-north-4":"assets/enemies/mummy/walk/north-4.png",
 "mummy-north-5":"assets/enemies/mummy/walk/north-5.png",
 "mummy-north-6":"assets/enemies/mummy/walk/north-6.png",
 "mummy-north-7":"assets/enemies/mummy/walk/north-7.png",
 "mummy-north-east-0":"assets/enemies/mummy/walk/north-east-0.png",
 "mummy-north-east-1":"assets/enemies/mummy/walk/north-east-1.png",
 "mummy-north-east-2":"assets/enemies/mummy/walk/north-east-2.png",
 "mummy-north-east-3":"assets/enemies/mummy/walk/north-east-3.png",
 "mummy-north-east-4":"assets/enemies/mummy/walk/north-east-4.png",
 "mummy-north-east-5":"assets/enemies/mummy/walk/north-east-5.png",
 "mummy-north-east-6":"assets/enemies/mummy/walk/north-east-6.png",
 "mummy-north-east-7":"assets/enemies/mummy/walk/north-east-7.png"
});
// ciclos da Múmia: north-west e south (8 quadros cada)
ASSETS.load({
 "mummy-north-west-0":"assets/enemies/mummy/walk/north-west-0.png",
 "mummy-north-west-1":"assets/enemies/mummy/walk/north-west-1.png",
 "mummy-north-west-2":"assets/enemies/mummy/walk/north-west-2.png",
 "mummy-north-west-3":"assets/enemies/mummy/walk/north-west-3.png",
 "mummy-north-west-4":"assets/enemies/mummy/walk/north-west-4.png",
 "mummy-north-west-5":"assets/enemies/mummy/walk/north-west-5.png",
 "mummy-north-west-6":"assets/enemies/mummy/walk/north-west-6.png",
 "mummy-north-west-7":"assets/enemies/mummy/walk/north-west-7.png",
 "mummy-south-0":"assets/enemies/mummy/walk/south-0.png",
 "mummy-south-1":"assets/enemies/mummy/walk/south-1.png",
 "mummy-south-2":"assets/enemies/mummy/walk/south-2.png",
 "mummy-south-3":"assets/enemies/mummy/walk/south-3.png",
 "mummy-south-4":"assets/enemies/mummy/walk/south-4.png",
 "mummy-south-5":"assets/enemies/mummy/walk/south-5.png",
 "mummy-south-6":"assets/enemies/mummy/walk/south-6.png",
 "mummy-south-7":"assets/enemies/mummy/walk/south-7.png"
});
// ciclos da Múmia: south-east e south-west (8 quadros cada)
ASSETS.load({
 "mummy-south-east-0":"assets/enemies/mummy/walk/south-east-0.png",
 "mummy-south-east-1":"assets/enemies/mummy/walk/south-east-1.png",
 "mummy-south-east-2":"assets/enemies/mummy/walk/south-east-2.png",
 "mummy-south-east-3":"assets/enemies/mummy/walk/south-east-3.png",
 "mummy-south-east-4":"assets/enemies/mummy/walk/south-east-4.png",
 "mummy-south-east-5":"assets/enemies/mummy/walk/south-east-5.png",
 "mummy-south-east-6":"assets/enemies/mummy/walk/south-east-6.png",
 "mummy-south-east-7":"assets/enemies/mummy/walk/south-east-7.png",
 "mummy-south-west-0":"assets/enemies/mummy/walk/south-west-0.png",
 "mummy-south-west-1":"assets/enemies/mummy/walk/south-west-1.png",
 "mummy-south-west-2":"assets/enemies/mummy/walk/south-west-2.png",
 "mummy-south-west-3":"assets/enemies/mummy/walk/south-west-3.png",
 "mummy-south-west-4":"assets/enemies/mummy/walk/south-west-4.png",
 "mummy-south-west-5":"assets/enemies/mummy/walk/south-west-5.png",
 "mummy-south-west-6":"assets/enemies/mummy/walk/south-west-6.png",
 "mummy-south-west-7":"assets/enemies/mummy/walk/south-west-7.png"
});

// Chefe da fase 1: rotações, caminhada e combo de ataque em 8 direções.
const BOSS_DIRS=['east','south-east','south','south-west','west','north-west','north','north-east'];
const bossAssets={};
for(const dir of BOSS_DIRS){
 bossAssets['boss-idle-'+dir]='assets/enemies/Mestre de Cerimônias/rotations/'+dir+'.png';
 for(let frame=0;frame<8;frame++)bossAssets['boss-walk-'+dir+'-'+frame]='assets/enemies/Mestre de Cerimônias/animations/Walking/'+dir+'/frame_'+String(frame).padStart(3,'0')+'.png';
 for(let frame=0;frame<16;frame++)bossAssets['boss-attack-'+dir+'-'+frame]='assets/enemies/Mestre de Cerimônias/animations/Two_Punch_Combo/'+dir+'/frame_'+String(frame).padStart(3,'0')+'.png';
}
ASSETS.load(bossAssets);

ASSETS.load({
 "boss-combo-orb":"assets/attacks/boss-combo-orb.png",
 "boss-central-star":"assets/attacks/boss-central-star.png",
 "boss-radial-card":"assets/attacks/boss-radial-card.png"
});

// Fase 1: sprites opcionais dos ataques. Faltantes continuam no desenho geometrico,
// sem bloquear carregamento nem alterar dano, alcance ou hitboxes.
const ATTACK_ASSETS={};
for(let i=0;i<5;i++)ATTACK_ASSETS['atk-whip-'+i]='assets/attacks/atk-whip-'+i+'.png';
for(let i=0;i<4;i++)ATTACK_ASSETS['atk-holy-'+i]='assets/attacks/atk-holy-'+i+'.png';
for(let i=0;i<8;i++){
 ATTACK_ASSETS['atk-cross-'+i]='assets/attacks/atk-cross-'+i+'.png';
 ATTACK_ASSETS['atk-tele-'+i]='assets/attacks/atk-tele-'+i+'.png';
}
ATTACK_ASSETS['atk-light-cone']='assets/attacks/atk-light-cone.png';
ATTACK_ASSETS['atk-light-flash']='assets/attacks/atk-light-flash.png';
for(let i=0;i<4;i++)ATTACK_ASSETS['atk-bell-'+i]='assets/attacks/atk-bell-'+i+'.png';
ATTACK_ASSETS['atk-turret-0']='assets/attacks/atk-turret-0.png';
ATTACK_ASSETS['atk-turret-1']='assets/attacks/atk-turret-1.png';
ATTACK_ASSETS['atk-bullet']='assets/attacks/atk-bullet.png';
ATTACK_ASSETS['atk-mine-0']='assets/attacks/atk-mine-0.png';
ATTACK_ASSETS['atk-mine-1']='assets/attacks/atk-mine-1.png';
for(let i=0;i<6;i++){
 ATTACK_ASSETS['atk-mine-boom-'+i]='assets/attacks/atk-mine-boom-'+i+'.png';
 ATTACK_ASSETS['atk-box-boom-'+i]='assets/attacks/atk-box-boom-'+i+'.png';
}
for(let i=0;i<4;i++)ATTACK_ASSETS['atk-box-'+i]='assets/attacks/atk-box-'+i+'.png';
ASSETS.loadOptional(ATTACK_ASSETS);
