# Tibia Classic — cliente web com TFS

## Versões escolhidas para o primeiro teste

Para aproveitar os ficheiros de cliente já preparados no projeto, a primeira integração será:

- **Servidor:** The Forgotten Server (TFS) 1.4.2.
- **Protocolo:** 10.98.
- **Cliente:** OTClient Redemption Web / OTClient modular.
- **Assets disponíveis no projeto local:** `data/things/1098/Tibia.dat` e `Tibia.spr`.

A documentação do OTClient Redemption lista compatibilidade com TFS 1.4.2 (10.98), e o OTArchive disponibiliza uma versão WebGL2 para navegador, com suporte WebSocket. A compatibilidade final será confirmada quando ligarmos ao nosso servidor.

## O que já foi ligado no nosso site

- `web-client.html` apresenta o OTClient Redemption Web e liga ao cliente modular do OTArchive.
- Inclui acesso à demonstração pública.
- Indica agora TFS 1.4.2 / protocolo 10.98, alinhado com os assets de cliente que já existem no projeto.
- `web-client.js` não finge que o jogo está ligado; só mostra endpoint configurado quando existe WSS.
- `web-client-config.js` reserva o endereço público WSS.

## Preparar o pacote de cliente

O OTArchive modular precisa de um ZIP com `init.lua`, `data`, `modules`, e os restantes ficheiros necessários do OTClient Redemption.

Na máquina do utilizador já foi extraído um pacote OTClient Redemption, com a estrutura `init.lua`, `data`, `modules`, `mods` e assets em `data/things/1098/`. O próximo passo é compactar a pasta raiz inteira, preservando a estrutura interna, num ZIP.

**Não incluir ficheiros proprietários de Tibia sem autorização.** O ZIP deve conter apenas recursos que o utilizador tem direito a usar.

## O que ainda falta para jogar no nosso mundo

1. Receber/verificar o ZIP do cliente Redemption 10.98 e confirmar que os módulos apontam para protocolo 10.98.
2. Instalar TFS 1.4.2 e MariaDB.
3. Configurar mapa, conta/personagem de teste e login.
4. Configurar proxy WebSocket seguro (WSS) para encaminhar o tráfego para a porta de jogo TFS.
5. Configurar HTTPS e os headers CORS / COOP / COEP exigidos pelo cliente WebAssembly.
6. Ligar o pacote ao endpoint do nosso servidor e testar login, movimento, chat, combate, inventário e reconexão.

O browser não liga diretamente a sockets TCP. O cliente web usa WebSocket e um proxy/bridge para chegar ao serviço de jogo. Não expor as portas do servidor nem usar credenciais de teste em produção.

## Links técnicos

- OTClient Redemption: https://github.com/mehah/otclient
- Guia OTArchive Web: https://github.com/OTArchive/otclient/wiki/Guia-%E2%80%90-OTClient-Redemption-Web
- Cliente modular: https://webclient.otarchive.com/
- Demonstração sem assets: https://demo.otarchive.com/
- TFS 1.4.2: https://github.com/otland/forgottenserver/releases

## Estado

**Página do nosso site ligada ao OTClient Web modular. O pacote de cliente 10.98 já existe na máquina do utilizador, mas ainda precisa de ser compactado e validado. TFS 1.4.2, WSS, base de dados e login ainda não estão configurados; o nosso mundo ainda não está jogável.**
