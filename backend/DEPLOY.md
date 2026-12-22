# Publicar a API de convidados

O GitHub Pages publica apenas o site estático. A API tem de correr num serviço Node.js separado com HTTPS.

## Opção preparada: Render

1. Abre https://render.com e entra/cria uma conta.
2. Escolhe **New +** e depois **Blueprint**.
3. Liga o GitHub e seleciona `tibia-classic-website`.
4. O Render vai ler o `render.yaml` da raiz e preparar o serviço `tibia-classic-guest-api`.
5. Confirma a criação do serviço. O plano gratuito pode adormecer quando não é utilizado e não é indicado para produção.
6. Quando terminar, abre o endereço HTTPS do serviço e testa `/health`.

## Ligar o site à API

Depois de o Render fornecer o endereço HTTPS:
1. Abre `api-config.js` no GitHub.
2. Substitui a linha vazia por `window.TIBIA_API_URL = "https://O-TEU-SERVICO.onrender.com";`.
3. Guarda a alteração e espera pela atualização do GitHub Pages.
4. Abre a página Jogar e testa o botão de convidado.

## Variáveis

O blueprint configura:
- `ALLOWED_ORIGINS=https://esasdecimojesas-ops.github.io`
- `MAX_ACTIVE_GUESTS=200`

## Limitações da primeira versão

As sessões são mantidas apenas na memória do processo e expiram após duas horas. Reiniciar o serviço elimina-as. A API cria a identidade temporária, mas ainda não existe ligação a um servidor MMORPG ou a um cliente web. A resposta `game.connected` permanece `false`; portanto, a criação da personagem não significa que já seja possível jogar no mapa.
