# Signal — agente de vagas

Signal é um radar pessoal de oportunidades. O usuário configura skills, localização, salário mínimo e tipo de contrato; o agente analisa uma fonte de vagas, calcula aderência e explica por que cada oportunidade merece atenção.

> **Estado atual:** MVP demonstrável com feed local simulado e persistência no navegador. A arquitetura separa o domínio da fonte para a troca por RSS, scraping autorizado ou API real.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000), configure o perfil e clique em **Buscar agora**.

## Estrutura

```text
src/
├── app/
│   ├── api/jobs/search/route.ts  # endpoint server-side da busca manual
│   ├── globals.css               # identidade visual responsiva
│   └── page.tsx                  # dashboard do radar
└── lib/
    ├── job-radar.ts              # tipos, validação, score e filtros
    ├── job-radar-storage.ts      # localStorage do perfil e histórico
    └── job-source.ts             # fonte demo substituível
```

O score é explicável: skills representam 55%, localização 20%, salário 15% e contrato 10%. Ele é um sinal de priorização, não uma previsão de contratação.

## Decisões de produto

- A primeira versão não exige chave de IA: isso mantém o demo reproduzível para recrutadores e reviewers.
- O cliente persiste apenas preferências e resultados no `localStorage`; não há falsa promessa de banco multiusuário.
- A fonte de vagas fica isolada em `job-source.ts`, facilitando trocar o feed demo por uma integração autorizada.
- A UI prioriza o próximo passo: buscar, filtrar, abrir a análise e visitar o anúncio original.
- O modo escuro é persistido no navegador e respeita a leitura em ambientes com pouca luz.
- O currículo pode ser anexado em PDF, TXT ou Markdown; PDFs são lidos server-side e o arquivo não é persistido.

## Verificação

```bash
npm.cmd test -- --run
npm.cmd run build
```

## Próxima etapa de produção

Adicionar um backend persistente com Supabase, autenticação, scheduler diário, uma fonte pública licenciada, rate limiting e email transacional. Essas integrações não estão fingidas neste repositório.

## Sobre vagas reais

O feed atual é intencionalmente simulado. Para buscar oportunidades reais, conecte uma API, RSS ou feed público que autorize automação. Evite scraping direto de plataformas fechadas: além de ser frágil, pode contrariar termos de uso e criar risco para o projeto. A troca deve acontecer em `src/lib/job-source.ts`, mantendo o score e a interface independentes da fonte.
