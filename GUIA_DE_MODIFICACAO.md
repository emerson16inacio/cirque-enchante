# Cirque Enchanté: guia de modificação

Jogo de sobrevivência roguelite em HTML5 Canvas, sem bibliotecas. Este guia explica **onde mexer** para mudar cada coisa.

## 1. Como rodar

| O que você quer | Como |
|---|---|
| Jogar | Abra `index.html` no navegador (Chrome, Edge, Firefox). Funciona direto do disco. |
| Versão em arquivo único | `dist/parque-terra-encantada-arquivo-unico.html` (imagens embutidas, bom para compartilhar). |
| Rodar os testes | `node tests/run.js` (precisa do Node.js). Deve terminar com `FALHAS: 0`. |
| Modo de teste | Abra a página com `#dev` no fim do endereço. Aparecem botões: +100 doces, chefão agora, 5 elites, próxima fase, +500 no Lobby, abrir loja. |

Depois de editar um arquivo de `src/`, basta atualizar a página. As variáveis são globais, então a **ordem** dos `<script>` no `index.html` importa.

## 2. Mapa dos arquivos

| Arquivo | O que tem | Mexa aqui para |
|---|---|---|
| `src/01_setup.js` | canvas, funções auxiliares (`R`, `RI`, `rnd`, `fmt`) | quase nunca |
| `src/02_config_fases.js` | `TITLE`, `STARTER_WEAPON`, `CFG`, **`PHASES`** (as 5 regiões), **obstáculos de colisão** (`pushOut`, `collide`, `procObst`) | mudar o nome, a arma inicial, doces por inimigo, fases ou obstáculos |
| `src/03_save.js` | `SAVE` (localStorage: run, coleção, Lobby e configurações) | mudar o que é salvo |
| `src/04_assets.js` | `ASSETS` e a lista de imagens | trocar ou acrescentar sprites |
| `src/05_estados_fsm.js` | `FSM` (estados permitidos) | acrescentar uma tela nova |
| `src/06_motor_atributos_armas.js` | **`BAL`**, atributos, **`ITEMS`**, `COMBOS`, `PS`, **`WP`** (armas), mapeamento `ICON_FILES` e helpers de ícones | balanceamento, itens, sinergias, armas, ícones |
| `src/07_calculo_e_logica_loja.js` | `recalc()`, escala por onda, colheita, sorteio e compra da loja | regras de preço e raridade |
| `src/08_doceiro_e_lobby.js` | telas do Doceiro, fim de fase, **Lobby** | textos e visual da loja e do Lobby |
| `src/09_visuais_chefes.js` | ícones, névoa, desenho dos chefões 1 e 2 | aparência dos chefões |
| `src/10_entrada.js` | teclado e toque | controles |
| `src/11_inimigos_dados.js` | **`ET`** (tabela de inimigos) | vida, dano, velocidade, tamanho |
| `src/12_estado_particulas.js` | `reset()` (começo de cada fase), partículas | o que reinicia a cada fase |
| `src/13_combate_esfera_levelup.js` | `hurt`, `die`, `hitPlayer`, Esfera Mágica, level-up | regras de combate e drops |
| `src/14_telas_som_feedback.js` | menu, derrota, pausa, som sintetizado | textos de telas e sons |
| `src/15_spawn_update.js` | `spawn`, `bossAI`, `update` | comportamento dos inimigos e chefões |
| `src/16_desenho_hud.js` | `drawGround`, `drawEnemy`, `drawPlayer`, `render`, `hud`, **configurações**, **`TRAPDEF`** (armadilhas) e **`abil`** (habilidades dos inimigos) | aparência, cenário, HUD, tela de configurações, armadilhas, habilidades |
| `src/17_game_loop_dev.js` | loop do jogo e modo `#dev` | quase nunca |
| `src/18_menu_background.js` | fundo animado e paletas do menu (`MenuVortex`) | aparência e movimento do fundo do menu |

