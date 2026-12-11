# O que falta para terminar o jogo

Estado conferido no código e na pasta `assets/` do projeto. Legenda: **Pronto**, **Parcial** (existe, mas incompleto ou provisório), **Falta**.

## 1. Resumo por área

| Área | Estado | O que existe hoje |
|---|---|---|
| Fluxo do jogo (menu, 5 fases, chefões, Doceiro, Lobby, save) | Pronto | Funciona de ponta a ponta e tem 57 testes automáticos |
| Atributos, itens, sinergias, armas, Esfera Mágica | Pronto | 9 armas, 36 itens, 16 melhorias, 7 sinergias |
| Balanceamento | Parcial | Calibrado com bot só na Fase 1. Fases 2 a 5 sem teste com jogadores |
| Arte do jogador | Parcial | Parado e andando; faltam ataque, dano, morte e interação |
| Arte dos inimigos | Parcial | Palhaço, vampiro e múmia com sprite; bruxa, lobisomem e morcego ainda são formas geométricas |
| Arte dos chefões | Falta | Os 5 são desenhos geométricos provisórios |
| Cenários | Parcial | Só a Fase 1 tem arte; fases 2 a 5 são desenhadas por código |
| Ícones e efeitos de ataque | Falta | Emojis nos ícones; ataques desenhados com formas simples |
| Armadilhas por fase | Pronto | 9 tipos com aviso antes do dano; faltam mecânicas especiais (plataformas móveis, zonas de escuridão) |
| Colisão com o cenário | Pronto | Obstáculos da arte da fase 1 e das fases procedurais; ajustáveis |
| Comportamentos especiais dos inimigos | Pronto | Investida, bomba, dreno, bandagem, veneno, invocação e salto, todos com aviso |
| Som e música | Parcial | 14 sons sintetizados; nenhuma música. Volume e mudo já estão na tela de configurações |
| Configurações | Pronto | Som, volume, tremor, números de dano, flash e dificuldade |
| Ícones por imagem | Pronto | Basta colocar PNGs em `assets/icons/`; faltam os ícones em si |
| Menus e interface (arte) | Parcial | Funciona, mas sem logo, molduras ou arte própria |

## 2. Arte que falta (com medidas, seguindo o que já está no jogo)

Padrão atual: quadros de 80x80 px (vampiro 64x64), fundo transparente, 6 a 9 quadros por ciclo de caminhada, uma pasta por direção.

### 2.1 Jogador
| O quê | Quadros | Observação |
|---|---|---|
| Caminhada west e north-west | 6 cada | Hoje são o espelho de east e north-east (lanterna fica do lado errado) |
| Ataque / lançar | 4 por direção (mínimo 4 direções) | Hoje só há um pisca ao tomar dano |
| Dano | 2 por direção | Opcional: flash já funciona |
| Morte | 6 a 8 | A tela de derrota usa susto sonoro e visual, sem animação do personagem |
| Interação com o Doceiro | 4 | Falta no Lobby e na loja |

### 2.2 Inimigos
| Inimigo | Já existe | Falta |
|---|---|---|
| Palhaço | caminhada east, west, north, south (8 quadros) | Diagonais (4 direções x 8). Opcional: ataque |
| Vampiro | caminhada east, west, north, south (9 quadros) | Diagonais (4 x 9). Opcional: investida e mordida |
| Múmia | 7 direções (8 quadros) | West próprio (hoje é espelho) |
| Bruxa | nada (geométrico) | Pelo menos 4 direções x 8 quadros, mais 4 quadros de lançar feitiço |
| Lobisomem | nada (geométrico) | Pelo menos 4 direções x 8 quadros, mais pose de salto |
| Morcego (invocado pelos chefões) | nada | 1 direção x 4 quadros de voo (o código espelha) |
| Elites e lendários | só um anel dourado e barra de vida | Variantes de aparência (podem ser recolorações) |

### 2.3 Chefões (5)
Palhaço Mestre, Diretor do Circo, Condessa Vampira, Alfa dos Lobisomens, Verdadeiro Drácula. Para cada um: caminhada em 4 direções x 8 quadros (tela de 128x128, são maiores que os inimigos), 1 pose de ataque (4 quadros) e uma arte de apresentação grande (256x256) para a entrada.

