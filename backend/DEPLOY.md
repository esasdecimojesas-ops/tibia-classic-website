# Publicar a API de convidados

O GitHub Pages publica apenas o site estático. A API tem de correr num serviço Node.js separado com HTTPS.

## Configuração

- Runtime: Node.js 20 ou superior
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Variáveis:
  - `ALLOWED_ORIGINS=https://esasdecimojesas-ops.github.io`
  - `MAX_ACTIVE_GUESTS=200`
  - `PORT` (normalmente definido automaticamente pelo alojamento)

Depois da publicação, testar `https://ENDERECO-DA-API/health`.

## Importante nesta primeira versão

Esta API cria sessões temporárias de convidado e distribui as equipas Red/Blue. As sessões ficam apenas na memória do processo e expiram após duas horas. Um reinício do serviço elimina as sessões.

**Isto ainda não é o servidor MMORPG nem o cliente de jogo.** O campo `game.connected` permanece `false` até ligarmos um servidor de jogo real e um cliente web compatível. Não anunciar o jogo como jogável enquanto isso não estiver concluído.