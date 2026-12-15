# Teste-rea

Projeto web inicial criado com **React**, **TypeScript** e **Vite**.

## Como clonar no Windows (`D:\weder\IAs\Antigravit\testes-rea`)

```powershell
git clone https://github.com/wederfs40-art/testes-rea.git D:\weder\IAs\Antigravit\testes-rea
cd D:\weder\IAs\Antigravit\testes-rea
npm install
npm run dev
```

## Scripts disponíveis

- `npm run dev` — inicia o servidor de desenvolvimento com HMR
- `npm run build` — verifica tipos TypeScript e gera o bundle de produção em `dist/`
- `npm run preview` — pré-visualiza o build de produção localmente
- `npm run lint` — executa o linter (`oxlint`)

## Estrutura do projeto

```text
testes-rea/
├── index.html
├── package.json
├── vite.config.ts
├── rea_original/        # Cópia de referência de https://github.com/morluto/rea
└── src/
    ├── App.tsx
    ├── App.css
    ├── index.css
    ├── main.tsx
    └── components/
        ├── ChecklistPanel.tsx
        └── CounterSandbox.tsx
```
