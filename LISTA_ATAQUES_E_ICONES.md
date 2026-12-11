# Lista de ataques, melhorias e ícones

Este documento foi gerado a partir do código do jogo (não de memória): tudo o que aparece aqui existe nele. Use-o para trocar ícones e sprites. Os nomes de arquivo e funções permitem achar cada ponto com Ctrl+F.

Resumo: **9 armas** (5 níveis cada), **16 melhorias de level-up**, **36 itens** do Doceiro, **7 sinergias**, **9 armadilhas**, **ataques e habilidades de inimigos e de 5 chefões**.

## 1. Armas (ataques do jogador)

Ícone atual = emoji definido em `WP.<id>.i` (`src/06_motor_atributos_armas.js`). Recarga = segundos nos níveis 1 a 5 (antes de itens de velocidade de ataque).

| id | Ícone | Nome | Tier | Preço base | Dano base | Escala com | Recarga níveis 1 a 5 (s) |
|---|---|---|---|---|---|---|---|
| `whip` | ⚔️ | Chicote Espectral | Comum | 60 | 14 | melee x1 | 0.98 / 0.91 / 0.84 / 0.77 / 0.7 |
| `holy` | 💧 | Água Benta | Incomum | 90 | 4 | elemental x0.6 | 2.58 / 2.36 / 2.14 / 1.92 / 1.7 |
| `cross` | ✝️ | Cruz Bumerangue | Incomum | 90 | 11 | ranged x0.8 | 2.34 / 2.18 / 2.02 / 1.86 / 1.7 |
| `tele` | 🔮 | Onda Telecinética | Incomum | 90 | 8 | elemental x0.5, melee x0.3 | 5.6 / 5.2 / 4.8 / 4.4 / 4 |
| `light` | 🔦 | Lanterna Estroboscópica | Incomum | 90 | 1.8 | ranged x0.12, elemental x0.12 | 3.3 / 3 / 2.7 / 2.4 / 2.1 |
| `bell` | 🔔 | Sino da Bicicleta | Incomum | 90 | 6 | engineering x0.5, ranged x0.25 | 2.7 / 2.5 / 2.3 / 2.1 / 1.9 |
| `turret` | 🧸 | Torre de Pelúcia | Raro | 110 | 5 | engineering x0.7 | 7.5 / 7 / 6.5 / 6 / 5.5 |
| `mine` | 💣 | Mina de Confete | Raro | 110 | 20 | engineering x1.2 | 5.15 / 4.8 / 4.45 / 4.1 / 3.75 |
| `box` | 🎁 | Caixa Surpresa | Raro | 110 | 26 | engineering x1.4 | 6.6 / 6.2 / 5.8 / 5.4 / 5 |

### O que cada ataque faz, o que muda por nível e onde é desenhado

#### ⚔️ Chicote Espectral (`whip`)
- **Ataque:** Golpe em arco no inimigo mais próximo (mira automática).
- **Por nível:** Raio = 80 + 10 x nível. Arco de cerca de 97 graus. No nível 3 ou mais também golpeia para trás.
- **Onde é desenhado:** `16_desenho_hud.js`, laço `for(const f of fx)` (arco roxo com linha branca, dura 0,22 s). O golpe é criado em `WP.whip.fire`.
- **Sprite sugerido:** Animação de 3 a 5 quadros em arco (0,22 s), 96x96 px, virada para o ângulo `f.a`.

#### 💧 Água Benta (`holy`)
- **Ataque:** Arremessa frascos que viram poças que ferem e deixam inimigos lentos.
- **Por nível:** Quantidade = 1 + metade do nível (arredondada para baixo). Raio = 40 + 6 x nível. Duração = 3 + 0,5 x nível s. Dano a cada 0,4 s.
- **Onde é desenhado:** `16_desenho_hud.js`, laço `for(const p of pools)` (círculo azul translúcido com borda e bolhas).
- **Sprite sugerido:** Sprite da poça (64x64, com 4 quadros de brilho) e bolhas subindo.

