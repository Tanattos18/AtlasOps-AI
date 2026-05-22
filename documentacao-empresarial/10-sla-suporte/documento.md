# Documento de Suporte e SLA — AtlasOps AI

## Objetivo da área

Definir claramente o que o cliente pode esperar do suporte da AtlasOps AI: canais, horários, prazos de resposta, tipos de problema atendidos, exceções e a diferença entre os planos básico e premium.

---

## O que faz

Opera o suporte técnico e operacional dos clientes, resolve dúvidas de uso, corrige fluxos, ajusta configurações, monitora a saúde do ambiente e garante que os SLAs contratados sejam cumpridos.

## O que não faz

- Não atende fora do horário contratado (salvo plano premium)
- Não resolve problemas de terceiros (WhatsApp fora do ar, provedor de VPS, etc.)
- Não desenvolve funcionalidades novas dentro do suporte mensal
- Não oferece suporte a usuário final dos clientes (apenas ao contratante)

---

## Oferta de suporte

### Plano Básico (Suporte Mensal Padrão)

| Item | Descrição |
|---|---|
| **Canais** | WhatsApp, e-mail, Chatwoot |
| **Horário** | Segunda a sexta, 8h às 12h e 13h às 18h |
| **SLA resposta** | Dúvida: 4h úteis / Correção: 12h úteis / Crítico: 2h úteis |
| **Inclui** | Manutenção de fluxos, correções, ajustes leves, monitoramento básico |
| **Não inclui** | Novos canais, novas automações, agentes, integrações |
| **Preço** | R$ 150 a R$ 800/mês |

### Plano Premium (Suporte Mensal Avançado)

| Item | Descrição |
|---|---|
| **Canais** | WhatsApp, e-mail, Chatwoot, telefone (agendado) |
| **Horário** | Segunda a sexta, 8h às 20h |
| **SLA resposta** | Dúvida: 2h úteis / Correção: 6h úteis / Crítico: 1h útil |
| **Inclui** | Tudo do básico + ajustes emergenciais + relatório mensal de saúde |
| **Não inclui** | Desenvolvimento de novas funcionalidades |
| **Preço** | A partir de R$ 500/mês |

---

## SLA por tipo de problema

| Tipo | Definição | SLA Básico | SLA Premium |
|---|---|---|---|
| **Crítico** | Serviço fora do ar, perda de dados, impossibilidade de atender | 2h úteis | 1h útil |
| **Alta** | Fluxo quebrado, automação parou, erro em integração | 6h úteis | 3h úteis |
| **Média** | Configuração incorreta, dúvida de uso, ajuste leve | 12h úteis | 6h úteis |
| **Baixa** | Dúvida sobre funcionalidade, sugestão, informação | 24h úteis | 12h úteis |

---

## Canais de suporte

| Canal | Uso | Plano |
|---|---|---|
| **WhatsApp** | Suporte rápido e dúvidas | Básico e Premium |
| **E-mail** | Demandas formais e documentação | Básico e Premium |
| **Chatwoot** | Abertura de ticket com contexto | Básico e Premium |
| **Base de conhecimento** | Autoatendimento 24h | Básico e Premium |
| **Telefone (agendado)** | Emergências ou reunião técnica | Premium |

---

## Horários e exceções

### Horário base
- Segunda a sexta, 8h às 18h
- Intervalo: 12h às 13h (sem atendimento)

### Exceções
- **Feriados nacionais:** Sem atendimento
- **Férias do operador:** Comunicado com 15 dias de antecedência; suporte reduzido no período
- **Fora do horário:** Cliente pode abrir ticket, resposta no próximo horário útil
- **Plano Premium:** Horário estendido até 20h

### Atendimento emergencial fora do horário
- Não incluso em plano básico
- Plano Premium: disponível sob agendamento

---

## Política de urgência

1. Cliente abre ticket informando o problema
2. Operador classifica o nível de urgência (crítico, alta, média, baixa)
3. SLA é acionado conforme o tipo e plano do cliente
4. Operador trabalha na resolução dentro do prazo
5. Cliente é notificado a cada atualização significativa
6. Ticket é fechado após confirmação do cliente

---

## Tipos de problema atendidos

### Dentro do escopo
- Dúvidas de uso das ferramentas
- Correção de fluxos de automação
- Ajustes em configurações existentes
- Problemas de acesso ou login
- Monitoramento de saúde do ambiente
- Pequenos ajustes em respostas da IA

### Fora do escopo (cobrado à parte)
- Criação de novos canais
- Novas automações não previstas
- Novos agentes de IA
- Integrações com novos sistemas
- Desenvolvimento de funcionalidades
- Migração de dados

---

## Base de conhecimento

A base de conhecimento cobre:

- Como acessar cada ferramenta
- Como abrir um ticket de suporte
- Como usar os fluxos de automação
- Perguntas frequentes
- Procedimentos de recuperação de senha
- Políticas de uso e SLA

A base é atualizada sempre que um novo fluxo ou configuração é entregue ao cliente.

---

## Fechamento de chamados

- Ticket é resolvido e solução é explicada ao cliente
- Cliente confirma que problema foi resolvido
- Ticket é encerrado e categorizado
- Pesquisa de satisfação é enviada
- Se cliente não responder em 72h, ticket é fechado automaticamente

---

## Ferramentas usadas

| Ferramenta | Função no suporte |
|---|---|
| Chatwoot | Central de tickets e atendimento |
| Base de conhecimento (Chatwoot) | Autoatendimento |
| WhatsApp | Canal direto de suporte |
| E-mail | Canal formal |

---

## Fluxo de trabalho

1. Cliente abre ticket por qualquer canal
2. Ticket é registrado no Chatwoot com contexto
3. Operador classifica urgência e assume
4. Problema é diagnosticado e resolvido
5. Cliente confirma resolução
6. Ticket é fechado e registrado
7. Base de conhecimento é atualizada se necessário

---

## Responsável

Fundador / Suporte (único responsável no início, com plano de delegar ao crescer).

---

## Métricas

- Tempo médio de primeira resposta
- Tempo médio de resolução
- Tickets por cliente por mês
- Tickets por tipo de problema
- Satisfação do cliente (CSAT)
- Taxa de reabertura de tickets
- SLA cumprido vs. violado (%)

---

## Riscos

- Volume de tickets crescer além da capacidade do operador solo
- Cliente com expectativa de suporte 24h no plano básico
- SLA não cumprido por falta de capacidade técnica
- Cliente abusar do suporte para demandas fora do escopo
- Base de conhecimento desatualizada gerar tickets repetitivos

---

## Checklist de execução

- [ ] Definir planos de suporte (básico e premium)
- [ ] Estabelecer SLAs por tipo de problema e plano
- [ ] Configurar canais de suporte no Chatwoot
- [ ] Criar base de conhecimento inicial
- [ ] Definir horários e política de exceções
- [ ] Estabelecer fluxo de classificação de urgência
- [ ] Criar pesquisa de satisfação pós-atendimento
- [ ] Definir política de fechamento de tickets
- [ ] Revisar métricas semanalmente
- [ ] Atualizar base de conhecimento a cada nova configuração