### 2.4 Cenários
Fases 2 a 5 precisam de uma imagem como a da Fase 1 (`park1.jpg`): Circo dos Horrores, Castelo das Sombras, Floresta Maldita, Coração do Parque. Preserve a proporção original ao definir o tamanho de cada mapa e anote a posição das luzes (lampiões, velas, cogumelos) para o brilho.

### 2.5 Ícones e efeitos
| O quê | Quantidade | Onde entra |
|---|---|---|
| Ícones de armas | 9 | cartas, HUD, pausa (hoje emojis) |
| Ícones de level-up | 16 | cartas de level-up |
| Ícones por tag de item | 8 (opcional: 36, um por item) | Doceiro e Lobby |
| Doce, cristal de XP, Esfera, cura | 4 | hoje desenhados por código |
| Efeitos de ataque | cerca de 15 | arco do chicote, poça, cruz, onda, feixe, sino, torre, mina, caixa, bala, explosão, projétil inimigo, queimadura, lentidão, atordoamento |
| Doceiro (sprite) | 1 parado + 4 de interação | hoje é um SVG simples |

### 2.6 Interface
Logo do jogo, moldura de HUD, cartas por raridade, botões e ícone de pausa. A fonte dos títulos (Creepster) vem da internet; offline o jogo usa uma fonte comum.

### 2.7 Áudio
Música: menu e Lobby, 5 fases, chefão. Efeitos: os 14 sons atuais são sintetizados; dá para manter ou trocar por arquivos.

## 3. Jogabilidade e mecânicas

**Já feito:** armadilhas por fase com aviso, colisão com o cenário, habilidades dos inimigos, tela de configurações e sistema de ícones por imagem.

**Ainda não existe:**

| Item | Estado hoje | Onde implementar |
|---|---|---|
| **Inimigos lendários** (terceiro tier, com habilidades e recompensas raras) | Falta; só normal e elite. Os doces de lendário existem em `CFG.candy.legendary`, mas nenhum inimigo os usa | `spawn()` em `15_spawn_update.js` |
| **Drops especiais de elite** (Coração Dourado, Bala de Prata, Olho da Bruxa etc., com raridade) | Falta. A Esfera Mágica cobre parte da ideia | `die()` em `13_combate_esfera_levelup.js` |
| **Padrões de ataque exclusivos dos chefões** e fases de comportamento | Parcial: todos usam investida, rajada e invocação; só Condessa e Drácula teleportam | `bossAI` em `15_spawn_update.js` |
| **Entrada cinematográfica dos chefões** | Parcial: barras pretas, nome e tremor | `render()` e `spawnBoss` |
| **Mecânicas especiais por fase** (barracas escondendo inimigos, plataformas móveis, carrinhos, zonas de escuridão) | Falta | nova seção por fase |
| **Quadro de conquistas / estatísticas** | Falta (existe só o recorde de fase) | `SAVE.d` |

## 4. Acabamento e testes
- **Balanceamento das fases 3 a 5** e da economia (preços, doces, valores do Lobby) com jogadores reais.
- **Teste em celular** (toque, desempenho, tamanho dos botões). O joystick e o botão de pausa existem, mas não foram testados em aparelho.
- **Desempenho** com 300 inimigos e sprites grandes dos chefões.
- **Acessibilidade**: opção de reduzir tremor e flashes, tamanho do texto.
- **Créditos e licenças** das artes e da fonte.

## 5. Ordem sugerida
1. **Fase 1 completa e polida**: diagonais do palhaço e do vampiro, sprite do Palhaço Mestre, ícones e sprites de ataque (a colisão e as armadilhas já estão feitas).
2. **Padrões dos chefões** (e mecânicas especiais de fase), uma fase por vez.
3. **Teste com jogadores** da dificuldade e dos ajustes de colisão.
4. **Arte das fases 2 a 5**: fundo, inimigos novos (bruxa, lobisomem) e chefão de cada uma.
5. **Música**, balanceamento final com testes de jogadores e acabamento da interface.

Dica: os ícones podem ser trocados um por um (coloque o PNG em `assets/icons/`) e as armadilhas e colisões podem ser ajustadas conforme as artes novas chegam.
