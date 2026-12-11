# Prompts de pixel art - Fase 1 (Ataques)

Fluxo recomendado para criar e integrar os quadros de ataque:

1. Use o modo de pixel-art com uma imagem de referencia, fundo transparente e fundo puro, sem antialiasing.
2. Gere cada pacote em quadros separados. Evite uma unica imagem com varias poses: use nomes `atk-<ataque>-<indice>.png`.
3. Exportar PNG transparente, nao redimensionar com interpolacao, e importar com filter nearest/pixelated.
4. Depois de gerar, compare o primeiro frame em tamanho real (32/48/64/96 px) e ajuste contraste antes de integrar.

Paleta global: preto `#050209`, violeta `#6b2a9a`, roxo `#b36bff`, rosa `#ff5fa2`, azul `#4fd8ff`, dourado `#ffd23f`, laranja `#ff7a1a`, creme `#f3e9d2`, branco `#ffffff`.

## whip - Chicote Espectral
Arquivos: `atk-whip-0.png` a `atk-whip-4.png`, `96x96`.

Prompt base por frame:
"Pixel art 2D, ataque de chicote espectral em arco, 96x96 px por frame, fundo transparente, 1 silhouette por frame, arco violeta com borda branca nítida, ponta brilhante, anti-aliasing desativado, paleta limitada, orientado para a direita, nenhuma grade, nenhum texto."

Poses: 0 arco comprimido; 1 inicio do arco; 2 impacto; 3 arco alto; 4 dissipacao.

## holy - Agua Benta
Arquivos: `atk-holy-0.png` a `atk-holy-3.png`, `64x64`.

Prompt:
"Poça mágica de água benta, vista superior, 64x64 px por frame, fundo transparente, círculo irregular azul translúcido, borda branca-azulada, bolhas e brilho sagrado, 4 quadros em loop contínuo, pixel art nítido, paleta limitada."

## cross - Cruz Bumerangue
Arquivos: `atk-cross-0.png` a `atk-cross-7.png`, `32x32`.

Prompt:
"Cruz bumerangue de metal claro, sprite de 32x32 px por frame, fundo transparente, oito rotações coerentes em 45 graus, brilho dourado e branco nas bordas, silhueta legível, nenhuma sombra fotorrealista, pixel art nítido."

## tele - Onda Telecinética
Arquivos: `atk-tele-0.png` a `atk-tele-7.png`, `96x96`.

Prompt:
"Anel circular de onda telecinética, 96x96 px por frame, fundo transparente, rosa-magenta com borda branca, expansão progressiva homogênea, centro transparente, oito quadros de 10% a 100%, efeito energético pixel art, sem texto."

## light - Lanterna Estroboscópica
Arquivos: `atk-light-cone.png`, `96x96` ou 128 horizontal; `atk-light-flash.png`, `32x32`.

Prompt cone:
"Cone de luz estroboscópica apontando para a direita, textura pixel art transparente, amarelo-creme quente com bordas suaves em blocos, gradiente em pixels, fundo transparente, silhueta reta na base, alto contraste no centro."

Prompt flash:
"Pequeno flash quadrado de lanterna estroboscópica, 32x32 px, estrela branca amarela de impacto, fundo transparente, 2 a 3 blocos luminosos, pixel art nítido."

## bell - Sino da Bicicleta
Arquivos: `atk-bell-0.png` a `atk-bell-3.png`, `32x32`.

Prompt:
"Arco sonoro dourado saindo de um sino de bicicleta, sprite 32x32 por frame, fundo transparente, orientado para a direita, quatro quadros com expansão suave, borda dourada, brilho branco curto, sem sino completo, pixel art nítido."

## turret - Torre de Pelúcia
Arquivos: `atk-turret-0.png`, `atk-turret-1.png`, `48x48`; `atk-bullet.png`, `16x16`.

Prompt torre:
"Torre em forma de ursinho de pelúcia marrom, 48x48 px por frame, vista de cima/três quartos, fundo transparente, dois quadros: neutro e tiro com canhão amarelo recarregado, contorno escuro coeso, pixel art nítido."

Prompt bala:
"Projétil amarelo pequeno de torre mecânica, 16x16 px, disco quadrado com halo translúcido, fundo transparente, pixel art nítido."

## mine - Mina de Confete
Arquivos: `atk-mine-0.png`, `atk-mine-1.png`, `32x32`; `atk-mine-boom-0.png` a `atk-mine-boom-5.png`, `64x64`.

Prompt mina:
"Mina redonda de confete em pixel art, 32x32 px por frame, fundo transparente, corpo escuro, luz vermelha piscante no quadro armado, dois quadros: inerte e armada, borda legível."

Prompt explosao:
"Explosão circular de confete, 64x64 px por frame, fundo transparente, seis quadros em sequência, amarelo, laranja, rosa e branco, impacto rápido seguido de dissipação, silhueta clara, pixel art nítido."

## box - Caixa Surpresa
Arquivos: `atk-box-0.png` a `atk-box-3.png`, `32x32`; `atk-box-boom-0.png` a `atk-box-boom-5.png`, `64x64`.

Prompt caixa:
"Caixa surpresa roxa, 32x32 px por frame, fundo transparente, quatro quadros de abertura: fechada, entreaberta, tampa levantada e mola amarela saltando, contorno escuro, silhueta legível, pixel art nítido."

Prompt explosao:
"Explosão mágica de caixa surpresa, 64x64 px por frame, fundo transparente, seis quadros, violeta, dourado e branco, confete retangular, impacto curto e dissipação, pixel art nítido."