## 3. Ajustar a dificuldade (`BAL`, em `src/06_motor_atributos_armas.js`)

Todos os números ficam no objeto `BAL`. Valores atuais entre parênteses.

| Constante | Efeito | Para deixar mais fácil | Mais difícil |
|---|---|---|---|
| `diff` (1) | multiplica a vida de todos os monstros | 0,85 | 1,2 |
| `spawnPerWave` (1,2) | quantos inimigos a mais por segundo a cada onda (é a alavanca mais forte) | 0,9 | 1,5 |
| `spawnBase` (1,5) | inimigos por segundo na onda 1 | 1,0 | 2,0 |
| `maxEnemies` (300) | limite de inimigos na tela (afeta desempenho) | 200 | 380 |
| `hpLin`, `hpQuad` (0,15 e 0,03) | vida do monstro = base × (1 + hpLin·W + hpQuad·W²) | reduzir | aumentar |
| `dmgLin` (0,10) | dano do monstro = base × (1 + dmgLin·W) | reduzir | aumentar |
| `phaseWaveCarry` (5) | cada fase começa 5 ondas à frente da anterior na fórmula | 3 | 7 |
| `lvStep` (0,3) | cada nível de arma soma 30% do dano base | 0,4 | 0,2 |
| `armorK` (15) | armadura reduz o dano em K/(K+armadura) | 12 (armadura vale mais) | 20 |
| `dodgeCap` (60) | teto da esquiva em % | 70 | 40 |
| `priceInfl`, `priceStack` (0,05 e 0,25) | preços sobem com a onda da loja e com cada cópia comprada | reduzir | aumentar |
| `poolFraction` (0,6) | fração do catálogo desbloqueado que o Doceiro vende na run | 0,8 | 0,4 |
| `harvMul`, `harvGrow`, `harvPeak`, `harvDecay` | força da colheita e sua curva | aumentar `harvMul` | reduzir |
| `orbBase`, `orbElite`, `orbLuck` | chance de Esfera Mágica | aumentar | reduzir |
| `permadeath` (true) | `false` faz morrer apenas repetir a fase, sem perder a run | `false` | `true` |
| `abilChance` (0,5) | fração dos inimigos que usam habilidades (investida, salto, bandagem etc.); elites sempre usam | 0,3 | 0,8 |

**W** é a "onda global": onda atual (1 a 10) + (fase − 1) × `phaseWaveCarry`.

Também em `CFG` (`src/02_config_fases.js`): `dropChance` (chance de um inimigo comum soltar doce), `candy` (quantidade por tipo de inimigo), `bank` (quanto do dinheiro volta como doces do Lobby), `shopSlots` (itens por loja).
Preços de desbloqueio do Lobby: `UNLOCK_PRICE` e `WUNLOCK` em `src/08_doceiro_e_lobby.js`.

Dica de calibração: mude **uma** constante por vez e jogue uma run inteira.

## 4. Receitas

### 4.1 Criar um item novo
Em `ITEMS` (`src/06_motor_atributos_armas.js`), acrescente uma linha:

```js
mk('id_unico','Nome do Item', tier, preçoBase, limiteDeCópias, ['tag1','tag2'], {atributo:valor, outro:-valor}),
```
- `tier`: 1 comum, 2 incomum, 3 raro, 4 lendário.
- Atributos possíveis (lista em `BASE_STATS`): `maxHp, hpRegen, lifeSteal, dmgPct, melee, ranged, elemental, engineering, attackSpeed, crit, range, armor, dodge, speed, luck, harvest, pickup, xpGain, eHp, eDmg, boom, dodgeHeal, turretBonus`.
- Valores negativos são o "ponto fraco" do item. `eHp` e `eDmg` aumentam vida e dano dos monstros.
- Tags dão sinergia (ver `COMBOS`). Tags atuais: `doce, fogo, circo, mecanico, sorte, vampiro, pontaria, corrida`. O primeiro tag escolhe o ícone (`ICON`).
- O item aparece sozinho na loja e no Lobby. Itens de tier 1 já nascem desbloqueados; os outros precisam ser desbloqueados no Lobby.

