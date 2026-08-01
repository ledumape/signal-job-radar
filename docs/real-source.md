# Fonte real de vagas

O endpoint `/api/jobs/search` tenta buscar até 30 vagas publicadas na API pública do Remotive. A resposta é normalizada para o mesmo tipo usado pelo score e os links apontam para a vaga original.

Se a API estiver indisponível, a aplicação usa o conjunto local de demonstração e informa isso no rodapé como `Demo fallback`. Assim o portfolio continua testável sem fingir que os dados locais são oportunidades reais.

Para adicionar outra fonte, implemente um adaptador em `src/lib/job-source.ts`. Prefira APIs, RSS ou feeds com autorização explícita; não replique scraping de plataformas fechadas.
