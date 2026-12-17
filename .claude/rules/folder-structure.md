# Estrutura de pastas

Regra para decidir **onde** cada arquivo deve ficar neste projeto. Siga-a ao criar, mover ou renomear arquivos.

## Árvore de referência

```
portfolio/
├── public/                     # Arquivos estáticos servidos como estão (favicon, robots.txt)
├── src/
│   ├── assets/                 # Imagens, fontes e SVGs importados no código
│   ├── components/
│   │   ├── ui/                 # Componentes base do shadcn (gerados pela CLI)
│   │   └── layout/             # Estrutura compartilhada (header, footer, app-layout)
│   ├── pages/
│   │   └── <pagina>/
│   │       ├── components/     # Componentes usados só nesta página
│   │       ├── hooks/          # (opcional) hooks usados só nesta página
│   │       └── index.tsx       # A página em si
│   ├── hooks/                  # Hooks reutilizáveis entre páginas
│   ├── lib/
│   │   └── utils.ts            # cn() do shadcn e outros utilitários
│   ├── services/               # Chamadas de API / acesso a dados
│   ├── types/                  # Tipos TypeScript compartilhados
│   ├── routes.tsx              # Definição das rotas (React Router)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css               # @import "tailwindcss" + variáveis de tema do shadcn
├── components.json             # Configuração do shadcn
└── vite.config.ts
```

## Regras

1. **Escopo define o lugar.** Comece sempre pelo escopo mais local:
   - usado por uma única página → `src/pages/<pagina>/components/` ou `src/pages/<pagina>/hooks/`;
   - usado por duas ou mais páginas → suba para `src/components/`, `src/hooks/` ou `src/types/`.
   Só promova um arquivo para uma pasta compartilhada quando ele passar a ser reutilizado.
2. **`src/components/ui/` é do shadcn.** Adicione componentes com `npx shadcn@latest add <nome>`; não crie componentes de domínio aqui. Composições próprias (ex.: `ProjectCard`) ficam na página ou em `src/components/`.
3. **`src/components/layout/`** contém apenas a estrutura comum a todas as páginas (header, footer, `AppLayout`).
4. **Páginas** ficam em `src/pages/<nome-da-pagina>/index.tsx`, exportando um componente nomeado `<Nome>Page` (ex.: `HomePage`, `ProjectsPage`). Toda nova página deve ser registrada em `src/routes.tsx`.
5. **Dados e API** ficam em `src/services/`. Componentes e hooks não fazem `fetch` direto: chamam uma função de service.
6. **Tipos** compartilhados ficam em `src/types/`; tipos usados por um único arquivo ficam nele.
7. **Assets**: arquivos importados no código vão em `src/assets/`; arquivos referenciados por URL fixa (favicon, robots.txt) vão em `public/`.

## Convenções

- Nomes de arquivos e pastas em `kebab-case` (`hero-section.tsx`, `use-projects.ts`).
- Hooks começam com `use-` no nome do arquivo e `use` no nome da função.
- Prefira exports nomeados a `export default`.
- Imports entre pastas usam o alias `@/` (ex.: `@/components/ui/button`); dentro da mesma página use caminhos relativos (`./components/hero-section`).