### 4.2 Criar uma sinergia
Em `COMBOS`: `{tag:'fogo',n:'Nome',at:[[3,{elemental:4}],[6,{elemental:10}]]}` significa: com 3 itens da tag, ganha +4 elemental; com 6, +10.

### 4.3 Criar um atributo novo
1. Acrescente em `BASE_STATS` (valor inicial) e em `STAT_NAMES` (texto; comece com `%` se for porcentagem).
2. Use o valor onde quiser, por exemplo `ST.meuAtributo` dentro de `hurt()`, `hitPlayer()` ou `update()`.
3. Dê o atributo a algum item em `ITEMS`. O painel de pausa e a descrição dos itens já o mostram.

### 4.4 Criar uma arma nova
Em `WP` (mesmo arquivo) copie uma arma existente e ajuste:
- `base`: dano base. `scale`: de quais atributos o dano depende, por exemplo `{melee:1}` soma 1 de dano por ponto de corpo a corpo.
- `cd(l)`: tempo de recarga por nível (1 a 5). `fire(l)`: o que acontece ao disparar. Use `wd('id',l)` para obter o dano já calculado (base, nível, atributos e % de dano).
- `t`: tier (1 a 3) e `price`: preço de compra. Armas aparecem no Doceiro e no Lobby automaticamente.
- Se precisar de novo tipo de projétil, trate-o em `update()` (`src/15_spawn_update.js`) e desenhe em `render()` (`src/16_desenho_hud.js`).
- No Palhaço Mestre, `fireBossFist` usa `boss-combo-orb`; `fireBossPower` combina a estrela central com um leque ampliado de doze cartas; `fireBossRadial` usa `boss-radial-card`. Os três PNGs ficam em `assets/attacks/`.

### 4.5 Criar um inimigo novo
1. Em `ET` (`src/11_inimigos_dados.js`): `nome:{n:'Plural',r:raio,hp:vida,sp:velocidade,dm:dano,xp:xp,c:'#cor',w:peso}`. Vida e dano são valores da onda 1; a fórmula de onda os multiplica.
2. Inclua o tipo no `roster` de uma fase: `['nome', segundosParaComeçar]`.
3. Desenho: em `drawEnemy()` (`src/16_desenho_hud.js`) acrescente um `else if(k==='nome'){ ... }`. Sprites: veja a seção 5.
4. Comportamento especial (investida, tiro etc.): em `update()`, dentro do laço de inimigos, siga o exemplo da bruxa (`e.k==='witch'`).

### 4.6 Criar ou editar uma fase
Cada fase é um objeto em `PHASES` (`src/02_config_fases.js`):

| Campo | Significado |
|---|---|
| `name` | nome mostrado na HUD |
| `roster` | `[['tipo', segundos], ...]` inimigos e quando começam a aparecer |
| `tint`, `fog` | cores do chão e da névoa |
| `deco`, `dw`, `lc` | tipo de decoração (`circus`, `castle`, `forest`, `heart`), densidade `[lápide, árvore, abóbora/cogumelo, lampião]` e cor do brilho |
| `bg` | (opcional) imagem de fundo pronta; `w/h` definem o mapa e devem preservar a proporção da imagem; a câmera fica dentro desses limites |
| `boss` | `name, look, hp, summon, bc, tp` (`tp:1` = teleporta) |
| `cfg` | multiplicadores: vida, dano, velocidade, spawn, `eliteChance` |

O jogo termina na última fase da lista. Para ter 6 fases, acrescente um objeto no fim do array.

Aparência do chefão: `look` chama `drawClownBoss`, `drawCountess` ou `drawAlpha`. Se `look` for vazio, desenha o Drácula (em `drawEnemy`).

