# Cirque Enchanté

> **Jogue no navegador:** [Abrir Cirque Enchanté](https://emerson16inacio.github.io/cirque-enchante/)
>
> O endereço será ativado quando o repositório for publicado e o GitHub Pages concluir a primeira implantação.

Um roguelite de sobrevivência ambientado em um circo amaldiçoado. Enfrente hordas e chefes, atravesse cinco regiões e fortaleça sua jornada entre as partidas.

## Sobre o jogo

Cirque Enchanté combina combate em arena, progressão por melhorias e exploração de um parque de diversões sombrio. O projeto inclui menu e lobby, salvamento de progresso, armas e melhorias, chefes com ataques próprios e trilha sonora que acompanha os estados do jogo.

## Tecnologias

- **HTML5** para a estrutura e a interface do jogo
- **CSS3** para estilos e animações
- **JavaScript** para lógica, renderização e estados do jogo
- **Canvas API** para os gráficos 2D
- **GitHub Pages** e **GitHub Actions** para hospedagem e publicação

## Como jogar

Abra [`index.html`](./index.html) em um navegador moderno ou acesse o link do jogo no topo quando a publicação estiver ativa. Não é necessário instalar dependências para jogar.

## Executar localmente

1. Baixe ou clone este repositório.
2. Abra `index.html` em um navegador moderno.

Para executar os testes automatizados, instale o Node.js e rode:

```bash
node tests/run.js
```

## Estrutura do projeto

| Caminho | Conteúdo |
| --- | --- |
| [`index.html`](./index.html) | Página de entrada do jogo |
| [`src/`](./src/) | Lógica JavaScript, dividida por sistemas |
| [`css/`](./css/) | Estilos e apresentação |
| [`assets/`](./assets/) | Imagens, sprites, cenários e áudio |
| [`tests/`](./tests/) | Testes automatizados |
| [`dist/`](./dist/) | Versão independente em um único arquivo HTML |

Para conhecer os sistemas e fazer alterações, consulte [`GUIA_DE_MODIFICACAO.md`](./GUIA_DE_MODIFICACAO.md), [`LISTA_ATAQUES_E_ICONES.md`](./LISTA_ATAQUES_E_ICONES.md) e [`FALTA_PARA_TERMINAR.md`](./FALTA_PARA_TERMINAR.md).

## Equipe

- **Emerson** — Programação e Design
- **Quiane** — Programação e Design
- **Pedro** — Programação

## Publicação

O GitHub Actions publica automaticamente o jogo no GitHub Pages após cada envio para a branch `main`. O endereço público deste projeto será:

**https://emerson16inacio.github.io/cirque-enchante/**
