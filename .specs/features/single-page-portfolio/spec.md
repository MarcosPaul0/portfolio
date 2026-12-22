# Single-page Portfolio Specification

**Approved**: 2026-12-16 - user: "aprovadas" (re-approval after review R1; first approval: "aprovado")

## Problem Statement

O projeto tem hoje um esqueleto genérico (home com "Olá, eu sou desenvolvedor.", rota `/projects` separada, tema claro). Falta um portfólio de página única, escuro, que apresente quem é Marcos, sua trajetória e seus projetos de forma direta para recrutadores e tech leads, com o conteúdo do LinkedIn reescrito para a área-alvo.

## Goals

- [ ] Um visitante entende em uma tela (hero) quem é Marcos, o que faz e como contatá-lo.
- [ ] Toda a informação (sobre, experiência, projetos, stack, contato) está numa única rota `/`, navegável por âncoras.
- [ ] O site inteiro usa um design system escuro definido em tokens no `src/index.css`.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Vídeo em destaque / qualquer conteúdo de YouTube | O usuário não tem canal no YouTube |
| Seção de parceiros/afiliados ("Como estou estudando") | Específico do site de inspiração; não se aplica |
| Blog/artigos com rotas próprias (`/journal`) | Página única por ora |
| Alternância de tema claro/escuro | O pedido é um tema dark |
| Versão do site em inglês | Q6: site em PT-BR |
| Formulário de contato com backend | Não há backend; contato por links |

---

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Exibir conteúdo de placeholder do template antigo ("Olá, eu sou desenvolvedor.", "© Portfólio") como se fosse real | PAGE-04 |
| N2 | Um link externo (LinkedIn, GitHub, projetos) abrir na mesma aba sem `rel="noopener noreferrer"` | LINK-01 |
| N3 | Renderizar texto claro sobre fundo claro (seção ilegível) por algum componente herdar o tema light | DS-02 |
| N4 | Publicar o telefone que está em `Profile.pdf` | CONTACT-02 |
| N5 | Versionar `Profile.pdf` (telefone e e-mail) no git | REPO-01 |

## External behavior

None - a página é estática; só renderiza links para LinkedIn/GitHub e não chama nenhuma API de terceiros.

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Ferramenta de teste | Vitest + Testing Library + jsdom | Q8 aprovou; é o runner nativo do Vite | y - Q8 |

**Open questions:** none - all resolved or logged above.

## Answers

- Q1 Conteúdo e área-alvo: "verifique meu linkedin sendo que meu foco de estudo atualmente é ai engineer" - criteria HERO-01, STUDY-01 / Assumptions Q10
- Q2 Seções: "Sim estou estudando sobre ia. Inclusive no claude você consegue ver que tenho chats sobre conteúdos de estudo em ia e llms" - criteria PAGE-01, STUDY-01, STUDY-02 / Assumptions Q13
- Q3 Rota /projects: "concordo" - criteria PAGE-03
- Q4 Cor de destaque: "por hora deixe com verde, porém deve ser fácil trocar utilize a componentização e style guide para isso" - criteria DS-03, DS-04, DS-05 / Assumptions Q14
- Q5 Foto: "utilize do linkedin, se for melhor baixe a imagem do linkedin e adicione ao projeto" - criteria HERO-03 / Assumptions Q11
- Q6 Idioma: "ingles intermediário" - criteria ABOUT-02 / Assumptions Q12
- Q7 Contato: "https://github.com/MarcosPaul0" - criteria HERO-02, CONTACT-01 / Assumptions Q15
- Q10 Conteúdo do LinkedIn: "adicionei em @Profile.pdf use a foto dop github" - criteria HERO-01, ABOUT-01, EXP-01, EXP-03, EDU-01
- Q11 Foto: "use a foto dop github" - criteria HERO-03
- Q12 Idioma do site: "OK" - criteria ABOUT-02, Out of Scope (versão em inglês)
- Q13 Tópicos de estudo: "OK" - criteria STUDY-03
- Q14 Style guide: "O design system é uma forma de falar como deve ser no código. Fácil de mudar os estilos e cores para todos os componentes" - criteria DS-03, DS-04, DS-05
- Q15 E-mail: "marcosphip7@gmail.com" - criteria CONTACT-01, CONTACT-02
- Q16 Projetos: "destaque para UniDash" - criteria PROJ-04
- Q17 Texto do LinkedIn: "ok" - criteria DOC-01
- Q18 Profile.pdf no .gitignore: "ok" - criteria REPO-01
- Q8 Testes e commits: "sim" - Out of Scope (infra; ver design.md)
- Q9 Must never: "ok" - criteria PAGE-04, LINK-01, DS-02 (Must never N1, N2, N3)