### 4.7 Trocar o fundo de uma fase por arte pronta
1. Coloque a imagem em `assets/backgrounds/` e registre seu caminho real em `src/04_assets.js` (por exemplo `"bg-circo":"assets/backgrounds/circo.webp"`).
2. Na fase, acrescente `bg:{key:'circo',w:2400,h:1117,glows:[]}`. `w` e `h` são o tamanho do mapa em pixels do mundo e devem ter a mesma proporção da imagem para evitar distorção. `glows` são luzes `[x,y,raio,'r,g,b',intensidade]`, com x e y em fração da imagem (0 a 1).

### 4.8 Armadilhas
Ficam em `TRAPDEF` (`src/16_desenho_hud.js`). **Toda armadilha avisa antes de ferir**: contorno vermelho tracejado, "!" e preenchimento que cresce durante o aviso. Tipos (`kind`):

| `kind` | Como funciona | Exemplos |
|---|---|---|
| `zone` | repete aviso, ativa (dano a cada 0,5 s) e pausa | `confetti`, `poison`, `energy` |
| `roots` | como `zone`, mas também prende (velocidade x0,25) | `roots` |
| `spikes` | aviso, espinhos sobem 0,7 s e ferem uma vez | `spikes` |
| `blast` | aviso e uma explosão que também fere monstros | `blast`, `log` (tronco que cai) |
| `balloon` | balão parado; ao chegar perto (jogador ou monstro) o pavio acende e explode | `balloon` |
| `knife` | linha vermelha de aviso e depois 5 facas em sequência | `knife` |

- **Quais aparecem em cada fase:** `PHASES[i].traps` (lista de ids). **Quantas ao mesmo tempo:** `round(cfg.trapDensity x 20)` (fase 1: 2, fase 5: 6). Começam depois de 1 minuto, crescem até a onda 6 e não surgem durante o chefão.
- **Dano:** `dmg` x escala de dano da onda (`trapDmg`). Aviso: `warn` (segundos). Raio: `r`. Cores: `col`.
- **Criar uma armadilha nova:** acrescente uma entrada em `TRAPDEF` com um `kind` existente (por exemplo `{n:'Lava',kind:'zone',r:90,warn:1.2,act:3,cd:[3,5],dmg:6,col:'#ff5a1a'}`) e coloque o id em `PHASES[i].traps`. Um `kind` novo exige tratar em `updateTraps()` e `drawTraps()`.
- Inimigos também criam armadilhas (palhaço lançador, bruxa); no máximo 6 ao mesmo tempo (`sysTraps`).
- **Testar:** abra com `#dev` e use o botão "Armadilhas" (cria uma de cada tipo ao redor).

### 4.9 Colisão com o cenário
- **Fase com arte (`bg`):** os obstáculos ficam em `PHASES[i].bg.obst`, em **pixels da imagem** (`iw` e `ih` são o tamanho da imagem): `['c',x,y,raio]` círculo, `['e',x,y,rx,ry]` elipse, `['r',x,y,meiaLargura,meiaAltura]` retângulo. Na fase 1 são o carrossel, o portão, a bilheteria, o trailer, a barraca de doces, os postes e os bancos.
- **Fases procedurais:** os obstáculos nascem da mesma semente que desenha lápides, troncos, postes e atrações (`procObst()`), então o que se vê é o que bloqueia.
- Jogador e monstros terrestres colidem; morcegos e chefões ignoram. Projéteis atravessam.
- **Ver e ajustar:** abra com `#dev` e ligue o botão "Colisões": os contornos aparecem em azul-claro. Ajuste os números em `bg.obst` até encaixarem na arte.

### 4.10 Habilidades dos inimigos
Funções `abil()` e `startWarn()` (`src/16_desenho_hud.js`). Todas avisam com círculo vermelho e "!" sobre o inimigo, e têm recarga (elites 25% mais rápidas; nas ondas 1 a 4 mais lentas, até 2x). Só parte dos inimigos usa (`BAL.abilChance`).

