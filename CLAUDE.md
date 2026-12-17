# Portfolio

Portfólio pessoal em React + TypeScript.

## Stack

- Node.js 26.15.0 (LTS) — versão fixada em `.nvmrc` (use `nvm use`)
- Vite + React 19 + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/vite`, sem `tailwind.config`; tema em `src/index.css`)
- shadcn/ui (estilo `radix-nova`, ícones `lucide-react`) — configuração em `components.json`
- React Router (rotas em `src/routes.tsx`)
- oxlint para lint

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — checagem de tipos (`tsc -b`) + build de produção
- `npm run lint` — lint com oxlint
- `npx shadcn@latest add <componente>` — adiciona um componente do shadcn em `src/components/ui/`

## Regras

- **Estrutura de pastas:** antes de criar, mover ou renomear arquivos, siga [.claude/rules/folder-structure.md](.claude/rules/folder-structure.md).

## Observações

- O alias `@/*` aponta para `src/*` (definido em `tsconfig.json`, `tsconfig.app.json` e `vite.config.ts`).
- O projeto usa TypeScript 7: a opção `baseUrl` não existe mais; use apenas `paths`.
