# Documento de Automação — AtlasOps AI

## Objetivo da área

Projetar, documentar e manter todos os fluxos automatizados que conectam as ferramentas da stack, eliminando tarefas manuais repetitivas e garantindo que cada evento do cliente dispare a ação correta sem intervenção humana.

---

## O que faz

Cria e gerencia workflows no Activepieces, conecta eventos entre Chatwoot, Dify, ERPNext e Mautic, define gatilhos, condições, ações e fallbacks, monitora execuções e trata falhas.

## O que não faz

- Não automatiza processos sem validação prévia de necessidade
- Não cria fluxos sem documentação de cada etapa
- Não executa automações críticas sem fallback manual definido
- Não altera fluxos em produção sem testar em ambiente isolado

---

## Estrutura de um fluxo de automação

Cada fluxo deve ser documentado com:

| Campo | Descrição |
|---|---|
| **Nome** | Identificação do fluxo |
| **Gatilho** | Evento que inicia o fluxo |
| **Condição** | Regra para o fluxo prosseguir |
| **Ação** | O que é executado |
| **Fallback** | O que fazer se falhar |
| **Logs** | Onde e como registrar a execução |
| **Responsável** | Quem mantém o fluxo |
| **Dependências** | O que precisa estar funcionando |
| **Erro esperado** | Falhas conhecidas e como corrigir |

---

## Fluxos principais

### F1 — Lead no Chatwoot → registro no ERPNext

| Campo | Valor |
|---|---|
| **Gatilho** | Nova conversa criada no Chatwoot |
| **Condição** | Contato não existe no ERPNext |
| **Ação** | Criar lead no ERPNext com dados da conversa |
| **Fallback** | Registrar em lista manual e notificar operador |
| **Logs** | Activepieces + ERPNext |
| **Responsável** | Automação |
| **Dependências** | Webhook Chatwoot ativo, API ERPNext acessível |
| **Erro esperado** | Duplicidade se webhook disparar duas vezes |

### F2 — Mensagem classificada por IA → resposta automática

| Campo | Valor |
|---|---|
| **Gatilho** | Nova mensagem no Chatwoot |
| **Condição** | Dify classifica como "dúvida simples" com confiança > 80% |
| **Ação** | Dify gera resposta e Activepieces envia de volta ao Chatwoot |
| **Fallback** | Mensagem marcada para operador humano |
| **Logs** | Dify + Activepieces |
| **Responsável** | Automação |
| **Dependências** | Dify funcionando, base de conhecimento atualizada |
| **Erro esperado** | Resposta incorreta se base estiver desatualizada |

### F3 — Lead qualificado → nutrição no Mautic

| Campo | Valor |
|---|---|
| **Gatilho** | Lead marcado como "qualificado" no ERPNext |
| **Condição** | Lead tem e-mail válido |
| **Ação** | Criar contato no Mautic e adicionar à campanha de nutrição |
| **Fallback** | Lead marcado para nutrição manual |
| **Logs** | Activepieces + Mautic |
| **Responsável** | Automação |
| **Dependências** | Mautic configurado com templates de e-mail |
| **Erro esperado** | E-mail rejeitado por servidor de envio |

### F4 — Ticket encerrado → pesquisa de satisfação

| Campo | Valor |
|---|---|
| **Gatilho** | Ticket fechado no Chatwoot |
| **Condição** | Ticket foi resolvido (não cancelado) |
| **Ação** | Enviar link de pesquisa CSAT via WhatsApp ou e-mail |
| **Fallback** | Registro interno de ticket sem pesquisa |
| **Logs** | Activepieces + Chatwoot |
| **Responsável** | Automação |
| **Dependências** | Canal de envio ativo |
| **Erro esperado** | Mensagem não entregue se número estiver incorreto |

---

## Fluxos secundários

### F5 — Backup diário de dados
**Gatilho:** Horário agendado (00:00 UTC)
**Condição:** Nenhuma (execução obrigatória)
**Ação:** Exportar banco de dados Chatwoot + ERPNext + Mautic e enviar ao storage
**Fallback:** Notificação ao operador se falhar
**Logs:** GitHub Actions + servidor
**Responsável:** Infraestrutura

### F6 — Monitoramento de uptime
**Gatilho:** Falha de health check
**Condição:** 2 tentativas consecutivas com falha
**Ação:** Reiniciar container e notificar operador
**Fallback:** Notificação de emergência ao operador
**Logs:** Servidor + Webhook
**Responsável:** Infraestrutura

---

## Ferramentas usadas

| Ferramenta | Função na automação |
|---|---|
| Activepieces | Orquestrador central de workflows |
| Dify | IA para classificação e geração de respostas |
| Chatwoot | Webhooks de conversas e tickets |
| ERPNext | API para CRUD de leads e contatos |
| Mautic | API para campanhas e contatos |
| GitHub Actions | Automação de deploy e backup |

---

## Fluxo de trabalho

1. Identificar processo manual repetitivo
2. Documentar o fluxo desejado (gatilho → condição → ação → fallback)
3. Criar workflow no Activepieces
4. Testar em ambiente isolado
5. Publicar em produção com monitoramento
6. Registrar documentação do fluxo
7. Revisar logs semanalmente

---

## Responsável

Fundador / Automação (cria e mantém todos os fluxos até ter capacidade de delegar).

---

## Métricas

- Fluxos ativos em produção
- Taxa de sucesso de execução (%)
- Falhas por fluxo
- Tempo médio de execução
- Automações por cliente
- Horas de trabalho manual economizadas

---

## Riscos

- Fluxo quebrado sem fallback adequado
- Webhook expirado ou URL alterada
- API rate limit excedido
- Dependência de serviço externo fora do ar
- Alteração em ferramenta open source que quebre integração

---

## Checklist de execução

- [ ] Mapear processos manuais que podem ser automatizados
- [ ] Documentar cada fluxo com gatilho, condição, ação e fallback
- [ ] Criar workflows no Activepieces
- [ ] Configurar webhooks entre todas as ferramentas
- [ ] Testar cada fluxo em ambiente isolado
- [ ] Publicar e monitorar execução
- [ ] Definir logs e alertas de falha
- [ ] Revisar fluxos semanalmente
- [ ] Atualizar documentação a cada alteração
