# Tibia Classic 7.4 — plano de integração OTServer

## Objetivo

Transformar o projeto Tibia Classic num MMORPG independente, inspirado na experiência Tibia 7.4, jogável diretamente no navegador. O website atual continua a ser a entrada do jogo; GitHub Pages serve apenas os ficheiros estáticos e nunca será usado como servidor de jogo.

## Decisão de produto

- Versão de referência: Tibia 7.4 clássico.
- Entrada pretendida: convidado automático no browser.
- Mundo: partilhado e persistente, com vários jogadores em simultâneo.
- Primeira fase: servidor local testável no PC; só depois alojamento público.
- Não reutilizar sprites, mapas, sons, marcas ou outros assets proprietários do Tibia sem autorização.

## Estado atual do repositório

- O website e as páginas `play.html`, `map.html` e `ranked.html` existem.
- `map.html` é uma simulação local Canvas; não é um cliente OT.
- `backend/server.js` é apenas uma API de sessões temporárias de convidados. Não é um servidor MMORPG.
- `api-config.js` ainda não aponta para um backend publicado.
- Não existe ainda base de dados de jogo, servidor de mundo, protocolo de jogo nem cliente web ligado ao servidor.

## Avaliação técnica inicial

### Servidor 7.4

Candidatos para auditoria, sem adoção automática:

- `https://github.com/vitorlcastro/otserv7.4`: apresenta uma configuração TFS/Docker/MySQL e instruções para protocolo 7.4. O repositório tem histórico público muito pequeno; é obrigatório rever código, dependências, scripts, credenciais de teste, licença e segurança antes de o executar ou expor à Internet.
- `https://github.com/peonso/avesta74`: código antigo que declara suporte nativo aos protocolos 7.4, 7.6 e 7.72. Exige avaliação de compilação, dependências antigas, vulnerabilidades e manutenção.

Não assumir que TFS moderno é automaticamente compatível com o protocolo 7.4. A versão do protocolo, o mapa, os dados de itens/sprites e o cliente têm de corresponder.

### Cliente web

- `https://github.com/davideluque/otclient-web` declara ser um cliente OpenTibia para browser com protocolo 7.6, TypeScript, PixiJS e proxy Node TCP/WebSocket; licença MIT.
- Isto é uma pista técnica, não uma integração pronta para 7.4. É necessário testar a compatibilidade do protocolo e dos formatos de assets. Não apresentar como cliente 7.4 funcional até passar testes reais.
- O cliente desktop OTClient pode servir para validar primeiro o servidor 7.4, mas não satisfaz o requisito final de jogar no browser.

## Arquitetura pretendida

1. **Game server**: servidor OT 7.4 executado num VPS Linux ou localmente durante desenvolvimento.
2. **Database**: MariaDB/MySQL para contas, personagens, inventário, skills, casas e estado persistente.
3. **Web client**: cliente browser compatível com o protocolo efetivamente escolhido.
4. **WebSocket bridge**: proxy seguro entre WebSocket do browser e TCP do servidor, se o cliente escolhido precisar dele.
5. **Website/API**: criação de sessão convidado e associação dessa sessão à personagem; a sessão não substitui autenticação nem persistência.
6. **Operations**: backups, logs, firewall, proteção DDoS, monitorização e atualização.

## Plano de execução

### Fase 1 — validar servidor 7.4 localmente
- Auditar um candidato de servidor e confirmar licença e origem.
- Compilar e executar em ambiente isolado, sem expor portas públicas.
- Criar base de dados limpa e personagem de teste.
- Ligar com cliente desktop compatível para validar login, movimento, combate, NPCs, monstros e save.
- Remover credenciais de teste e corrigir configuração insegura.

### Fase 2 — validar cliente de navegador
- Testar o cliente web em ambiente local.
- Confirmar protocolo, login, movimento, chat, containers/inventário e reconnect.
- Implementar/ajustar o bridge WebSocket.
- Só depois incorporar o cliente no website Tibia Classic.

### Fase 3 — convidado e persistência
- Criar identidade de convidado com token seguro.
- Guardar personagem e progresso na base de dados.
- Permitir associar o convidado a uma conta permanente sem perder a personagem.
- Rate limits, expiração e recuperação de sessão.

### Fase 4 — lançamento privado
- VPS, domínio/subdomínio, TLS, firewall e backups automáticos.
- Teste fechado com poucos jogadores antes de aumentar capacidade.
- Publicidade apenas fora da área de jogo e após medir retenção.

## Critérios mínimos para dizer “já dá para jogar”

- Dois clientes em computadores diferentes entram no mesmo mundo.
- Um jogador vê o movimento do outro em tempo real.
- Combate, NPCs, monstros e inventário são autoritativos no servidor.
- Personagem e progresso sobrevivem a logout e reinício do servidor.
- O cliente browser funciona sem instalar executável.
- Não existem passwords padrão, portas administrativas expostas ou segredos no Git.

## Próxima tarefa técnica

Auditar os dois candidatos 7.4 e o cliente web 7.6, começando por confirmar a licença, a origem do código, a versão exata do protocolo e se o cliente web pode ser adaptado de 7.6 para 7.4. Não copiar assets oficiais. Não publicar um servidor experimental na Internet.
