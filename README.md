# HTML + CSS + JS + Vite Template

Um template mínimo de página única para criar sites estáticos com Vite, sem framework frontend e sem fontes específicas.

---

## Visão geral

O projeto fornece uma base estrutural vazia para novos sites. O `index.html` contém apenas o shell da página, enquanto o código-fonte, os estilos, os recursos públicos e os testes ficam separados por responsabilidade.

## Conteúdo

- [Instalação local](#instalação-local)
- [Uso](#uso)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Desenvolvimento](#desenvolvimento)
- [Build e publicação](#build-e-publicação)
- [Testes E2E](#testes-e2e)
- [Licença](#licença)

---

## Instalação local

Use Node.js 20.19+ ou 22.12+.

```sh
npm ci
npm run dev
```

O servidor de desenvolvimento fica disponível no endereço exibido pelo Vite.

## Uso

Adicione o conteúdo do site dentro dos elementos estruturais de `index.html`:

```html
<header class="masthead"></header>
<main id="content"></main>
<footer class="site-footer"></footer>
```

Use `src/styles/main.css` para tokens, layout e componentes. Use `src/scripts/main.js` para interações da página.

## Estrutura do projeto

| Diretório ou arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Shell HTML da página única |
| `src/scripts/` | JavaScript do template |
| `src/styles/` | CSS do template |
| `public/fonts/` | Fontes opcionais |
| `public/img/` | Imagens opcionais |
| `public/licenses/` | Licenças de terceiros |
| `tests/` | Testes automatizados com Playwright |
| `vite.config.js` | Configuração do Vite |
| `playwright.config.js` | Configuração dos testes E2E |

## Desenvolvimento

| Tarefa | Comando |
| --- | --- |
| Iniciar o servidor | `npm run dev` |
| Gerar a build | `npm run build` |
| Servir a build localmente | `npm run preview` |
| Executar testes E2E | `npm run test:e2e` |

## Build e publicação

```sh
npm run build
npm run preview
```

A build gera uma página estática em `dist/`, pronta para ser publicada em uma hospedagem compatível com arquivos estáticos.

## Testes E2E

Instale o navegador do Playwright uma vez:

```sh
npx playwright install chromium
```

Execute a suíte:

```sh
npm run test:e2e
```

## Licença

O código deste projeto é distribuído sob licença proprietária. Componentes de terceiros permanecem sob suas respectivas licenças, documentadas em `public/licenses/` quando aplicável.

Consulte `CHANGELOG.md` e `ROADMAP.md` para acompanhar alterações e próximos passos.
