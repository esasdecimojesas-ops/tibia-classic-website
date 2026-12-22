# Tibia Classic — cliente web com TFS

## Escolha técnica

O cliente escolhido é o **OTClient Redemption Web**, projeto OTClient adaptado para correr no navegador via WebGL2. A documentação do projeto explica o modo modular, a compilação WebAssembly e a ligação do browser ao servidor por WebSocket.

A linha OTClient Redemption declara suporte ao protocolo do TFS 1.6 (13.10). A compatibilidade exata ainda deve ser validada com a versão e configuração do nosso servidor.

Referências:
- https://github.com/mehah/otclient
- https://github.com/OTArchive/otclient/wiki/Guia-%E2%80%90-OTClient-Redemption-Web
- Cliente modular: https://webclient.otarchive.com/
- Demonstração sem assets: https://demo.otarchive.com/

## O que já foi ligado no nosso site

- `web-client.html` agora apresenta o cliente web real escolhido e liga ao OTClient Web modular.
- Inclui acesso à demonstração pública.
- Indica a compatibilidade pretendida TFS 1.6 / protocolo 13.10.
- `web-client.js` não finge que o jogo está ligado; só mostra endpoint configurado quando existe WSS.
- `web-client-config.js` reserva o endereço público WSS.

## Limitação atual — ainda não é possível entrar no nosso mundo

O cliente modular do OTArchive precisa de um ZIP com `init.lua`, pastas `data`, `modules` e os recursos do cliente. O pacote deve ser construído com uma versão compatível do OTClient Redemption e com assets que tenhamos direito a utilizar. A demo pública não inclui assets e não liga ao nosso servidor.

Para uma sessão real, também precisamos de:
1. Servidor TFS 1.6 (ou outra versão TFS que escolhamos e validemos) e base de dados MariaDB.
2. Conta/personagem de teste e mundo configurado.
3. Proxy WebSocket seguro (WSS) encaminhando o tráfego para a porta de jogo TFS.
4. HTTPS no site e TLS no endpoint do jogo.
5. Headers CORS adequados no login/API e headers COOP/COEP necessários ao cliente WebAssembly com pthreads.
6. Testes de login, movimento, chat, combate, inventário, desconexão e reconexão.

O browser não liga diretamente a sockets TCP. O cliente web usa WebSocket e um proxy/bridge para chegar ao serviço de jogo. Não expor as portas do servidor nem usar credenciais de teste em produção.

## Próximo requisito

Precisamos do pacote ZIP de dados do cliente (ou de um diretório de cliente OTClient Redemption que o utilizador tenha direito a usar) para preparar a configuração do nosso mundo. Não incluir sprites, mapas, sons ou outros ficheiros proprietários do Tibia sem autorização.

## Estado

**Página do nosso site ligada ao OTClient Web modular. Demonstração externa disponível. Pacote de cliente, servidor TFS, WSS, base de dados e login de convidado ainda não configurados; portanto, o nosso mundo ainda não está jogável.**
