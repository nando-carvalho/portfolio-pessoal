# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projeto

Portfólio pessoal de Luiz Fernando de Carvalho (exibido como "Fernando Carvalho"), em React 19 + Vite, publicado no Firebase Hosting em https://fercarvalho-gcp.web.app (projeto GCP `fercarvalho-gcp`). Todo o conteúdo e o código ficam em português (pt-BR): nomes de classes CSS, chaves de dados e mensagens de commit.

## Comandos

```bash
npm ci
npm run dev       # servidor de desenvolvimento do Vite
npm run lint      # oxlint (config em .oxlintrc.json)
npm run build     # gera dist/
npm run preview   # serve o build localmente
npx firebase emulators:start --only hosting   # serve dist/ com os cabeçalhos do firebase.json
```

Não há testes automatizados. A validação é feita com `npm run lint && npm run build`, os mesmos passos que o CI roda.

## Arquitetura

- É uma página única: `src/App.jsx` renderiza todas as seções (apresentação, sobre, competências, projetos, contato) com âncoras `#id`, sem roteador.
- **O conteúdo fica separado do layout.** Textos, competências, projetos, caminho da foto e links sociais estão em `src/data/portfolio.js` (exports `portfolio` e `socialLinks`). Mudança de conteúdo deve ir para esse arquivo, não para o JSX. Itens de listas usam `id` (ou `url`, no caso de `socialLinks`) como `key`.
- Os estilos estão em `src/index.css` (variáveis de cor em `:root`, como `--roxo` e `--fundo`, e o estilo base) e em `src/App.css` (componentes). Não há CSS-in-JS nem framework de UI.
- Os arquivos estáticos ficam em `public/` (`favicon.svg`, `foto-perfil.webp`) e são referenciados por caminho absoluto (`/foto-perfil.webp`).
- O SEO e o Open Graph estão escritos à mão em `index.html` (lang `pt-BR`, canonical, `og:*`).

### Restrição de segurança (CSP)

O `firebase.json` aplica uma Content-Security-Policy restrita: `default-src 'self'`, `script-src 'self'`, `style-src 'self'` e `img-src 'self' data:`. Por isso:
- Fontes do Google, scripts de CDN, imagens externas, analytics e embeds são **bloqueados em produção**, mesmo funcionando no `npm run dev`. Arquivos externos precisam ir para `public/` ou entrar no bundle.
- Estilos inline em tags `<style>` ou atributos `style` dentro do HTML estático são bloqueados. As props `style` do React funcionam, porque são aplicadas via CSSOM.
- Use o emulador do Hosting para testar qualquer coisa que dependa desses cabeçalhos.

`/assets/**` tem cache imutável de 1 ano, o que é seguro porque o Vite gera nomes com hash. Arquivos em `public/` não têm hash: para forçar a atualização, troque o nome do arquivo.

## Fluxo de entrega

- A `main` é protegida. Toda mudança vai numa branch nova (prefixos usados: `feat/`, `fix/`, `ci/`, `chore/`, `sec/`) e entra por PR.
- `.github/workflows/validate-pr.yml` roda lint e build em todo PR para a `main`.
- `.github/workflows/deploy-hosting.yml` publica em produção a cada push na `main`, autenticando no GCP via Workload Identity Federation (sem chave JSON). As actions estão fixadas por SHA; mantenha esse padrão.
- Os commits seguem Conventional Commits em português (ex.: `feat: ...`, `fix: ...`).
- **O usuário faz as operações de git e GitHub** (commit, push, PR). Edite os arquivos, valide e entregue os comandos prontos; só faça commit se o usuário pedir explicitamente.
