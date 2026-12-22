# Hero Grid Sway Specification

**Approved**: 2026-12-22 - user: "5 - segue a recomendação 6 - só a onda"

## Problem Statement

A grade de fundo da hero (`bg-hero-grid`) é estática. O usuário quer que ela se mova como uma rede balançando. A grade atual é feita de gradientes CSS, que podem deslizar ou inclinar, mas não curvar as linhas.

## Goals

- [ ] A grade da hero ondula de forma contínua e suave, com linhas que se curvam.
- [ ] O conteúdo da hero continua legível, clicável e igual ao atual.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Animar o fundo de outras seções | O pedido cita só a hero |
| Mudar a cor, o espaçamento ou a máscara da grade | O pedido é só o movimento |
| Biblioteca de animação | AD-003 |
| Alterações que já estavam pendentes na branch | Vão num commit próprio, antes desta feature (Q4) |

---

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Mover a grade para quem pediu movimento reduzido | GRID-05 |
| N2 | Bloquear cliques ou aparecer para leitores de tela | GRID-04 |
| N3 | Gastar processamento com a hero fora da tela | GRID-06 |

## External behavior

None - nenhum serviço de terceiros é chamado.

## Assumptions & Open Questions

None - toda decisão em aberto foi respondida em `## Answers`.

**Open questions:** none

## Answers

- Q1 Tipo de movimento: "linhas que se curvam em onda, como tecido" - criteria GRID-02
- Q2 Contínuo, sem reagir ao mouse?: "com reação ao mouse" - criteria GRID-09, GRID-10
- Q3 Intensidade (recomendado: até 8px, ciclo de 8s): "sutil" - criteria GRID-01
- Q4 Commit separado das alterações pendentes: "pode commitar" - Out of Scope
- Q5 Reação ao mouse (recomendado: onda contínua; o cursor afasta as linhas próximas em até 12px a mais, raio de 160px, volta em até 1s): "segue a recomendação" - criteria GRID-09, GRID-10, AD-003
- Q6 Telas de toque: "só a onda" - criteria GRID-11

## User Stories

### P1: A grade balança como uma rede ⭐ MVP

**User Story**: Como visitante, quero ver a grade da hero balançar suavemente para que a abertura do site tenha vida.

**Why P1**: É o pedido.

**Acceptance Criteria**:

1. **GRID-01** WHILE a hero estiver visível the grid SHALL, sem o cursor por perto, deslocar cada cruzamento em no máximo 8px da posição de repouso e voltar à mesma posição a cada 8s.
2. **GRID-02** WHILE a grade balançar the grid SHALL deslocar cruzamentos vizinhos em valores diferentes, de modo que as linhas se curvem.
3. **GRID-03** The grid SHALL manter o espaçamento de 56px em repouso, linhas de 1px na cor `--border` e a máscara radial atual.
4. **GRID-04** The grid SHALL ficar atrás do conteúdo, com `aria-hidden="true"` e sem receber eventos do ponteiro.
5. **GRID-05** WHILE o visitante preferir movimento reduzido the grid SHALL mostrar a grade estática atual, inclusive quando a preferência mudar com a página aberta.
6. **GRID-06** WHILE a hero estiver fora da tela the grid SHALL não desenhar nenhum quadro, e retomar quando a hero voltar.
7. **GRID-07** WHEN a janela mudar de tamanho THEN the grid SHALL cobrir toda a hero, sem faixa vazia nas bordas.
8. **GRID-08** IF o navegador não oferecer canvas 2D THEN the grid SHALL mostrar a grade estática atual.
9. **GRID-09** WHILE o cursor do mouse estiver sobre a hero the grid SHALL afastar do cursor os cruzamentos a menos de 160px dele, em no máximo 12px além da onda, inclusive quando o cursor estiver sobre o texto ou a foto.
10. **GRID-10** WHEN o cursor sair da hero THEN the grid SHALL voltar gradualmente só à onda em até 1s, sem salto.
11. **GRID-11** WHEN o visitante tocar na hero THEN the grid SHALL manter só a onda, sem reação ao toque.

**Independent Test**: Abrir `/`, ver a grade ondular, passar o mouse e ver as linhas se afastarem, ativar o movimento reduzido e ver a grade parar.

---

## Sources

- Pedido do usuário (2026-12-22): "atualizar para adicionar uma animação como se fosse uma rede balançando"

**Run hero-grid**: `npx vitest run --reporter=verbose`
**Build**: `npm run lint && npm run build`
