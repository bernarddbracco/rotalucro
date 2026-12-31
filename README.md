# RotaLucro

Calculadora de rentabilidade para motoristas de aplicativos e profissionais que trabalham com corridas e transporte.

O RotaLucro ajuda a estimar o lucro real de cada corrida, considerando combustível, manutenção, seguro, depreciação, risco e tempo trabalhado. Também permite comparar resultados de curto e longo prazo, guardar o histórico de cálculos e exportar/importar configurações.

## Tecnologias

- Node.js 26 LTS
- Next.js 16
- React 19
- TypeScript
- Vitest e Testing Library
- Cloudflare Workers com OpenNext

## Demonstração

https://rotalucro.bernarddbracco.workers.dev/

## CI/CD

O GitHub Actions executa verificação de tipos, testes unitários, testes de integração React e build do Next.js em pushes e pull requests para `main`. Em pushes para `main` e execuções manuais, um job separado publica o Worker no Cloudflare.

Configure os secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` em **Settings → Secrets and variables → Actions** do repositório. O job de deploy falha explicitamente se algum deles estiver ausente, em vez de aparecer como ignorado.