#### ✝️ Cruz Bumerangue (`cross`)
- **Ataque:** Cruz que sai, atravessa inimigos e volta ao jogador.
- **Por nível:** Cruzes = 1, e 2 no nível 3, e 3 no nível 5. Atravessa tudo e acerta de novo a cada 0,4 s.
- **Onde é desenhado:** `16_desenho_hud.js`, dentro de `for(const p of projs)`, ramo `p.k==='cross'` (cruz branca que gira com `p.rot`).
- **Sprite sugerido:** Sprite 32x32 que gira (ou 8 quadros de rotação).

#### 🔮 Onda Telecinética (`tele`)
- **Ataque:** Pulso circular que empurra e fere em área; destrói projéteis inimigos.
- **Por nível:** Raio máximo = 130 + 22 x nível. Empurra forte. Expande a 460 px/s.
- **Onde é desenhado:** `16_desenho_hud.js`, laço `for(const r of rings)` (anel rosa que se expande e some).
- **Sprite sugerido:** Anel/onda com 6 a 8 quadros de expansão (tamanho dinâmico).

#### 🔦 Lanterna Estroboscópica (`light`)
- **Ataque:** Feixe em cone que persegue o inimigo mais próximo, atordoa 0,3 s e pode queimar.
- **Por nível:** Alcance = 240 + 32 x nível. Duração = 0,9 + 0,15 x nível s. Cone mais largo a cada nível. Dano a cada 0,1 s. Pisca (strobe).
- **Onde é desenhado:** `16_desenho_hud.js`, laço `for(const b of beams)` (gradiente amarelo em cone, pisca a cada 1/30 s).
- **Sprite sugerido:** Cone de luz (textura alongada) e um flash na ponta.

#### 🔔 Sino da Bicicleta (`bell`)
- **Ataque:** Ondas sonoras que saem em todas as direções, atravessam e atordoam 0,5 s.
- **Por nível:** Ondas = 4 (níveis 1 e 2), 6 (3 e 4), 8 (nível 5). Vivem 1,3 s.
- **Onde é desenhado:** `16_desenho_hud.js`, dentro de `for(const p of projs)`, ramo final `else{const a=Math.min(1,p.life*2)...` (dois arcos dourados).
- **Sprite sugerido:** Sprite de arco sonoro 32x32 virado para `p.a`, com leve crescimento.

#### 🧸 Torre de Pelúcia (`turret`)
- **Ataque:** Instala uma torre que atira no inimigo mais próximo.
- **Por nível:** Máximo de torres = 1 + engenharia/8 + torre extra (+1 no nível 4 ou mais). Dura 14 + 2 x nível s. Tiro a cada 0,9 s dividido por (1 + engenharia x 0,025 + vel. de ataque).
- **Onde é desenhado:** `13_combate_esfera_levelup.js`, função `drawStructs`, ramo `s.k==='t'` (ursinho marrom). A bala é `p.k==='bul'` em `16_desenho_hud.js` (círculo amarelo).
- **Sprite sugerido:** Sprite da torre (48x48) com 2 quadros de tiro, e sprite da bala 16x16.

#### 💣 Mina de Confete (`mine`)
- **Ataque:** Minas que armam em 0,6 s e explodem em área quando um inimigo chega a 30 px.
- **Por nível:** Quantidade = 1 + metade do nível. Raio = 55 + 4 x nível. Atordoa 0,4 s. Dura 22 s.
- **Onde é desenhado:** `13_combate_esfera_levelup.js`, `drawStructs`, ramo `s.k==='m'` (círculo escuro com luz vermelha piscando quando armada). A explosão é `boomAt` (partículas).
- **Sprite sugerido:** Sprite da mina (32x32, 2 quadros) e animação de explosão (6 quadros).

#### 🎁 Caixa Surpresa (`box`)
- **Ataque:** Caixa que abre depois de 1,2 s: explosão em área e atordoamento longo.
- **Por nível:** Raio = 80 + 6 x nível. Atordoa 1,2 s. Aparece perto de um inimigo.
- **Onde é desenhado:** `13_combate_esfera_levelup.js`, `drawStructs`, ramo final (caixa roxa com bola amarela saltando).
- **Sprite sugerido:** Sprite da caixa (32x32) com animação de abertura (4 quadros) e a explosão.

