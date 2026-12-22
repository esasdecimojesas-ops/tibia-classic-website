# Backend do Tibia Classic

O site estático continua publicado no GitHub Pages. Esta pasta contém agora uma primeira API Node.js para criar sessões temporárias de convidados.

## API de convidados

- `GET /health`: estado da API.
- `POST /api/guest`: cria uma sessão temporária, personagem nível 200 e equipa Red/Blue.
- `GET /api/guest/me`: consulta a sessão através de `Authorization: Bearer <sessionToken>`.

As sessões são mantidas em memória e expiram após duas horas. Reiniciar o processo elimina as sessões. Esta versão é um protótipo técnico e ainda não guarda progresso.

## Publicação

Existe um ficheiro `render.yaml` na raiz para preparar a publicação num serviço Render. Consulta [DEPLOY.md](DEPLOY.md).

## Limitação importante

A API de convidados não é o servidor MMORPG. Ainda faltam o servidor de jogo, o mapa/dados do mundo, o protocolo de comunicação e o cliente web compatível. A resposta da API indica explicitamente `game.connected: false` até essa integração existir.

## Facebook Login

O login Facebook não está implementado. Quando for necessário, será preciso implementar OAuth no servidor, validar `state`, trocar o código no backend e nunca recolher a palavra-passe Facebook.

Não ligar esta API a uma base de dados de produção nem expor MariaDB à Internet durante os testes iniciais.