## User Stories

### P1: Página única com hero e design system dark ⭐ MVP

**User Story**: Como recrutador, quero abrir o site e ver de imediato quem é Marcos, sua função e como falar com ele, num visual escuro e legível.

**Why P1**: É a primeira impressão; sem isso não há portfólio.

**Acceptance Criteria**:

1. **PAGE-01** WHEN um visitante abre `/` THEN o sistema SHALL renderizar, nesta ordem, as seções com ids `inicio`, `sobre`, `experiencia`, `projetos`, `estudos`, `stack` e `contato`.
2. **PAGE-02** WHEN um visitante usa um item do menu do header THEN o sistema SHALL rolar até a seção cujo id corresponde ao `href` do item (`#sobre`, `#experiencia`, `#projetos`, `#estudos`, `#stack`, `#contato`).
3. **PAGE-03** WHEN um visitante abre `/projects` THEN o sistema SHALL redirecionar para `/` com hash `#projetos`.
4. **PAGE-04** The system SHALL NOT render os textos "Olá, eu sou desenvolvedor." nem "© <ano> Portfólio".
5. **HERO-01** WHEN um visitante abre `/` THEN o hero SHALL mostrar um `h1` "Marcos Paulo" e o subtítulo "Engenheiro de software full stack · .NET, Node.js e React · rumo a AI Engineer".
6. **HERO-02** The hero SHALL mostrar links para `https://www.linkedin.com/in/marcospaul0/` e `https://github.com/MarcosPaul0`, com nomes acessíveis "LinkedIn" e "GitHub".
11. **HERO-03** The hero SHALL mostrar a foto pública do GitHub (`https://avatars.githubusercontent.com/u/64232527`), baixada para `src/assets/` e importada de lá, com `alt` "Foto de Marcos Paulo".
7. **DS-01** The system SHALL aplicar a classe `dark` no elemento `<html>` em todas as rotas, sem alternância.
8. **DS-02** The system SHALL definir os tokens `--background`, `--foreground`, `--card`, `--primary`, `--muted-foreground` e `--border` do tema escuro em `src/index.css`, com contraste ≥ 4.5:1 entre `--foreground` e `--background` e entre `--muted-foreground` e `--background`.
9. **LINK-01** The system SHALL renderizar todo link para outro domínio com `target="_blank"` e `rel="noopener noreferrer"`.
12. **DS-03** The system SHALL derivar a cor de destaque (`--primary`, `--ring` e o realce das seções) de um único token `--brand` em `src/index.css`, cujo valor inicial é verde.
13. **DS-04** The system SHALL NOT usar classes de cor fixa do Tailwind (ex.: `text-emerald-400`, `bg-green-500`) nem cores literais (hex, `rgb()`, `oklch()`) fora de `src/index.css` e de `src/components/ui/` (gerado pelo shadcn).
14. **DS-05** The system SHALL NOT usar valores arbitrários do Tailwind (classes com `[...]`) nem atributo `style` com cor, fonte ou espaçamento fora de `src/index.css` e de `src/components/ui/` (gerado pelo shadcn); tipografia, raio e cores vêm de tokens do tema.
10. **NAV-01** WHILE a largura da janela for < 640px o header SHALL esconder os itens do menu atrás de um botão "Abrir menu", que ao ser usado mostra os itens; usar um item fecha o menu.

**Independent Test**: abrir `/`, ver hero com nome e links, clicar em "Projetos" no menu e cair na seção.

---

### P1: Experiência e projetos

**User Story**: Como tech lead avaliando o candidato, quero ver a trajetória e os projetos com resultados concretos.

**Why P1**: É o que diferencia o portfólio de um currículo genérico.

**Acceptance Criteria**:

