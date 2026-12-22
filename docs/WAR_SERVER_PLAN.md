# Tibia Classic War — especificação inicial

## Objetivo
Preparar dois mundos PvP independentes, alojados no mesmo VPS e apresentados no mesmo portal Tibia Classic.

## Decisões confirmadas
- Dois mundos separados: Classic War e Instant War.
- Personagens, progresso, inventário, contas de jogo por mundo e rankings independentes.
- Classic War: progressão normal, caça, treino, loot, guilds e guerras.
- Instant War: personagem criada para nível 200; quatro vocações (Knight, Paladin, Sorcerer, Druid); conjunto inicial de equipamento padronizado; duas equipas (Red e Blue); combate apenas nas zonas PvP designadas.
- O jogador deverá escolher o mundo no portal. A página pública de seleção informa que os mundos estão em desenvolvimento até existir infraestrutura operacional.

## Arquitetura técnica prevista
- Um VPS Linux x86-64.
- Duas instâncias separadas do TFS 1.4.2, cada uma com configuração, portas e base de dados próprias.
- MariaDB acessível apenas localmente no VPS; nunca expor a porta 3306 à Internet.
- Backend HTTPS para registo, autenticação e seleção de mundo. O GitHub Pages continua a servir apenas o frontend estático.
- Cliente OTClient para desktop e, numa fase posterior, build WebAssembly e gateway WebSocket/WSS compatíveis com o protocolo do servidor.
- Firewall com apenas as portas realmente necessárias. SSH protegido; backups antes da migração.

## Instant War — regras a implementar e testar
1. Criação de personagem com nível 200 e vocação escolhida.
2. Aplicação de skills, magic level e equipamento padronizados por vocação (os valores finais ainda precisam de ser definidos).
3. Atribuição a Red ou Blue com balanceamento de equipas.
4. Bloqueio de dano entre membros da mesma equipa e validação no servidor, não apenas no cliente.
5. Combate permitido apenas dentro das zonas PvP configuradas.
6. Registo de frags, mortes, pontuação e ranking.
7. Respawn com regras anti-abuso e proteção temporária, a definir.

## Classic War
- Manter progressão normal do TFS, com multiplicadores e regras PvP a definir.
- Não partilhar personagens ou inventários com Instant War.

## O que falta antes da implementação no VPS
- Escolher o fornecedor/plano VPS e contratar a máquina.
- Obter uma cópia de segurança do servidor Windows e exportação da base de dados atual.
- Confirmar a versão/build exata do TFS e a compatibilidade do protocolo/cliente.
- Definir rates, skills, magic level, loot, mapa, zonas PvP, regras de respawn e equipamento por vocação.
- Preparar e testar cada instância em ambiente privado antes de abrir portas públicas.

## Segurança e estado
Esta especificação e a página de seleção de mundos não significam que os servidores estejam instalados ou online. Não colocar credenciais, tokens, passwords ou ficheiros .env reais no repositório público.
