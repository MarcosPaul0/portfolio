# Portfolio Redesign Specification

**Approved**: 2026-12-17 - user: "Aprovada"

## Problem Statement

O site atual funciona, mas tem cara de template: cards genéricos, nenhum projeto em evidência e nenhum retorno visual das ações. O usuário trouxe um redesign de página única e um sistema de microinterações, e quer o site igual a eles. O mesmo trabalho conclui o que o rascunho `portfolio-storytelling` propunha: projetos contados como problema, solução e resultado, e um repositório sem red flags.

## Goals

- [ ] O site reproduz o redesign em 1280px e 375px, com os estados de projeto em destaque, menu e cópia de e-mail.
- [ ] Cada microinteração segue os tokens e as regras do sistema de microinterações.
- [ ] Cada projeto responde "qual problema", "qual solução" e "qual resultado".
- [ ] O repositório tem README próprio, licença MIT e um guia para o GitHub do usuário.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Vídeos reais dos projetos | O usuário envia depois (Q3); entram trocando os arquivos do mock (MEDIA-07) |
| Autoria Store no site | Sai, seguindo o design (Q2); continua no GitHub |
| Alterar o GitHub do usuário (descrições, tópicos, fixar, arquivar) | O que foi aprovado é o guia `docs/github.md` (Q4); mudar o GitHub é ação externa |
| Vibração no sucesso da cópia | O sistema de microinterações a marca como opcional e desligada por padrão |

---

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Publicar métrica, número de usuários ou resultado que não está no README do projeto | PROJ-05 |
| N2 | Publicar um texto provisório do design (`[SEU E-MAIL]`, `[Resultado: ...]`, `Seu retrato`) | PROJ-12 |
| N3 | Publicar o telefone do usuário nos documentos novos | DOC-02 |
| N4 | Tocar vídeo sozinho para quem pediu movimento reduzido | MEDIA-06 |

## External behavior

| Behavior relied on | Verified by | Evidence |
| --- | --- | --- |
| `navigator.clipboard.writeText` devolve uma promise que é rejeitada sem permissão, e a API não existe fora de contexto seguro | doc | https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText |

Nenhum serviço de terceiros é chamado em tempo de execução (AD-002).

## Assumptions & Open Questions

None - toda decisão em aberto foi respondida em `## Answers`.

**Open questions:** none

## Answers

- Q1 O que publicar no bloco RESULTADO: "Texto a partir dos READMEs (Recommended)" - criteria PROJ-05, PROJ-12
- Q2 A Autoria Store sai: "Sai, seguir o design (Recommended)" - criteria PROJ-08, PROJ-07
- Q3 Como tratar a mídia: "Vou criar vídeos sobre o projeto, em outro momento eu envio, por hora utilize um mock" - criteria MEDIA-01, MEDIA-07
- Q4 O que fazer com o rascunho portfolio-storytelling: "Incluir tudo agora" - criteria REPO-02, REPO-03, DOC-02, PROJ-05, PROJ-07
- Q5 Botão "Reproduzir prévia" no lugar do selo em telas de toque: "Sim, botão no toque (Recommended)" - criteria MEDIA-06
- Q6 Pedido depois da entrega (2026-12-17): "na sessão de o que estou estudando aplique o efeito de `https://magicui.design/docs/components/blur-fade` com um delay maior para aparecer o último em relação ao primeiro" - criteria STUDY-05
- Q7 Ajuste do efeito (2026-12-17): "os cards só devem ser exibidos com o efeito quando aparecerem em tela pelo scroll" - criteria STUDY-05
- Q8 Pedido depois da entrega (2026-12-22): "agora remova o card de idiomas e melhore essa sessão" - criteria ABOUT-04, AD-004

## Superseded requirements

Os testes destes requisitos de `single-page-portfolio` mudam junto com eles. Os demais continuam valendo.

| Old requirement | Now |
| --- | --- |
| PROJ-01 (descrição no card) | PROJ-05 |
| PROJ-02 (nenhum link sem URL) | PROJ-10, PROJ-11 |
| PROJ-04 (4 projetos, rótulo "Destaque") | PROJ-08 |
| PAGE-02 (último item "Contato") | NAV-02; o destino `#contato` continua |
| NAV-01 (corte em 640px) | NAV-03 (corte em 900px) |
| ABOUT-02 ("Português — nativo" numa linha) e ABOUT-03 (quadro "Idiomas") | ABOUT-04 |
| EXP-01 (travessão curto no período), EXP-02, EXP-03 ("jan 2022 – atual", frases longas) | EXP-04 |
| EDU-01 (formação numa linha) | EDU-02 |
| STACK-01 (marcação `dt`/`dd`) | STACK-02 |