Efeitos que se aplicam a qualquer ataque: **crítico** (dano x2, número amarelo), **roubo de vida**, **queimadura** (chance depende de Elemental; dano em laranja), **lentidão** (poças), **atordoamento**. As faíscas de impacto são `burst()` em `src/12_estado_particulas.js` (partículas quadradas coloridas).

## 2. Ataques dos inimigos e dos chefões

| Quem | Ataque | Como funciona | Onde está / como é desenhado |
|---|---|---|---|
| Todos os inimigos | Contato | Causa dano ao encostar. Depois de um golpe você fica invulnerável 0,6 s (e pisca). | `hitPlayer` em `13_combate_esfera_levelup.js` |
| Palhaço, vampiro, lobisomem, múmia, bruxa | Habilidades | Veja a seção 7 e `abil()`: investida, salto, bomba, bandagem, veneno e invocação, todas com aviso. | `abil()` em `16_desenho_hud.js` |
| Bruxa | Projétil | Atira a cada 2,6 s quando você está a menos de 420 px; mantém distância de 230 px. Projétil verde `#9dff4a`, raio 6, velocidade 150, dura 4 s. | `15_spawn_update.js`, ramo `e.k==='witch'`. Desenhado em `16_desenho_hud.js`, laço `for(const b of eb)` (círculo com halo) |
| Vampiro e lobisomem | Movimento sinuoso | Aproximam-se em zigue-zague. | `15_spawn_update.js` |
| Chefões (todos) | Investida | Aviso de 0,7 s (partículas vermelhas e traço), depois dispara por 0,55 s com velocidade x6,5. Intervalo de 6,5 s (4,5 s furioso). | `bossAI` em `15_spawn_update.js` |
| Chefões (todos) | Rajada em círculo | 14 projéteis a cada 2,4 s (1,5 s furioso), dano 12, velocidade 170, dura 5 s, na cor do chefão. | laço do chefão em `update()`; desenhado como os projéteis `eb` |
| Chefões (todos) | Invocação | A cada 6 s invoca 5 inimigos da fase (tipo `summon`), mais fortes. | `update()` e `PH.boss.summon` |
| Condessa Vampira e Drácula | Teleporte | A cada 7 s (5 s furioso) some e reaparece a 190 px do jogador, com fumaça roxa. | `bossAI` (campo `tp`) |
| Chefões (todos) | Fúria | Com menos de 50% de vida, ficam 35% mais rápidos e atacam mais seguido. | `bossAI` |

Chefões por fase:

| Fase | Chefão | Aparência (`look`) | Cor dos projéteis | Invoca |
|---|---|---|---|---|
| 1. Praça de Entrada Assombrada | O Palhaço Mestre | clown | `#ff4d6d` | clown |
| 2. Circo dos Horrores | O Diretor do Circo | ring | `#ffd23f` | vamp |
| 3. Castelo das Sombras | A Condessa Vampira | countess | `#b36bff` | vamp |
| 4. Floresta Maldita | O Alfa dos Lobisomens | alpha | `#ff9a3a` | wolf |
| 5. Coração do Parque | O Verdadeiro Drácula | Drácula (padrão) | `#ff2a4a` | bat |

Funções de desenho dos chefões: `drawClownBoss` (fases 1 e 2) em `09_visuais_chefes.js`; `drawCountess` e `drawAlpha` e o Drácula em `16_desenho_hud.js`, dentro de `drawEnemy`. São desenhos geométricos provisórios.

## 3. Inimigos comuns (para referência de sprite)

| id | Nome | Vida base | Dano base | Velocidade | Raio | Sprite atual |
|---|---|---|---|---|---|---|
| `clown` | Palhaços | 10 | 5 | 58 | 13 | sprite (4 direções animadas + 8 estáticas) |
| `vamp` | Vampiros | 18 | 7 | 78 | 13 | sprite (4 direções animadas) |
| `mummy` | Múmias | 44 | 10 | 42 | 16 | sprite (7 direções animadas) |
| `witch` | Bruxas | 25 | 6 | 62 | 13 | desenho geométrico |
| `wolf` | Lobisomens | 37 | 11 | 112 | 15 | desenho geométrico |
| `bat` | Morcegos | 7 | 5 | 130 | 8 | desenho geométrico |