| Inimigo | Habilidade |
|---|---|
| Palhaço | investida (3,4x de velocidade por 0,4 s); 1 em 4 joga bomba (armadilha `blast` no jogador) |
| Vampiro | investida rápida; 30% curam 20% da vida ao atacar |
| Múmia | bandagem: prende o jogador por 1,3 s se ele estiver a menos de 150 px |
| Bruxa | poça de veneno no jogador, invoca 2 morcegos (até 8) e atira |
| Lobisomem | salto (5x de velocidade por 0,35 s) |

Para criar uma nova: acrescente um ramo em `abil()` (use `startWarn(e,'dash',aviso,{dur,mult})` para investidas) e, se precisar de um efeito próprio, trate-o quando o aviso acabar.

### 4.11 Tela de configurações
`settingsScreen(voltarPara)` e `setOpt()`. Opções: som (mudo), volume, tremor de tela, números de dano, flash vermelho, dificuldade (Fácil 0,85, Normal 1, Difícil 1,2 = `BAL.diff`). Ficam em `SAVE.d.set` e **não** se perdem ao morrer nem ao reiniciar o progresso. Para criar uma opção: acrescente o valor padrão em `SAVE.def()` (`set:{...}`), um botão em `settingsScreen()` e use `SAVE.d.set.minhaOpcao` onde quiser.

### 4.12 Ícones por imagem
Qualquer ícone pode ser trocado por PNG **sem mexer no código**: coloque o arquivo em `assets/icons/` com o nome da chave (lista completa em `assets/icons/LEIA-ME.txt`, 74 chaves). Exemplos: `w-whip.png` (Chicote), `p_hp.png` (level-up de vida), `i-trevo.png` (item Pé de Coelho), `t-fogo.png` (ícone padrão de todos os itens com tag fogo), `candy.png`, `orb.png`.
- Se o arquivo existir, o jogo usa a imagem (cartas, pausa, HUD e itens do chão); se não, usa o emoji.
- Item sem imagem própria usa `t-<tag>` e depois o emoji. Os arquivos são lidos só na versão em pastas (`CFG.iconFiles`).
- No código use `icon(chave, emoji, px)` para HTML e `drawIcon(chave, emoji, x, y, px)` para o canvas.

## 5. Sprites

Os arquivos ficam em `assets/` e são listados em `src/04_assets.js` como `chave: caminho`. Para trocar um sprite, substitua o arquivo mantendo o nome e o tamanho (ou ajuste a escala no código de desenho).

| Chave | Arquivo | Uso |
|---|---|---|
| `idle-<direção>` | `assets/player/idle/` | jogador parado (8 direções, 48 px) |
| `walk-<direção>-<n>` | `assets/player/walk/` | caminhada do jogador, 6 quadros de 80 px, nas 8 direções |
| `<direção>` | `assets/player/run/` | quadro estático de corrida (reserva) |
| `clownw-<east,west,north,south>-<n>` | `assets/enemies/clown/walk/` | palhaço, 8 quadros de 80 px |
| `clown-<direção>` | `assets/enemies/clown/static/` | palhaço estático, usado se faltar um ciclo |
| `vamp-<east,west,north,south>-<n>` | `assets/enemies/vampire/walk/` | vampiro, 9 quadros de 64 px |
| `mummy-<east,north,north-east,north-west,south,south-east,south-west>-<n>` | `assets/enemies/mummy/walk/` | múmia, 8 quadros de 80 px em 7 direções. Só west é o espelho de east |
| `bg-park1` | `assets/backgrounds/` | fundo da fase 1 |

Direções: `east, west, north, south, north-east, north-west, south-east, south-west`.

