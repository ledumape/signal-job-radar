# Arquitetura

```text
Browser
  └── Next.js dashboard
        ├── localStorage: preferências + últimos resultados
        └── POST /api/jobs/search
              ├── valida perfil
              ├── lê a fonte em lib/job-source.ts
              └── calcula análise em lib/job-radar.ts
```

## Limites atuais

- `job-radar.ts` é o domínio puro: tipos, validação, score e filtro. Não conhece React, banco ou transporte HTTP.
- `job-source.ts` é uma fonte demo substituível. Uma integração real deve respeitar os termos de uso da fonte.
- `job-radar-storage.ts` é deliberadamente client-only e usa `localStorage` para manter o portfolio fácil de executar.
- A rota server-side concentra a busca manual e devolve JSON estável para a UI.

## Evolução para produção

1. Substituir a fonte demo por RSS/API autorizado e adicionar normalização por fonte.
2. Persistir usuários, preferências e vagas no Supabase.
3. Executar a busca diária com um worker/scheduler e aplicar idempotência por `sourceUrl`.
4. Adicionar autenticação, rate limiting e email transacional.
5. Trocar o score determinístico por análise de IA apenas onde texto livre trouxer valor; manter o score base como fallback explicável.
