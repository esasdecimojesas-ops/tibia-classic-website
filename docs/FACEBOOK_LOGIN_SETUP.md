# Facebook Login — preparação

Este repositório é publicado no GitHub Pages. O Pages serve ficheiros estáticos e **não executa PHP nem pode guardar segredos**. Por isso, o botão na página de conta está intencionalmente desativado até existir um backend HTTPS.

## Estado atual

- [x] Página de conta preparada com indicação visual de Facebook Login.
- [ ] Criar/recuperar a aplicação Tibia Classic no Meta for Developers.
- [ ] Escolher e configurar alojamento HTTPS para o backend.
- [ ] Definir o URI de redirecionamento OAuth definitivo.
- [ ] Configurar App ID e App Secret no ambiente privado do alojamento.
- [ ] Implementar validação de `state`, troca do authorization code no servidor e leitura do perfil mínimo.
- [ ] Associar a identidade Facebook a uma conta Tibia Classic sem guardar a palavra-passe do Facebook.
- [ ] Testar em modo de desenvolvimento e, depois, concluir os requisitos de publicação da Meta.

## Valores privados

Usa `.env.example` como referência. O ficheiro real `.env` nunca deve ser enviado para o GitHub. Nunca colocar App Secret, credenciais MariaDB ou tokens em JavaScript, HTML, commits ou mensagens públicas.

## URLs que ainda não podem ser fixados

O URI de retorno OAuth depende do domínio HTTPS e da rota do backend que escolhermos. Não registar um URI inventado na Meta. Depois de escolher o alojamento, definir exatamente o mesmo URI no painel Meta e no backend.

## Segurança e contas do jogo

O login social autentica a identidade Facebook; não cria automaticamente uma conta compatível com TFS. A criação/associação da conta de jogo deve ser feita no backend, com validação, consultas parametrizadas e o formato de password que a instalação TFS realmente espera. Não alterar nem migrar contas existentes durante o primeiro teste.