**Como o desenho escolhe o quadro:** funções `drawPlayer`, `drawClownSprite` e `drawVampSprite` em `src/16_desenho_hud.js`. Elas usam a posição do jogador em relação ao inimigo, o tempo (`t`) para animar, e um ponto fixo nos pés para não "pular" entre os quadros. Se um sprite faltar, o jogo desenha o fallback geométrico.

**Para ligar um sprite novo (por exemplo a bruxa):**
1. Coloque os quadros em `assets/enemies/witch/walk/` e liste em `src/04_assets.js` (`"witch-east-0": "assets/enemies/witch/walk/east-0.png"`...).
2. Copie `drawVampSprite` para `drawMummySprite` ajustando o prefixo, o número de quadros e as proporções.
3. Em `drawEnemy`, chame-a antes do desenho geométrico: `else if(k==='witch'&&drawWitchSprite(e,r,f)){}`.

## 6. Estados e fluxo

```
menu -> play -> bossintro -> play -> phasedone -> merchant -> transition -> play (próxima fase)
play -> pause / levelup / orb  (e volta para play)
play -> over -> lobby -> play (nova run)
fase 5 vencida -> complete -> lobby
```
Só as transições listadas em `FSM` são aceitas (`go('estado')`). Para criar uma tela nova, acrescente o estado em `FSM` e uma função que chame `go()` e `ov(html)`.

## 7. Economia e progresso

- **Doces da run** (`SAVE.d.candy`): ganhos em combate, gastos no Doceiro. Somem ao morrer (metade vira doces do Lobby).
- **Doces do Lobby** (`SAVE.d.bank`): permanentes. Gastam-se em desbloqueios.
- **`unlocked`**: o catálogo que o Doceiro pode vender. **`owned`**: o que você já comprou alguma vez (alimenta a Esfera Mágica).
- **`inv` e `wlv`**: itens e níveis de armas **da run atual**. **`pool`**: o que o Doceiro vende nesta run (sorteado de novo a cada run).
- Level-up (XP), Esfera Mágica e armas pegas no combate valem **só até o fim da fase** (`reset()` os limpa). Itens comprados valem pela run.
- Save: chave `pte_save_v3` no `localStorage`. Para zerar, use "Reiniciar progresso" no menu ou apague a chave no navegador.

## 8. Fórmulas de combate

- Dano da arma = (base × (1 + 0,3 × (nível − 1)) + Σ atributo × escala) × (1 + %dano/100). Crítico multiplica por 2.
- Armadura: dano recebido × 15/(15 + armadura). Armadura negativa aumenta o dano.
- Esquiva: chance em %, no máximo 60.
- Roubo de vida: chance de curar 1 de vida por golpe, no máximo a cada 0,12 s.
- Regeneração: (1 + (reg − 1)/2,25)/5 × 4 de vida por segundo.
- Queimadura (Elemental): dano por segundo = 2 + 0,6 × elemental, por 3 s.
- Colheita: doces no fim de cada onda = colheita × 2 × curva (cresce 5% por onda até a 12, depois cai 10% por onda).

## 9. O que ainda é provisório

- **Sprites ausentes:** bruxa, lobisomem, morcego, os 5 chefões, o Doceiro (hoje um desenho SVG simples) e as estruturas de engenharia (torre, mina, caixa). Faltam também os ciclos diagonais do palhaço e do vampiro, o oeste da múmia e os quadros de ataque, dano e morte do jogador.
- **Ícones:** todos ainda são emojis até você colocar PNGs em `assets/icons/`.
- **Fundos ausentes:** fases 2 a 5 usam cenário desenhado por código (com colisão e armadilhas já funcionando).
- **Não implementado:** inimigos lendários, drops especiais de elite, padrões de ataque exclusivos dos chefões (todos usam investida, rajada e invocação; só Condessa e Drácula teleportam), mecânicas especiais de fase (plataformas móveis, zonas de escuridão), música.
- A dificuldade foi calibrada com um bot na fase 1; as fases 2 a 5 precisam de teste com jogadores.