---

## User Stories

### P1: O site com o novo visual ⭐ MVP

**User Story**: Como recrutador, quero uma página clara e com identidade para entender em segundos quem é Marcos.

**Why P1**: É o pedido.

**Acceptance Criteria**:

1. **VIS-01** WHILE a janela tiver 1280px the page SHALL corresponder a `captures/redesign-1280.png`.
2. **VIS-02** WHILE a janela tiver 375px the page SHALL corresponder a `captures/redesign-375.png`, sem rolagem horizontal.
3. **VIS-03** The system SHALL definir em `src/index.css` os tokens `--dur-instant` 100ms, `--dur-fast` 160ms, `--dur-base` 240ms, `--dur-slow` 320ms, `--ease-out` `cubic-bezier(0.2, 0.8, 0.2, 1)`, `--ease-in-out` `cubic-bezier(0.65, 0, 0.35, 1)` e `--ease-pop` `cubic-bezier(0.34, 1.4, 0.64, 1)`, e a fonte mono Geist Mono.
4. **HERO-04** The hero SHALL mostrar o selo "Em transição para AI Engineer", o botão "Ver projetos" para `#projetos`, os links LinkedIn e GitHub e os fatos "Experiência: Quase 5 anos", "Hoje: HVEX · setor de energia" e "Base: Itajubá, MG".
5. **HERO-05** The hero SHALL mostrar a foto atual do usuário recortada em 4:5, com a legenda "Itajubá, MG" e "Full stack · IA".
6. **ABOUT-04** The seção `sobre` SHALL mostrar a frase principal do design e, abaixo dela, os outros dois parágrafos com os títulos "O que eu trago" e "Para onde vou", sem os idiomas.
7. **EXP-04** The seção `experiencia` SHALL mostrar "jan 2022 — atual", o cargo, a HVEX e quatro quadros rotulados "APIs", "Dados", "Front e entrega" e "IA", com os textos do design.
8. **EDU-02** The seção `experiencia` SHALL mostrar a formação "Sistemas de Informação", "Universidade Federal de Itajubá", "2020 — 2025".
9. **STUDY-04** The seção `estudos` SHALL numerar os quatro tópicos de "01" a "04", com as descrições do design.
10. **STACK-02** The seção `stack` SHALL mostrar cada categoria como título de nível 3, seguida da lista dos seus itens.
11. **FOOT-02** The footer SHALL mostrar o link "Voltar ao topo ↑" para `#inicio`.
12. **STUDY-05** WHEN a rolagem leva metade de um card de `estudos` acima dos 15% inferiores da janela THEN ele SHALL aparecer uma única vez com o efeito Blur Fade, cada card depois do anterior, e WHILE o visitante prefere movimento reduzido os cards SHALL estar sempre visíveis.

**Independent Test**: abrir `/` em 1280px e em 375px e comparar com as capturas.

---

### P1: Projetos em destaque

**User Story**: Como recrutador com menos de um minuto, quero ver o problema, a solução e o resultado de um projeto e trocar de projeto com um clique.

**Why P1**: É a seção que diferencia o redesign.

**Acceptance Criteria**:

1. **PROJ-08** The seção `projetos` SHALL abrir com UniDash em destaque ("Em destaque", "01 / 03"), seguido dos cards menores BriefMe ("02 / 03") e Fórmula Mágica B3 ("03 / 03").
2. **PROJ-05** The projeto em destaque SHALL mostrar os blocos "Problema", "Solução" e "Resultado", cada um com texto não vazio que só afirma o que está no README do projeto.
3. **PROJ-12** The page SHALL NOT conter texto entre colchetes nem "Seu retrato".
4. **PROJ-09** WHEN o visitante usa "Ver BriefMe em destaque" THEN the seção SHALL mostrar o estado de `captures/projects-briefme-1280.png`, levar o foco ao título do projeto e anunciar "BriefMe em destaque" em uma região `aria-live="polite"`.
5. **PROJ-13** WHEN o visitante usa "Ver Fórmula Mágica B3 em destaque" THEN the seção SHALL mostrar o estado de `captures/projects-formula-1280.png`, com os outros projetos na ordem original.
6. **PROJ-10** WHERE um projeto tem `repositoryUrl` ou `liveUrl` the destaque SHALL mostrar o link "Código" ou "Ver online" para a URL correspondente.
7. **PROJ-11** IF o projeto não tem `liveUrl` THEN "Ver online" SHALL ser um botão focável com `aria-disabled="true"`, descrito por "Sem deploy por enquanto", que não faz nada ao ser usado.
8. **PROJ-07** The seção `projetos` SHALL terminar com o link "Ver todos os projetos no GitHub" para `https://github.com/MarcosPaul0?tab=repositories`.

