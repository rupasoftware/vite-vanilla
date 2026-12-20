# Template HTML + CSS + JS + Vite

Template mínimo de página única para novos projetos. O `index.html` contém somente a casca estrutural; adicione o conteúdo do projeto dentro de `header`, `main` e `footer`.

O CSS fica em `src/styles/main.css` e o JavaScript em `src/scripts/main.js`. Recursos estáticos opcionais ficam em `public/fonts/` e `public/img/`. O template não inclui fontes específicas.

## Desenvolvimento

```sh
npm ci
npm run dev
```

## Build e publicação

```sh
npm run build
npm run preview
```

## Testes E2E

```sh
npx playwright install chromium
npm run test:e2e
```

## Licença

Código sob licença proprietária. Componentes de terceiros permanecem sob suas respectivas licenças. Consulte `ROADMAP.md` para próximos passos.