## 4. Melhorias (atualizações)

### 4.1 Nível das armas (1 a 5)
Cada nível soma 30% do dano base da arma e reduz a recarga. Subir de nível vem de três fontes: **level-up por XP** (vale até o fim da fase), **Doceiro** (vale pela run) e **Esfera Mágica** (até o fim da fase). O número do nível aparece no canto do ícone da arma na HUD.

### 4.2 Melhorias de level-up (16, até 5 vezes cada, valem até o fim da fase)

Ícone = emoji em `PS[...].i` (`src/06_motor_atributos_armas.js`).

| id | Ícone | Nome | Efeito por vez |
|---|---|---|---|
| `p_hp` | 🎃 | Marmita Reforçada | +8 vida máxima |
| `p_reg` | 💤 | Descanso | +1 regeneração |
| `p_spd` | 👟 | Pernas Leves | +4% de velocidade |
| `p_pow` | 🦸 | Fantasia Heróica | +5% de dano |
| `p_asp` | ⚡ | Refri Gelado | +5% vel. de ataque |
| `p_crit` | 🎯 | Olho de Águia | +2% de crítico |
| `p_arm` | 🧥 | Casaco Grosso | +1 armadura |
| `p_dod` | 💨 | Reflexos | +3% de esquiva |
| `p_mel` | 💪 | Braço Forte | +2 dano corpo a corpo |
| `p_ran` | 🏹 | Boa Mira | +2 dano à distância |
| `p_ele` | ✨ | Faísca | +2 dano elemental |
| `p_eng` | 🔧 | Manual de Truques | +2 engenharia |
| `p_luk` | 🍀 | Dedo Cruzado | +6 sorte |
| `p_har` | 💰 | Bolso Furado | +2 colheita |
| `p_mag` | 🍬 | Saco de Doces | +20% alcance de coleta |
| `p_xp` | 📖 | Curioso | +8% de XP |

Também existe o level-up de reserva **Doce Misterioso** (🍬, cura 30 de vida), usado quando faltam opções.

### 4.3 Itens do Doceiro (36)

O ícone de cada item vem do **primeiro tag** dele, pelo mapa `ICON` (seção 5). Para dar um ícone próprio a um item, veja a seção 6.

