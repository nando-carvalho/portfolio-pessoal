# Portfólio pessoal — Fernando Carvalho

Site pessoal com apresentação, competências, projetos e contato.

**Produção:** https://fercarvalho-gcp.web.app

## Stack
- React + Vite
- Firebase Hosting (plano Spark)
- GitHub Actions com Workload Identity Federation (sem chave JSON)

## Rodar localmente
```bash
npm ci
npm run dev      # servidor de desenvolvimento
npm run lint     # verificação com oxlint
npm run build    # gera a pasta dist/
npm run preview  # serve o build localmente
```

## Conteúdo
Textos, competências, projetos e redes sociais ficam em `src/data/portfolio.js`.

## Fluxo de publicação
1. Abrir um PR para `main` → o workflow **Validar Pull Request** roda lint e build.
2. Fazer o merge → o workflow **Deploy Firebase Hosting** publica em produção.