**Independent Test**: em `/#projetos`, clicar em BriefMe e depois em Fórmula Mágica B3 e ler os três blocos de cada um.

---

### P1: Copiar o e-mail

**User Story**: Como recrutador, quero copiar o e-mail e ter certeza de que copiou.

**Why P1**: É a ação de conversão da página.

**Acceptance Criteria**:

1. **CONTACT-04** WHEN o visitante usa "Copiar e-mail" e a cópia funciona THEN the botão SHALL copiar `marcosphip7@gmail.com`, mostrar "E-mail copiado" como em `captures/contact-success-1280.png`, anunciar "E-mail copiado para a área de transferência." e voltar ao padrão em 2000ms.
2. **CONTACT-05** WHILE a cópia passar de 150ms the botão SHALL mostrar "Copiando…" com `aria-busy="true"`, como em `captures/contact-loading-1280.png`, e ignorar novos cliques.
3. **CONTACT-06** IF a cópia falhar ou a API não existir THEN the botão SHALL mostrar "Tente de novo", selecionar o endereço e mostrar "Não foi possível copiar. O endereço foi selecionado: use Ctrl+C (⌘C no Mac).", como em `captures/contact-error-1280.png`, por 4000ms ou até o próximo clique.
4. **CONTACT-07** WHEN o visitante clica durante o sucesso THEN the botão SHALL copiar de novo e reiniciar os 2000ms.

O endereço continua sendo um link `mailto:` (CONTACT-03), com a aparência do design.

**Independent Test**: em `/#contato`, copiar o e-mail, colar e ver o botão voltar ao padrão.

---

### P1: Navegação

**User Story**: Como visitante, quero saber onde estou na página e chegar a qualquer seção pelo mouse, toque ou teclado.

**Why P1**: A página ficou mais longa.

**Acceptance Criteria**:

1. **NAV-02** The header SHALL mostrar os links Sobre, Experiência, Projetos, Estudos e Stack e o botão "Fale comigo" para `#contato`.
2. **NAV-03** WHILE a janela tiver até 900px the header SHALL esconder os itens atrás do botão "Abrir menu".
3. **NAV-04** WHEN o visitante usa "Abrir menu" THEN the header SHALL mostrar o menu de `captures/menu-375.png` e levar o foco ao primeiro link.
4. **NAV-05** WHEN o visitante aperta Esc com o menu aberto THEN the header SHALL fechar o menu e devolver o foco ao botão.
5. **NAV-06** WHEN o visitante usa um item do menu THEN the header SHALL fechar o menu.
6. **NAV-07** WHILE uma seção estiver na faixa de leitura the link dela SHALL ter `aria-current="true"` e o sublinhado fixo.
7. **NAV-08** WHILE a página rola the header SHALL mostrar uma linha de 2px com `scaleX` igual à fração rolada, de 0 a 1.

**Independent Test**: rolar a página e ver o link ativo e a linha mudarem; em 375px, abrir o menu e fechar com Esc.

---

### P2: Prévia em vídeo

**User Story**: Como recrutador, quero ver o projeto funcionando sem sair da página.

**Why P2**: Os vídeos reais chegam depois; a estrutura já fica pronta com um mock.

**Acceptance Criteria**:

1. **MEDIA-01** WHERE um projeto tem vídeo the card SHALL mostrar o selo "Prévia em vídeo" sobre a ilustração do projeto, e os três projetos SHALL ter um vídeo mock.
2. **MEDIA-02** WHEN o mouse ou o foco entra no card THEN the vídeo SHALL tocar mudo, em loop e `playsinline`; ao sair, ele SHALL pausar no frame atual.
3. **MEDIA-03** WHILE o card não entrou na tela the vídeo SHALL ter `preload="none"`.
4. **MEDIA-04** WHILE o vídeo pedido ainda não tem dados the mídia SHALL mostrar um skeleton com brilho, sem mudar o tamanho do card.
5. **MEDIA-05** IF o vídeo falhar THEN the mídia SHALL mostrar "Prévia indisponível", com os textos e links do card funcionando.
6. **MEDIA-06** WHILE o visitante prefere movimento reduzido ou usa uma tela sem hover the vídeo SHALL tocar só pelo botão "Reproduzir prévia", que passa a "Pausar prévia".
7. **MEDIA-07** The `README.md` SHALL explicar em "Vídeos dos projetos" quais arquivos trocar para substituir o mock.

**Independent Test**: passar o mouse em cada card e ver o mock tocar e pausar.

---

### P2: Movimento e acessibilidade

**User Story**: Como visitante que usa teclado ou prefere menos movimento, quero a mesma clareza.

**Why P2**: É regra do sistema de microinterações para todos os componentes.

**Acceptance Criteria**:

1. **MOT-01** WHILE o visitante prefere movimento reduzido the system SHALL reduzir animações e transições a 1ms, sem escala nem elevação de card.
2. **MOT-02** WHILE um elemento interativo tem foco de teclado the system SHALL mostrar um anel de 2px em `--brand` com 3px de afastamento.
3. **MOT-03** The system SHALL dar a cada botão uma área de toque de pelo menos 44px, inclusive onde o design desenha 36px ou 40px.

**Independent Test**: percorrer a página com Tab e repetir com `prefers-reduced-motion: reduce`.

---

### P2: Repositório e GitHub

**User Story**: Como recrutador que abre o repositório, quero um README que explica o projeto e uma licença; como Marcos, quero um roteiro para arrumar meu GitHub.

**Why P2**: O próprio portfólio é um projeto avaliado.

**Acceptance Criteria**:

1. **REPO-02** The `README.md` SHALL ter as seções "Sobre", "Tecnologias", "Como rodar" (`nvm use`, `npm install`, `npm run dev`, `npm test`) e "Design system" (como trocar `--brand`), e SHALL NOT conter "React + TypeScript + Vite".
2. **REPO-03** The repo SHALL ter um arquivo `LICENSE` com a licença MIT e o nome "Marcos Paulo".
3. **DOC-02** The repo SHALL ter `docs/github.md` com as seções "README do perfil", "Repositórios fixados" (até 6, em ordem), "Descrição e tópicos" (uma descrição e de 3 a 6 tópicos por repositório fixado) e "Arquivar ou ocultar", sem telefone.

**Independent Test**: abrir `README.md`, `LICENSE` e `docs/github.md`.

---

## Differences from the source

| Source shows | Product shows | Confirmed |
| --- | --- | --- |
| Quadro "Idiomas" e texto em duas colunas na seção `sobre` | Frase principal em largura total e dois blocos com título | y - AD-004 |

O sistema de microinterações pede "Sem reveal no scroll"; a seção `estudos` é a exceção pedida pelo usuário (Q6). Os textos entre colchetes e o espaço "Seu retrato (vertical)" são conteúdo provisório do design, preenchido com dados reais.

## Sources

- `source/Redesign.dc.html` - binding - valores exatos da página (export do usuário, 2026-12-17)
- `source/Microinteracoes.dc.html` - binding - tokens, estados e regras de movimento (export do usuário, 2026-12-17)
- ![redesign-1280](captures/redesign-1280.png) - binding - a página em 1280px
- ![redesign-375](captures/redesign-375.png) - binding - a página em 375px
- ![menu-375](captures/menu-375.png) - binding - o menu móvel aberto
- ![projects-briefme-1280](captures/projects-briefme-1280.png) - binding - BriefMe em destaque
- ![projects-formula-1280](captures/projects-formula-1280.png) - binding - Fórmula Mágica B3 em destaque
- ![contact-success-1280](captures/contact-success-1280.png) - binding - e-mail copiado
- ![contact-loading-1280](captures/contact-loading-1280.png) - binding - cópia em andamento
- ![contact-error-1280](captures/contact-error-1280.png) - binding - falha na cópia
- `.specs/features/portfolio-storytelling/spec.md` - rascunho absorvido por esta spec (Q4)
- READMEs de unidash, brief-me e magic-formula (clones locais, 2026-12-17) - fonte de Problema, Solução e Resultado