| id | Ícone (do tag) | Nome | Tier | Preço base | Limite | Tags | Efeito |
|---|---|---|---|---|---|---|---|
| `algodao` | 🍬 | Algodão-Doce | Comum | 22 | 5 | doce | +8 vida máxima, +1 regeneração |
| `luvas` | 🎪 | Luvas de Palhaço | Comum | 24 | 5 | circo | +2 dano corpo a corpo, -1 armadura |
| `estilingue` | 🎯 | Estilingue | Comum | 24 | 5 | pontaria | +2 dano à distância, +6% de alcance |
| `fosforo` | 🔥 | Caixa de Fósforos | Comum | 22 | 5 | fogo | +2 dano elemental, -3 vida máxima |
| `chave` | 🔧 | Chave Inglesa | Comum | 22 | 5 | mecanico | +2 engenharia, -1 dano corpo a corpo |
| `trevo` | 🍀 | Pé de Coelho | Comum | 20 | 5 | sorte | +8 sorte, -2% de velocidade |
| `tenis` | 👟 | Tênis Veloz | Comum | 22 | 4 | corrida | +6% de velocidade, -1 armadura |
| `ima` | 🍀 | Ímã de Fliperama | Comum | 20 | 4 | sorte | +30% alcance de coleta, -2 vida máxima |
| `colete` | 🎪 | Colete Salva-Vidas | Comum | 25 | 5 | circo | +1 armadura, -2% de velocidade |
| `pilhas` | 🔧 | Pilhas Novas | Comum | 25 | 4 | mecanico | +8% vel. de ataque, -5% de alcance |
| `maca` | 🍬 | Maçã do Amor | Incomum | 48 | 4 | doce | +14 vida máxima, +1 regeneração, -2% de esquiva |
| `pipoca` | 🔥 | Pipoca Quente | Incomum | 50 | 4 | fogo, doce | +4 dano elemental, +3% vel. de ataque, -1 armadura |
| `ferro` | 🎪 | Ferro de Marcar | Incomum | 52 | 4 | circo | +4 dano corpo a corpo, +3% de crítico, -8% de alcance |
| `ingresso` | 🍀 | Ingresso Dourado | Incomum | 55 | 3 | sorte | +14 sorte, +2 colheita, -3% de dano |
| `mola` | 🔧 | Mola Maluca | Incomum | 52 | 4 | mecanico | +4 engenharia, -3% de velocidade |
| `dente` | 🦇 | Dente de Plástico | Incomum | 55 | 4 | vampiro | +3% de roubo de vida, -5 vida máxima |
| `mascara` | 🎪 | Máscara de Proteção | Incomum | 50 | 4 | circo | +2 armadura, -3% de velocidade |
| `capa` | 🦇 | Capa Preta | Incomum | 48 | 4 | vampiro | +6% de esquiva, -6 vida máxima |
| `luneta` | 🎯 | Luneta Torta | Incomum | 52 | 4 | pontaria | +4 dano à distância, +15% de alcance, -4% vel. de ataque |
| `cinto` | 🔧 | Cinto de Ferramentas | Incomum | 55 | 3 | mecanico | +3 engenharia, +1 armadura, -2 dano corpo a corpo |
| `coracao` | 🍬 | Coração de Pelúcia | Raro | 82 | 3 | doce | +25 vida máxima, +3 regeneração, -4% de velocidade |
| `fogos` | 🔥 | Fogos de Artifício | Raro | 90 | 3 | fogo | +7 dano elemental, +5% de dano, +6% de explosão ao matar |
| `soco` | 🎪 | Soco Inglês Dourado | Raro | 88 | 3 | circo | +6 dano corpo a corpo, +8% de dano, -2 armadura |
| `roda` | 🍀 | Roda da Fortuna | Raro | 90 | 2 | sorte | +22 sorte, +4 colheita, +6% vida dos monstros |
| `tesla` | 🔧 | Bobina Tesla | Raro | 92 | 3 | mecanico | +7 engenharia, -8 vida máxima |
| `presas` | 🦇 | Presas de Cristal | Raro | 88 | 3 | vampiro | +6% de roubo de vida, +4% de crítico, -1 regeneração |
| `escudo` | 🎪 | Escudo de Carrossel | Raro | 85 | 3 | circo | +4 armadura, +3% de esquiva, -6% vel. de ataque |
| `colheita` | 🍀 | Colheita Sinistra | Raro | 80 | 3 | sorte | +8 colheita, +5 sorte, -12 vida máxima |
| `pata` | 🍀 | Pata de Gato Preto | Raro | 80 | 2 | sorte, vampiro | +10% de esquiva, +1 cura ao esquivar, -8 vida máxima |
| `mira` | 🎯 | Mira de Parque de Tiro | Raro | 86 | 3 | pontaria | +6 dano à distância, +5% de crítico, +10% de alcance, -3% de velocidade |
| `mestre` | 🎪 | Cartola do Mestre | Lendário | 140 | 1 | circo | +4 dano corpo a corpo, +4 dano à distância, +4 dano elemental, +4 engenharia, -5% de velocidade |
| `estrela` | 🍀 | Estrela da Sorte | Lendário | 135 | 1 | sorte | +35 sorte, +8% de crítico, +6 colheita, +10% dano dos monstros |
| `imortal` | 🦇 | Coração Imortal | Lendário | 150 | 1 | vampiro | +10% de roubo de vida, +30 vida máxima, +8% de esquiva, -6% de dano |
| `gerador` | 🔧 | Gerador de Parque | Lendário | 140 | 1 | mecanico | +12 engenharia, +10% vel. de ataque, +8% vida dos monstros, +1 torre extra |
| `isqueiro` | 🔥 | Isqueiro Infernal | Lendário | 145 | 1 | fogo | +12 dano elemental, +12% de explosão ao matar, -2 armadura |
| `lata` | 🎪 | Armadura de Lata | Lendário | 130 | 1 | circo | +8 armadura, -8% de velocidade, -8% de esquiva |

