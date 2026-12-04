# Família Pet – Creche, Pousada, Estética e Pet Shop (Curitiba – PR)

Site oficial da **Família Pet** com recepção virtual 24h (Gemini AI), pré-atendimento filtrado para o WhatsApp (**+55 41 9543-2119**) e automações da IA integradas ao repositório GitHub.

## Automações da IA no GitHub

Este repositório já inclui duas formas da IA responder automaticamente também no GitHub:

### 1. GitHub Actions (Automático dentro do repositório)
O workflow `.github/workflows/familia-pet-ai-responder.yml` responde automaticamente sempre que alguém abre ou comenta em uma **Issue** no repositório.

Para ativar no seu GitHub:
1. Envie/sincronize este projeto para o seu repositório no GitHub.
2. No GitHub, acesse **Settings > Secrets and variables > Actions > New repository secret**.
3. Crie o secret **`GEMINI_API_KEY`** com a sua chave do Gemini.
4. O workflow passa a responder automaticamente nas Issues com o contexto da Família Pet.

### 2. Webhook e Sincronização em Tempo Real no Servidor
O servidor (`server.ts`) também expõe:
- `POST /api/github/webhook`: recebe eventos `issues` e `issue_comment` do GitHub (com validação HMAC `GITHUB_WEBHOOK_SECRET`) e responde na Issue usando `GEMINI_API_KEY` + `GITHUB_TOKEN`.
- `POST /api/leads/github`: quando `GITHUB_TOKEN` e `GITHUB_REPO` (`usuario/repositorio`) estão configurados nos segredos do servidor, registra automaticamente os atendimentos filtrados do WhatsApp como Issues no repositório com resposta inicial da IA.
