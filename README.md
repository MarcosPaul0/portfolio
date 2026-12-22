# Portfólio de Marcos Paulo

Site de página única com a trajetória, os projetos e os contatos de Marcos Paulo, engenheiro de software full stack rumo a AI Engineer.

## Sobre

Um recrutador decide em menos de um minuto se continua lendo um portfólio. Este site responde rápido a três perguntas:

- **Quem é:** cargo, experiência e localização aparecem na primeira tela.
- **O que construiu:** cada projeto conta o problema, a solução e o resultado, e um clique troca o projeto em destaque.
- **Como falar com ele:** o e-mail é copiado com um botão que confirma a cópia.

O conteúdo é estático e tipado, em `src/services/`. Não há back-end.

## Tecnologias

- React 19, TypeScript e Vite
- Tailwind CSS v4 e shadcn/ui
- React Router
- Vitest e Testing Library
- oxlint

## Como rodar

Requer o Node.js da versão em `.nvmrc`.

```bash
nvm use
npm install
npm run dev     # http://localhost:5173
```

| Comando | O que faz |
| --- | --- |
| `npm test` | Roda os testes |
| `npm run lint` | Roda o oxlint |
| `npm run build` | Checa os tipos e gera a versão de produção em `dist/` |
| `npm run preview` | Serve a versão de produção |

## Design system

O tema é escuro e todos os valores ficam em `src/index.css`: cores, tamanhos de texto, raios, durações e curvas de movimento.

Para trocar a cor de destaque do site inteiro, mude um único token:

```css
--brand: oklch(0.77 0.15 163);
```

Os componentes só usam tokens. Os testes em `src/design-system.test.ts` recusam cores literais, valores arbitrários do Tailwind e o atributo `style`.

## Vídeos dos projetos

Cada card de projeto mostra uma ilustração da interface e toca um vídeo mudo, em loop, quando recebe o mouse ou o foco. Os três vídeos atuais são mocks. Para colocar um vídeo real, troque o arquivo do projeto e mantenha o nome:

| Projeto | Arquivo |
| --- | --- |
| UniDash | `src/assets/previews/unidash.webm` |
| BriefMe | `src/assets/previews/brief-me.webm` |
| Fórmula Mágica B3 | `src/assets/previews/magic-formula.webm` |

- O quadro recorta o vídeo (`object-cover`) e fica mais largo no card em destaque. Grave em 16:9 e deixe o importante no centro.
- Para usar `.mp4`, coloque o arquivo na mesma pasta e ajuste o `import` em `src/services/projects.ts`.
- Um projeto sem `previewVideo` mostra só a ilustração, sem o selo "Prévia em vídeo".

## Licença

[MIT](LICENSE)