1. **EXP-01** The seção `experiencia` SHALL listar as experiências da mais recente para a mais antiga, cada uma com empresa, cargo, período (`MMM AAAA – MMM AAAA` ou `– atual`) e de 1 a 4 conquistas.
2. **EXP-02** WHERE uma experiência não tem data de fim the system SHALL mostrar "atual" no lugar da data final.
6. **EXP-03** The seção `experiencia` SHALL mostrar a experiência "HVEX", cargo "Analista Desenvolvedor Pleno", período "jan 2022 – atual", com conquistas derivadas só do resumo do `Profile.pdf` (APIs REST em .NET e Node.js com Clean Architecture e DDD e testes; PostgreSQL, RabbitMQ e Redis; React e Next.js; Docker e GitHub Actions; IA no fluxo de desenvolvimento com Spec-Driven Development e harness engineering para agentes).
7. **EDU-01** The seção `experiencia` SHALL mostrar a formação "Sistemas de Informação — Universidade Federal de Itajubá (2020 – 2025)".
3. **PROJ-01** The seção `projetos` SHALL mostrar cada projeto com título, descrição e tags.
4. **PROJ-02** WHERE um projeto tem `repositoryUrl` ou `liveUrl` the card SHALL mostrar um link "Código" e/ou "Ver online" para a URL correspondente.
5. **PROJ-03** IF a lista de projetos estiver vazia THEN a seção SHALL mostrar "Projetos em breve."
8. **PROJ-04** The seção `projetos` SHALL mostrar UniDash primeiro, como destaque com o rótulo "Destaque", seguido de BriefMe, Fórmula Mágica B3 e Autoria Store, cada um com link "Código" para `https://github.com/MarcosPaul0/<repositório>`.

**Independent Test**: com o conteúdo de `src/services`, a seção mostra as experiências ordenadas e os cards de projeto com links.

---

### P2: O que estou estudando

**User Story**: Como recrutador de vagas de AI Engineer, quero ver que Marcos está se especializando em IA e no quê.

**Why P2**: Posiciona a transição de full stack para AI Engineer sem inventar experiência.

**Acceptance Criteria**:

1. **STUDY-01** The seção `estudos` SHALL mostrar o título "O que estou estudando" e os tópicos de IA definidos no conteúdo, cada um com nome e uma frase.
2. **STUDY-02** The seção `estudos` SHALL ficar entre `projetos` e `stack` na página.
3. **STUDY-03** The seção `estudos` SHALL listar os tópicos "LLMs e engenharia de prompt", "RAG e embeddings", "Agentes, tool use e MCP" e "Avaliação de sistemas com LLM (evals)".

**Independent Test**: a seção aparece na ordem certa com os tópicos do conteúdo.

---

### P2: Sobre, stack e contato

**User Story**: Como visitante, quero saber um pouco mais de Marcos, as tecnologias que domina e como contatá-lo.

**Why P2**: Complementa, mas o hero já dá o contato mínimo.

**Acceptance Criteria**:

1. **ABOUT-01** The seção `sobre` SHALL mostrar de 1 a 3 parágrafos do texto "sobre" definido no conteúdo.
5. **ABOUT-02** The seção `sobre` SHALL mostrar os idiomas "Português — nativo" e "Inglês — intermediário".
2. **STACK-01** The seção `stack` SHALL agrupar tecnologias por categoria, mostrando o nome de cada categoria e seus itens.
3. **CONTACT-01** The seção `contato` SHALL mostrar um link para cada canal de contato definido no conteúdo, com rótulo visível.
6. **CONTACT-02** The page SHALL NOT conter o telefone que consta em `Profile.pdf` (com ou sem formatação; o número não é escrito no repositório).
7. **CONTACT-03** The seção `contato` SHALL mostrar o link `mailto:marcosphip7@gmail.com` com o rótulo "marcosphip7@gmail.com".
4. **FOOT-01** The footer SHALL mostrar "© <ano corrente> <nome do usuário>".

8. **DOC-01** The repo SHALL ter `docs/linkedin.md` com um título e um texto "Sobre" reescritos para AI Engineer, usando só fatos de `Profile.pdf` e do GitHub.
9. **REPO-01** The `.gitignore` SHALL conter `Profile.pdf`, e o arquivo SHALL NOT estar em nenhum commit.

**Independent Test**: as três seções renderizam a partir do conteúdo e os links de contato apontam para as URLs definidas.

---

## Sources

- https://yudiganeko.com/ - non-binding - user: "seguindo como inspiração o `https://yudiganeko.com/` porém com tema dark e sabendo que não tenho canal no youtube e que minha trajetória da carreira é diferente"
- https://www.linkedin.com/in/marcospaul0/ - fonte do conteúdo; leitura automática bloqueada (HTTP 999, 2026-12-16)
- `Profile.pdf` (export do LinkedIn, fornecido pelo usuário em 2026-12-16) - título, resumo, experiência HVEX (jan 2022 – atual), formação UNIFEI 2020 – 2025
- https://github.com/MarcosPaul0 (API pública, 2026-12-16) - nome "Marcos Paulo", empresa Hvex, Itajubá - MG, Sistemas de Informação na UNIFEI, "full stack developer with over four years of professional experience", stack .NET/C#, Node/NestJS, Next, React, TypeScript, Tailwind; repositórios brief-me, magic-formula, autoria-store, unidash
