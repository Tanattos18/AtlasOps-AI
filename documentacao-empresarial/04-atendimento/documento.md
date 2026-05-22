# Documento de Atendimento — AtlasOps AI

## Objetivo da área

Definir como a AtlasOps AI responde aos clientes em todas as etapas: pré-venda, implantação, suporte e pós-venda. Garantir que cada contato tenha resposta dentro do prazo, com qualidade e registrado para acompanhamento.

---

## O que faz

Opera a central de atendimento omnichannel (Chatwoot), gerencia tickets, aplica automações de triagem e resposta, executa escalonamento humano quando necessário e mantém a base de conhecimento atualizada.

## O que não faz

- Não atende fora do horário definido (salvo exceções contratuais)
- Não resolve problemas técnicos sem abertura de ticket
- Não ignora escalonamento para humano quando a IA não resolve
- Não exclui ou arquiva ticket sem resposta do cliente

---

## Canais de atendimento

| Canal | Uso |
|---|---|
| **WhatsApp** | Canal principal — suporte rápido e dúvidas |
| **E-mail** | Demandas formais e documentação |
| **Chatwoot (web widget)** | Atendimento no site |
| **Formulário interno** | Abertura de ticket estruturado |
| **Base de conhecimento** | Autoatendimento do cliente |

---

## Horários e SLA

### Horário base
Segunda a sexta, das 8h às 12h e 13h às 18h (horário comercial reduzido).

### SLA por tipo de demanda

| Tipo | Tempo de resposta |
|---|---|
| Dúvida de uso | Até 4h úteis |
| Correção de fluxo | Até 12h úteis |
| Problema crítico (sistema fora do ar) | Até 2h úteis |
| Ajuste leve | Até 24h úteis |
| Melhoria contratada | Conforme prazo acordado |

### Exceções
- Feriados nacionais: sem atendimento
- Período de férias do operador: comunicado com 15 dias de antecedência
- Clientes com plano premium: SLA diferenciado (metade do tempo)

---

## Fluxo de atendimento

1. Cliente envia mensagem por qualquer canal
2. Chatwoot recebe e classifica com ajuda da IA (Dify)
3. Se dúvida simples → IA responde automaticamente com base na base de conhecimento
4. Se demanda complexa → ticket criado e operador assume
5. Operador resolve ou escalona conforme necessidade
6. Ticket é resolvido e fechado com confirmação do cliente
7. Resposta é registrada na base de conhecimento se aplicável

## Escalonamento humano

| Situação | Escalona para |
|---|---|
| IA não reconhece a dúvida | Operador humano |
| Cliente pede para falar com pessoa | Operador humano |
| Problema técnico fora do escopo da IA | Operador + verificação técnica |
| Solicitação de mudança no fluxo | Operador → agenda evolução |

---

## Base de respostas prontas

Manter base no Chatwoot com respostas padronizadas para:

- Boas-vindas e apresentação
- Horário de funcionamento
- Explicação do SLA
- Instruções básicas de uso do sistema
- Procedimento para solicitar mudanças
- Informações de cobrança
- Encaminhamento para emergências

---

## Política de urgência

| Nível | Critério | Ação |
|---|---|---|
| **Baixa** | Dúvida de uso, informação | Resposta normal no SLA |
| **Média** | Fluxo quebrado, erro em automação | Prioridade sobre demandas baixas |
| **Alta** | Sistema fora do ar, perda de dados | Resposta em até 2h, dedicação imediata |

## Fechamento de chamados

- Operador verifica se cliente está satisfeito com a solução
- Cliente confirma o fechamento
- Ticket é encerrado e categorizado
- Se não houve resposta em 72h, ticket é fechado automaticamente

---

## Ferramentas usadas

| Ferramenta | Função no atendimento |
|---|---|
| Chatwoot | Central de atendimento omnichannel |
| Dify | Classificação e resposta assistida por IA |
| Activepieces | Automação de notificações e ações pós-atendimento |
| ERPNext | Registro de tickets e histórico do cliente |
| Base de conhecimento (Chatwoot) | Autoatendimento e respostas prontas |

---

## Fluxo de trabalho

1. Mensagem chega → Chatwoot atribui e classifica
2. IA tenta resolver com base de conhecimento
3. Se necessário, operador assume com contexto completo
4. Operador resolve, documenta e fecha
5. Feedback é registrado para melhoria contínua

---

## Responsável

Fundador / Atendimento (acumula suporte no início, com planos de delegar conforme crescer).

---

## Métricas

- Tempo médio de primeira resposta
- Tempo médio de resolução
- Tickets resolvidos pela IA (taxa de automação)
- Tickets escalonados para humano
- Satisfação do cliente (CSAT/NPS)
- Volume de tickets por cliente por mês
- Reincidência (mesmo problema reaberto)

---

## Riscos

- Volume de tickets crescer e operador solo não dar conta
- IA responder incorretamente e gerar insatisfação
- Cliente usar canal errado para demanda urgente
- Base de conhecimento desatualizada
- Falta de registro adequado dos tickets

---

## Checklist de execução

- [ ] Configurar Chatwoot com todos os canais
- [ ] Definir horários e SLAs por tipo de demanda
- [ ] Criar base de respostas prontas
- [ ] Configurar automação de triagem com IA
- [ ] Estabelecer níveis de urgência e escalonamento
- [ ] Treinar operador nos fluxos de atendimento
- [ ] Configurar pesquisa de satisfação pós-atendimento
- [ ] Revisar métricas semanalmente
- [ ] Atualizar base de conhecimento a cada novo fluxo
