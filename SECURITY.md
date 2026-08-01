# Segurança

- Nunca publique `.env`, tokens, chaves ou dados reais de candidatos.
- O MVP guarda perfil e histórico em `localStorage`; isso não é armazenamento seguro para dados sensíveis.
- A fonte demo contém URLs fictícias. Antes de conectar uma fonte real, valide termos de uso, robots e limites de acesso.
- Antes de produção, adicione autenticação, rate limiting, validação de payload, retenção de dados e logs sem conteúdo pessoal.
- Se um segredo for exposto, revogue-o antes de publicar o repositório.