### 4.4 Sinergias (7)

| Tag | Nome | Bônus |
|---|---|---|
| 🍬 doce | Banquete de Doces | 3 itens: +15 vida máxima, +2 regeneração; 6 itens: +35 vida máxima, +5 regeneração, +30% alcance de coleta |
| 🔥 fogo | Pirotecnia | 3 itens: +4 dano elemental; 6 itens: +10 dano elemental, +6% de explosão ao matar |
| 🎪 circo | Trupe do Circo | 3 itens: +3 dano corpo a corpo, +1 armadura; 6 itens: +8 dano corpo a corpo, +10% de dano |
| 🔧 mecanico | Oficina Maluca | 3 itens: +3 engenharia, +5% vel. de ataque; 6 itens: +9 engenharia, +1 torre extra |
| 🍀 sorte | Cassino do Parque | 3 itens: +10 sorte, +2 colheita; 6 itens: +25 sorte, +5 colheita, +5% de crítico |
| 🦇 vampiro | Linhagem Maldita | 3 itens: +3% de roubo de vida; 6 itens: +6% de roubo de vida, +6% de esquiva |
| 🎯 pontaria | Tiro ao Alvo | 3 itens: +3 dano à distância, +10% de alcance; 6 itens: +8 dano à distância, +6% de crítico |

## 5. Todos os ícones do jogo e onde ficam

| O quê | Ícone atual | Onde está definido | Onde aparece |
|---|---|---|---|
| Armas (9) | emojis da tabela 1 | `WP.<id>.i` em `06_motor_atributos_armas.js` | Cartas de level-up, Doceiro, Lobby, Esfera, painel de pausa, HUD (`16_desenho_hud.js`, `ctx.fillText(WP[k].i`) |
| Melhorias de level-up (16) | emojis da tabela 4.2 | `PS[...].i` em `06_motor_atributos_armas.js` | Cartas de level-up |
| Itens (36) | por tag: 🍬 doce, 🔥 fogo, 🎪 circo, 🔧 mecanico, 🍀 sorte, 🦇 vampiro, 🎯 pontaria, 👟 corrida | `ICON` em `06_motor_atributos_armas.js` | Cartas do Doceiro e do Lobby (`08_doceiro_e_lobby.js`, `ICON[e.it.tags[0]]`) |
| Esfera Mágica (carta) | ícone do item ou da arma oferecida | `openOrb` em `13_combate_esfera_levelup.js` | Tela de escolha da Esfera |
| Esfera Mágica (no chão) | círculo roxo brilhante (desenhado por código) | `drawGem`, ramo `g.orb` em `16_desenho_hud.js` | Mapa |
| Cura (no chão) | 🎃 | `drawGem`, ramo `g.heal` em `16_desenho_hud.js` | Mapa |
| Doce (moeda) | balinha embrulhada desenhada por código, cor por valor (rosa, azul, amarelo) | `candyIcon` em `09_visuais_chefes.js` e `drawGem` | Mapa e contador de doces na HUD |
| XP | cristal verde desenhado por código | final de `drawGem` | Mapa |
| Botão de pausa | ❚❚ | `<button id="pz">` em `index.html` e CSS `#pz` | Canto inferior direito |
| Sinergias | usa o ícone do tag | `COMBOS` | Texto da HUD, pausa e Doceiro |

## 6. Como trocar ícones e sprites de ataque

### 6.1 Trocar um ícone por imagem (sem mexer no código)
Coloque um PNG quadrado com fundo transparente em `assets/icons/` com o nome da chave: **`assets/icons/LEIA-ME.txt` lista as 74 chaves**. Exemplos: `w-whip.png`, `w-cross.png`, `p_hp.png`, `i-trevo.png` (um item), `t-fogo.png` (todos os itens da tag fogo), `candy.png`, `orb.png`, `heal.png`, `xp.png`. Se o arquivo existir, o jogo o usa nas cartas, na pausa, na HUD e nos itens do chão; se não, usa o emoji. Vale só na versão em pastas.

