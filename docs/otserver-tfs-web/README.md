# Tibia Classic — cliente web com TFS

## Objetivo

Abrir o jogo diretamente no navegador, sem instalar um cliente desktop. O servidor escolhido é The Forgotten Server (TFS); não é requisito manter o protocolo 7.4.

## O que já foi criado

- `web-client.html`: página de entrada do cliente web.
- `web-client.css`: interface adaptável a desktop e telemóvel.
- `web-client.js`: bootstrap que carrega um cliente web compilado quando este estiver configurado.
- `web-client-config.js`: configuração pública, atualmente vazia.
- `play.html`: ligação para abrir o novo cliente web.

## O que ainda falta para jogar

Esta entrega é a estrutura da página, não um jogo já ligado. Para jogar de verdade, faltam:

1. Escolher e auditar uma distribuição OTClient Web compatível com a versão/protocolo do TFS.
2. Compilar/obter os artefactos WebAssembly e os respetivos dados de cliente, com assets que tenhamos direito a utilizar.
3. Configurar o servidor TFS e a base de dados MariaDB.
4. Configurar um proxy WebSocket seguro (WSS) para encaminhar o tráfego do browser para o servidor de jogo.
5. Configurar login/sessão de convidado e persistência de personagens.
6. Testar com dois navegadores em máquinas diferentes, incluindo movimento, chat, combate, inventário e reconexão.

O browser não abre diretamente sockets TCP arbitrários. O cliente web precisa de um transporte WebSocket e de um bridge/proxy para o serviço de jogo. O site deve ser servido por HTTPS e a ligação do jogo por WSS.

## Configuração futura

Depois de o motor web estar instalado num endereço próprio, configurar em `web-client-config.js`:

- `TIBIA_WEB_CLIENT_URL`: URL relativo ou absoluto do entrypoint do cliente web compilado.
- `TIBIA_GAME_WSS_URL`: endpoint WSS público do bridge de jogo.

Não colocar credenciais, tokens privados ou chaves secretas em ficheiros JavaScript públicos. O botão de convidado permanece desativado até existir autenticação segura no backend.

## Segurança e licenças

Auditar a licença do servidor, do cliente, do bridge e de cada dependência antes de publicar. Não incluir sprites, mapas, sons, fontes ou outros recursos proprietários do Tibia sem autorização. Não expor portas administrativas nem credenciais de teste.

## Estado

**Frontend de entrada criado. Cliente de jogo, servidor TFS, bridge WSS e base de dados ainda não instalados nem publicados.**