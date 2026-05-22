# Documento de IA e Agentes — AtlasOps AI

## Objetivo da área

Definir os agentes de IA, seus papéis, limites, ferramentas e regras de funcionamento. Garantir que cada agente execute sua função com segurança e que haja escalonamento claro para humano quando necessário.

---

## O que faz

Projeta, configura e monitora agentes de IA no Dify, define objetivos, entradas, saídas e ferramentas de cada agente, estabelece limites de atuação e critérios de escalonamento.

## O que não faz

- Não permite que IA tome decisões sem supervisão em casos críticos
- Não expõe dados de um cliente para agente de outro cliente
- Não executa ações destrutivas (excluir dados, cancelar contas) sem confirmação humana
- Não opera sem logging de todas as decisões

---

## Estrutura de definição de um agente

Cada agente deve ser documentado com:

| Campo | Descrição |
|---|---|
| **Nome** | Identificação do agente |
| **Objetivo** | O que ele deve fazer |
| **Entrada** | O que ele recebe para processar |
| **Saída** | O que ele entrega como resultado |
| **Ferramentas permitidas** | Quais recursos ele pode acessar |
| **Limites** | O que ele não pode fazer |
| **Escalonamento** | Quando transferir para humano |
| **Modelo de IA** | LLM utilizado (GPT, Claude, etc.) |

---

## Agentes

### Agente SDR (Sales Development Representative)

| Campo | Descrição |
|---|---|
| **Objetivo** | Qualificar leads, agendar reuniões e iniciar nutrição |
| **Entrada** | Mensagem do lead no Chatwoot ou formulário de contato |
| **Saída** | Lead qualificado ou não, sugestão de próximo passo |
| **Ferramentas permitidas** | Consultar base de conhecimento, registrar no ERPNext, agendar no calendário |
| **Limites** | Não envia proposta, não negocia preço, não acessa dados de clientes existentes |
| **Escalonamento** | Lead pede preço, lead insatisfeito, lead pergunta algo fora do escopo |

### Agente Suporte

| Campo | Descrição |
|---|---|
| **Objetivo** | Resolver dúvidas de uso e problemas comuns dos clientes |
| **Entrada** | Mensagem do cliente no Chatwoot com descrição do problema |
| **Saída** | Resposta com solução ou passo a passo, ou ticket criado para humano |
| **Ferramentas permitidas** | Base de conhecimento, histórico do cliente, documentação técnica |
| **Limites** | Não altera fluxos, não modifica configurações, não acessa dados sensíveis |
| **Escalonamento** | Problema não resolvido após 2 tentativas, cliente solicita humano, problema crítico |

### Agente Operacional

| Campo | Descrição |
|---|---|
| **Objetivo** | Executar tarefas operacionais recorrentes (relatórios, verificações, notificações) |
| **Entrada** | Gatilho agendado ou evento de sistema |
| **Saída** | Relatório gerado, verificação concluída, notificação enviada |
| **Ferramentas permitidas** | APIs internas, banco de dados (leitura), sistema de arquivos |
| **Limites** | Não executa comandos destrutivos, não altera dados de produção |
| **Escalonamento** | Falha na execução da tarefa, resultado fora do esperado |

### Agente Financeiro

| Campo | Descrição |
|---|---|
| **Objetivo** | Acompanhar cobranças, identificar inadimplência e notificar clientes |
| **Entrada** | Dados de faturamento do ERPNext |
| **Saída** | Alerta de fatura próximo ao vencimento, notificação de atraso |
| **Ferramentas permitidas** | ERPNext (consulta), sistema de e-mail, base de conhecimento de cobrança |
| **Limites** | Não cancela serviço, não renegocia valores, não acessa dados bancários |
| **Escalonamento** | Cliente contesta cobrança, inadimplência superior a 30 dias |

### Agente CS (Customer Success)

| Campo | Descrição |
|---|---|
| **Objetivo** | Monitorar saúde do cliente, identificar sinais de insatisfação e propor ações |
| **Entrada** | Métricas de uso (tickets, tempo de resposta, atividade no sistema) |
| **Saída** | Relatório de saúde do cliente, sugestão de contato proativo |
| **Ferramentas permitidas** | Chatwoot (métricas), ERPNext (histórico), base de conhecimento |
| **Limites** | Não envia mensagens diretas ao cliente sem aprovação, não oferece descontos |
| **Escalonamento** | Cliente com métrica crítica (sem uso por 15+ dias, múltiplos tickets abertos) |

---

## Regras gerais dos agentes

### Limites comuns a todos
- Nenhum agente pode excluir dados
- Nenhum agente pode modificar seu próprio prompt ou regras
- Nenhum agente pode acessar dados de outro cliente
- Nenhum agente pode executar ações fora de sua ferramenta permitida

### Quando escalar para humano
- Cliente solicita explicitamente
- IA não consegue resolver após 2 tentativas
- Problema envolve segurança, privacidade ou dados sensíveis
- Ação requer autorização financeira ou contratual
- Confiança da resposta está abaixo do limiar definido (ex: < 70%)

### Logging
Toda decisão de IA deve ser registrada com:
- timestamp
- agente
- entrada recebida
- decisão tomada
- confiança
- caminho seguido (resposta automática vs escalonamento)

---

## Ferramentas usadas

| Ferramenta | Função |
|---|---|
| Dify | Plataforma de criação e execução dos agentes |
| Chatwoot | Interface de conversa e contexto do cliente |
| ERPNext | Dados de cliente, lead e financeiro |
| Base de conhecimento | Fonte de informação para respostas |
| Activepieces | Gatilho para execução de agentes operacionais |

---

## Fluxo de trabalho

1. Evento chega (mensagem, gatilho agendado, webhook)
2. Activepieces ou Chatwoot direciona ao agente correto no Dify
3. Agente processa a entrada com base em seu objetivo e ferramentas
4. Se dentro dos limites → executa ação ou resposta
5. Se fora dos limites ou confiança baixa → escalona para humano
6. Resultado é registrado nos logs

---

## Responsável

Fundador / Automação & IA (configura, testa e monitora todos os agentes).

---

## Métricas

- Tickets resolvidos por agente
- Taxa de escalonamento para humano
- Precisão das respostas (avaliação manual)
- Tempo médio de resolução do agente
- Satisfação do cliente com resposta da IA
- Número de agentes ativos por cliente

---

## Riscos

- Agente responder incorretamente por base desatualizada
- Viés da IA gerar resposta inadequada
- Cliente sentir que está falando com robô e se frustrar
- Escalonamento falhar e cliente ficar sem resposta
- Agente executar ação não autorizada por falha de configuração

---

## Checklist de execução

- [ ] Definir cada agente com objetivo, entrada, saída e limites
- [ ] Configurar agentes no Dify
- [ ] Definir gatilhos no Activepieces para cada agente
- [ ] Estabelecer critérios de escalonamento para humano
- [ ] Configurar logging de todas as decisões
- [ ] Testar cada agente com cenários reais
- [ ] Revisar respostas e ajustar prompts semanalmente
- [ ] Atualizar documentação a cada novo agente ou alteração
