# Portfólio de Marcos Paulo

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
