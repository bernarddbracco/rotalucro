# RotaLucro

Calculadora de rentabilidade para motoristas de aplicativos e profissionais que trabalham com corridas e transporte.

O RotaLucro ajuda a estimar o lucro real de cada corrida, considerando combustível, manutenção, seguro, depreciação, risco e tempo trabalhado. Também permite comparar resultados de curto e longo prazo, guardar o histórico de cálculos e exportar/importar configurações.

## Tecnologias

- Next.js
- React
- TypeScript
- Cloudflare Workers com OpenNext

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

O deploy de produção é realizado pelo GitHub Actions para Cloudflare Workers. Configure os secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID` nas configurações do repositório.

## Demonstração

https://rotalucro.bernarddbracco.workers.dev/