### 6.2 Trocar um emoji por outro
Edite a propriedade e salve: `i:'⚔️'` em `WP`, `i:'🎃'` em `PS`, ou o valor em `ICON` (muda todos os itens daquela tag).

### 6.3 Trocar o desenho de um ataque por sprite
Cada ataque é desenhado em `render()` (`16_desenho_hud.js`) com formas do canvas. Para usar um sprite, substitua o desenho do ramo correspondente. Exemplo para a Cruz Bumerangue:

```js
// antes: retângulos brancos que giram
if(p.k==='cross'){ctx.save();ctx.translate(x,y);ctx.rotate(p.rot);ctx.drawImage(ASSETS.get('atk-cross'),-16,-16,32,32);ctx.restore()}
```

Variáveis disponíveis em cada ataque:

- **Chicote:** `f.x, f.y` (origem), `f.a` (ângulo), `f.r` (alcance), `f.life/f.max` (progresso de 1 a 0).
- **Poças:** `p.x, p.y, p.r` (raio), `p.life` (tempo restante).
- **Cruz e sino:** `p.x, p.y`, `p.vx, p.vy`, `p.rot` (só a cruz), `p.a` (ângulo do sino), `p.r`.
- **Onda telecinética:** `r.r` (raio atual), `r.max`.
- **Lanterna:** `b.a` (ângulo), `b.len` (alcance), `b.half` (meio-ângulo).
- **Estruturas:** `s.k` (`t` torre, `m` mina, `b` caixa), `s.x, s.y`, `s.age` (segundos desde que foi posta).
- **Projéteis inimigos:** `b.x, b.y, b.r, b.c` (cor).

Registre cada imagem nova em `src/04_assets.js` (`ASSETS.load`) e use `ASSETS.get('chave')`, que devolve `null` se a imagem faltar. Assim o jogo continua funcionando com o desenho antigo enquanto você troca um por um.

### 6.4 Quadros de animação
Para animar um ataque use o tempo desde o disparo: `Math.floor(age*fps)%quadros`. O tempo de cada efeito está nos campos `life`/`max` (chicote), `age` (projéteis e estruturas) ou `t` (relógio global).

## 7. Armadilhas (para sprites e efeitos)

Definidas em `TRAPDEF` (`src/16_desenho_hud.js`); desenhadas em `drawTraps()`. Todas mostram um aviso antes de causar dano.

| id | Nome | Tipo | Raio | Aviso (s) | Dano base | Cor | Fases |
|---|---|---|---|---|---|---|---|
| `confetti` | Confete tóxico | zone | 70 | 1.2 | 5 | `#c8ff3a` | 1, 2 |
| `poison` | Poça de veneno | zone | 75 | 1.3 | 5 | `#7dff5a` | 3, 4 |
| `energy` | Energia vermelha | zone | 80 | 1.1 | 7 | `#ff3a5a` | 5 |
| `roots` | Raízes que prendem | roots | 68 | 1.2 | 3 | `#8a5a2a` | 4 |
| `spikes` | Espinhos no chão | spikes | 34 | 1 | 11 | `#cfd3e6` | 3, 5 |
| `blast` | Explosão | blast | 80 | 1.3 | 12 | `#ff7a1a` | 2, 3, 5 |
| `log` | Tronco que cai | blast | 70 | 1.3 | 13 | `#8a5a2a` | 4 |
| `balloon` | Balão explosivo | balloon | 90 | 0.9 | 13 | `#ff5fa2` | 1 |
| `knife` | Facas arremessadas | knife | linha de 620 | 1 | 9 | `#e8e8f0` | 2, 5 |

Habilidades dos inimigos (investida, salto, bomba, bandagem, veneno): veja `abil()` em `16_desenho_hud.js`. O aviso é um círculo vermelho com "!" sobre o inimigo; o efeito de investida deixa partículas.
