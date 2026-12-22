# Portfolio Storytelling Specification

**Approved**: never - superseded by `portfolio-redesign` (2026-12-17), which absorbed every item

## Problem Statement

O artigo da FIAP ("Como construir um portfólio no GitHub que atrai recrutadores", lido em 2026-12-16) diz que recrutadores decidem em "menos de um minuto" e que um projeto precisa contar o problema, a solução e o resultado, com uma demonstração visual. Hoje os cards do portfólio têm só uma descrição genérica. O próprio repositório do portfólio tem o README padrão do template Vite e nenhuma licença. Os repositórios do GitHub também não têm descrição, tópicos nem licença (API pública, 2026-12-16): são os sinais de "projeto fantasma" e as red flags que o artigo aponta.

## Goals

- [ ] Cada projeto do site responde em segundos às perguntas "qual problema", "qual solução" e "qual resultado".
- [ ] O repositório do portfólio passa nos itens de higiene do artigo: README com problema, tecnologias e como rodar; licença; `.gitignore`; nenhum segredo.
- [ ] O usuário recebe um guia pronto para aplicar no GitHub: README de perfil, repositórios fixados, descrições e tópicos, e o que arquivar.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Mostrar o gráfico de contribuições ou a atividade recente puxada da API do GitHub | Exige chamada externa em tempo de execução; o site continua estático (AD-002) |
| Alterar o GitHub do usuário (descrições, tópicos, arquivar, fixar) | Depende de Q3 |
| Contribuições open source e networking (fase 4 do artigo) | Ação do usuário, não do código |

---

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Inventar métrica, número de usuários ou resultado que o usuário não informou nem o README do repositório mostra | PROJ-05 |
| N2 | Publicar o telefone do usuário nos documentos novos | DOC-02 |

## External behavior

None - o site continua estático. Os textos vêm dos READMEs públicos lidos em 2026-12-16 (Sources), e nenhuma chamada a terceiros é feita em tempo de execução.

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Q1 Resultados concretos dos projetos (uso real, usuários, métricas, aprendizado) | Sem números: o "Resultado" diz o que o projeto entrega hoje, conforme o README | N1; nenhum README traz métricas | n |
| Q2 Demonstração visual (deploy ou capturas) | Só os projetos com URL ou imagem fornecida pelo usuário mostram "Ver online" ou captura; os outros, não | Não há deploy nem homepage nos repositórios | n |
| Q3 Aplicar as mudanças no GitHub | Entregar `docs/github.md`; eu não altero o GitHub (a ação é externa e pública) | O artigo cobre o perfil, mas alterar o GitHub é publicar | n |
| Q4 Licença do repositório do portfólio | MIT | Padrão para portfólio; o artigo cita a falta de licença como red flag | n |
| Q5 Link para todos os repositórios | Link "Ver todos os projetos no GitHub" ao fim da seção de projetos | O artigo prefere poucos projetos bem contados e o resto no GitHub | n |

**Open questions:** Q1, Q2, Q3, Q4, Q5 - perguntadas na mensagem que apresenta este rascunho.

## Answers

none - no question was asked yet

## User Stories

### P1: Projetos contados como problema, solução e resultado ⭐ MVP

**User Story**: Como recrutador com menos de um minuto, quero entender o problema que cada projeto resolve, como foi resolvido e o que ele entrega.

**Why P1**: É a principal recomendação do artigo e o ponto mais fraco do site hoje.

**Acceptance Criteria**:

1. **PROJ-05** The card de cada projeto SHALL mostrar três blocos rotulados "Problema", "Solução" e "Resultado", cada um com texto não vazio tirado só do README do repositório ou de uma resposta do usuário.
2. **PROJ-06** WHERE um projeto tem `image` the card SHALL mostrar a imagem com `alt` "Captura de tela do <título>".
3. **PROJ-07** The seção `projetos` SHALL terminar com o link "Ver todos os projetos no GitHub" para `https://github.com/MarcosPaul0?tab=repositories`.

Quando o projeto tem `liveUrl`, o link "Ver online" de PROJ-02 continua valendo.

**Independent Test**: abrir `/#projetos` e ler, no card do UniDash, os blocos Problema, Solução e Resultado.

---

### P2: Repositório do portfólio sem red flags

**User Story**: Como recrutador que abre o repositório deste site, quero ver um README que explica o projeto e uma licença.

**Why P2**: O próprio portfólio é um projeto avaliado; hoje ele tem o README do template.

**Acceptance Criteria**:

1. **REPO-02** The `README.md` SHALL ter as seções "Sobre", "Tecnologias", "Como rodar" (com `nvm use`, `npm install`, `npm run dev` e `npm test`) e "Design system" (como trocar `--brand`), e SHALL NOT conter o texto do template ("React + TypeScript + Vite").
2. **REPO-03** The repo SHALL ter um arquivo `LICENSE` com a licença escolhida em Q4 e o nome "Marcos Paulo".

**Independent Test**: abrir o README e a LICENSE na raiz.

---

### P2: Guia para o GitHub

**User Story**: Como Marcos, quero um passo a passo para deixar o meu GitHub como o artigo recomenda, mirando AI Engineer.

**Why P2**: O artigo diz que o recrutador olha primeiro o README do perfil, os repositórios fixados e a organização.

**Acceptance Criteria**:

1. **DOC-02** The repo SHALL ter `docs/github.md` com as seções "README do perfil" (texto pronto, com bio mirando AI Engineer, tecnologias e links de LinkedIn e e-mail), "Repositórios fixados" (até 6, em ordem), "Descrição e tópicos" (uma descrição e de 3 a 6 tópicos para cada repositório fixado) e "Arquivar ou ocultar" (repositórios de tutorial ou sem README), sem o telefone do usuário.

**Independent Test**: abrir `docs/github.md` e copiar o README do perfil.

---

## Sources

- https://www.fiap.com.br/radar-tech/post/como-construir-um-portfolio-no-github-que-atrai-recrutadores-e-destaca-seu-perfil/ - non-binding - user: "leia o artigo [...] e melhore com o que você aprender"
- READMEs públicos de MarcosPaul0/unidash, brief-me, magic-formula e autoria-store (lidos em 2026-12-16) - fonte de Problema, Solução e Resultado
- API pública do GitHub, 2026-12-16 - os 4 repositórios exibidos não têm `description`, `topics`, `homepage` nem `license`
