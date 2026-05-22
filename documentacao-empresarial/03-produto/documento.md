# Documento de Produto — AtlasOps AI

## Objetivo da área

Definir o que a AtlasOps AI entrega como produto, o que entra no MVP, o que fica para versões futuras, as prioridades e o roadmap de evolução.

---

## O que faz

Desenha, prioriza e documenta os módulos, fluxos e entregáveis do sistema. Garante que o produto resolva o problema do cliente sem excessos, seguindo o princípio de começar simples e evoluir sob demanda.

## O que não faz

- Não desenvolve software do zero (usa stack open source)
- Não adiciona funcionalidades sem demanda real validada
- Não personaliza o código original das ferramentas da stack
- Não entrega produto fechado sem documentação

---

## MVP — Mínimo Produto Viável

O MVP da AtlasOps AI é a implantação funcional da stack integrada para um cliente, cobrindo o fluxo completo de atendimento e gestão:

### Módulos do MVP

| Módulo | Ferramenta | Entrega |
|---|---|---|
| **Atendimento omnichannel** | Chatwoot | Inbox central com WhatsApp, e-mail e chat |
| **Automação de fluxos** | Activepieces | Workflows conectando eventos entre ferramentas |
| **IA assistiva** | Dify | Classificação de mensagens, respostas sugeridas, resumo de conversas |
| **CRM e gestão** | ERPNext | Registro de leads, contatos, pipeline de vendas |
| **Marketing básico** | Mautic | Disparo de e-mails de nutrição e acompanhamento |
| **Infraestrutura** | Docker / CapRover | Ambiente auto-hospedado com deploy automatizado |

### O que está fora do MVP

- Agentes de IA autônomos sem supervisão
- App mobile próprio
- Marketplace de integrações
- Painel unificado customizado
- Módulo financeiro completo do ERPNext
- Analytics avançado com BI

---

## Casos de uso

### Caso 1 — Clínica médica
Paciente envia mensagem no WhatsApp perguntando horários. O Chatwoot recebe, o Dify classifica como "agendamento" e sugere resposta. O Activepieces registra o lead no ERPNext. O Mautic dispara lembrete de consulta após 24h.

### Caso 2 — Imobiliária
Visitante do site inicia chat perguntando sobre imóvel. O atendimento cai no Chatwoot, a IA responde com informações iniciais. O corretor assume quando necessário. O ERPNext registra o interesse e o Mautic nutre com novos imóveis.

### Caso 3 — Escritório de contabilidade
Cliente envia e-mail com dúvida fiscal. O Chatwoot categoriza, a IA busca resposta na base de conhecimento, o Activepieces abre um ticket no ERPNext e o contador responde com contexto completo.

---

## Roadmap

### Etapa 1 — Validação (agora)
- Oferta definida
- Landing page
- Demonstração funcional da stack
- Primeiro cliente piloto

### Etapa 2 — Operação (3 meses)
- Fechar 3 a 5 clientes
- Padronizar implantação e documentação
- Ajustar fluxos com base em feedback real
- Definir SLA e suporte

### Etapa 3 — Produtização (6 meses)
- Template de implantação replicável
- Documentação de uso para o cliente
- Pacotes de automação pré-construídos por segmento
- Base de conhecimento e autoatendimento

### Etapa 4 — Software próprio (12 meses)
- Identificar o que se repete em todos os clientes
- Construir módulo proprietário leve sobre a stack
- Testar modelo SaaS com clientes existentes

### Etapa 5 — Escala (18+ meses)
- Produto SaaS próprio
- Automação de onboarding
- Expansão de canais e segmentos
- Equipe mínima para suporte e operação

---

## Critérios de sucesso

- Cliente usando ativamente após 30 dias da implantação
- Redução de tempo de resposta no atendimento
- Lead registrado e nutrido automaticamente
- Cliente renova suporte mensal por 3+ meses
- NPS de implantação ≥ 8

---

## Melhorias futuras (pós-MVP)

- Agentes de IA autônomos por função (SDR, suporte, CS)
- Painel unificado com métricas consolidadas
- Integração com ERPs de mercado (Bling, Tiny, Omie)
- Chatwoot com canais adicionais (Telegram, Messenger, Instagram)
- Mautic com jornadas multicanal avançadas
- Módulo de relatórios inteligentes com IA

---

## Ferramentas usadas

| Ferramenta | Função no produto |
|---|---|
| Chatwoot | Núcleo de atendimento |
| Dify | Inteligência artificial e agentes |
| Activepieces | Orquestração de fluxos |
| ERPNext | Dados de cliente e gestão |
| Mautic | Automação de marketing |
| Docker / CapRover | Entrega e infraestrutura |

---

## Fluxo de trabalho

1. Levantamento de necessidades com cliente
2. Configuração da stack no ambiente do cliente
3. Criação de fluxos de atendimento e automação
4. Treinamento da equipe do cliente
5. Entrega de documentação de uso
6. Acompanhamento e ajustes nos primeiros 30 dias

---

## Responsável

Fundador / Produto (valida com cada cliente e ajusta o roadmap conforme aprendizado).

---

## Métricas

- Número de clientes ativos
- Taxa de adoção (uso após 30 dias)
- Tempo médio de implantação
- Funcionalidades mais usadas por cliente
- Funcionalidades solicitadas e não entregues
- Receita por cliente (ARPU)

---

## Riscos

- MVP muito enxuto e cliente achar incompleto
- Cliente pedir customizações fora do escopo
- Dependência de atualizações das ferramentas open source
- Complexidade de suportar múltiplos segmentos ao mesmo tempo

---

## Checklist de execução

- [ ] Definir MVP claro com módulos e entregas
- [ ] Documentar o que está fora do MVP
- [ ] Mapear casos de uso por segmento
- [ ] Criar roadmap com prazos estimados
- [ ] Definir critérios de sucesso para cada etapa
- [ ] Validar cada funcionalidade com cliente real
- [ ] Revisar prioridades a cada 3 meses
- [ ] Manter lista de melhorias futuras atualizada
