# Backend do Tibia Classic

O site atual está no GitHub Pages e é apenas frontend. Esta pasta documenta a preparação do backend; ainda não existe uma API de autenticação publicada ou ligada ao MariaDB.

## Requisitos para ativar Facebook Login

1. Alojamento com PHP suportado (ou outro runtime de servidor) e HTTPS.
2. App ID e App Secret da aplicação Meta guardados como variáveis de ambiente no alojamento.
3. URI de retorno OAuth fixo e igual no painel Meta e no servidor.
4. Implementação no servidor com `state` aleatório e validado, troca do código OAuth no servidor e validação da resposta da Meta.
5. Política de associação de identidade Facebook à conta de jogo, sem recolher nem guardar a palavra-passe Facebook.

O ficheiro `.env.example` contém apenas nomes de variáveis e valores ilustrativos. Não contém segredos reais.

**Não apontar o backend à base de dados de produção nem expor MariaDB à Internet durante os testes iniciais.**
