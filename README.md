# AtlasOps AI

Automação operacional e atendimento com IA para pequenos e médios negócios.

---

## Sobre a empresa

A AtlasOps AI integra atendimento omnichannel, automação de processos, CRM, marketing e gestão interna usando uma stack open source auto-hospedada. O foco é oferecer baixo custo, implantação rápida e controle total sobre os dados.

---

## Missão

Ajudar empresas a atender melhor, vender mais e operar com menos trabalho manual, usando automação e agentes de IA em infraestrutura própria.

## Visão

Ser uma microempresa que começa simples, com operação enxuta, e evolui para uma plataforma SaaS B2B modular e escalável.

---

## Público-alvo

- Clínicas e consultórios
- Imobiliárias
- Escritórios de contabilidade
- Escolas e cursos
- Agências de marketing
- Prestadores de serviço B2B
- Pequenas empresas com alto volume de atendimento

---

## Serviços

### Principal
Implantação de automação de atendimento e operação com IA, incluindo:
- Central de atendimento omnichannel
- Automação de respostas e triagem
- Registro e nutrição de leads
- Integração com operação interna
- Relatórios e acompanhamento

### Complementares
- Configuração de canais
- Treinamento da equipe
- Documentação de uso
- Manutenção mensal
- Otimização de fluxos
- Suporte técnico

---

## Stack tecnológica

| Componente | Função |
|---|---|
| **Chatwoot** | Atendimento omnichannel (inbox central, automações de conversa) |
| **Dify** | IA e agentes (classificação, resposta assistida, fluxos LLM) |
| **Activepieces** | Automação (workflows e integração entre sistemas) |
| **ERPNext** | Gestão interna (CRM, financeiro, projetos, vendas) |
| **Mautic** | Marketing automation (nutrição, campanhas, jornadas de leads) |
| **CapRover / Coolify** | Infraestrutura e deploy self-hosted com Docker |

---

## Fluxo de operação

1. Lead entra por WhatsApp, e-mail ou chat
2. Atendimento cai no Chatwoot
3. Workflow envia dados para automação
4. IA classifica, responde ou resume
5. ERPNext registra lead e status
6. Mautic dispara nutrição quando necessário
7. Time acompanha por painel e relatórios

---

## Planos comerciais

| Serviço | Preço sugerido |
|---|---|
| Diagnóstico inicial | R$ 0 a R$ 150 |
| Implantação básica | R$ 500 a R$ 2.000 |
| Suporte mensal | R$ 150 a R$ 800 |
| Evoluções sob demanda | Sob orçamento |

### Plano 1 — Implantação
Diagnóstico, configuração inicial, fluxos principais, treinamento básico, entrega documentada.

### Plano 2 — Suporte mensal
Manutenção de fluxos, correções, ajustes leves, monitoramento básico.

### Plano 3 — Evolução
Novos canais, automações, agentes e integrações com ERP/CRM/marketing.

---

## Estrutura de áreas

```
Fundador / Diretor Geral
├── Comercial           — Prospecção, diagnóstico, proposta, fechamento
├── Operações           — Onboarding, implantação, suporte, manutenção
├── Produto             — MVP, roadmap, UX/fluxos, validação com cliente
├── Automação & IA      — Workflows, agentes, integrações, regras de decisão
├── Atendimento         — Inbox, respostas, SLA, escalonamento humano
├── Marketing           — Captação de leads, nutrição, campanhas, conteúdo
└── Infraestrutura      — VPS/Docker, GitHub/deploy, backup, monitoramento
```

---

## Documentação empresarial

Toda a documentação da empresa está organizada na pasta `documentacao-empresarial/`, com 10 áreas documentadas:

| Pasta | Conteúdo |
|---|---|
| `documentacao-empresarial/01-institucional/` | Nome, missão, visão, valores, problema, público-alvo, proposta de valor, diferenciais, modelo de negócio |
| `documentacao-empresarial/02-comercial/` | Cliente ideal, oferta, planos, preços, ciclo de vendas, objeções, políticas |
| `documentacao-empresarial/03-produto/` | MVP, módulos, roadmap, casos de uso, critérios de sucesso, melhorias futuras |
| `documentacao-empresarial/04-atendimento/` | Canais, horários, tempo de resposta, escalonamento, base de respostas, urgência |
| `documentacao-empresarial/05-automacao/` | Gatilhos, condições, ações, fallbacks, logs, dependências, erros esperados |
| `documentacao-empresarial/06-ia-agentes/` | Agentes SDR, suporte, operacional, financeiro, CS — objetivo, entrada, saída, ferramentas, limites |
| `documentacao-empresarial/07-marketing/` | Nicho, canais de aquisição, conteúdo, campanhas, nutrição, lead scoring |
| `documentacao-empresarial/08-infraestrutura/` | VPS, Docker, banco, backups, domínio, SSL, CI/CD, logs, monitoramento |
| `documentacao-empresarial/09-financeiro/` | Custos, receitas, margem, ponto de equilíbrio, previsões |
| `documentacao-empresarial/10-sla-suporte/` | Oferta de suporte, SLAs, horários, canais, planos básico e premium |

Cada documento segue o padrão: **objetivo → o que faz → o que não faz → ferramentas → fluxo → responsável → métricas → riscos → checklist**.

---

## Roadmap

1. **Etapa 1** — Criar oferta, landing page e demonstração funcional
2. **Etapa 2** — Fechar primeiros clientes e ajustar processo
3. **Etapa 3** — Padronizar instalação e suporte
4. **Etapa 4** — Transformar o que se repete em software próprio
5. **Etapa 5** — Escalar com produto e automação mais madura

---

## Política operacional

**Princípios:**
- Começar simples
- Automatizar só o que economiza tempo
- Documentar tudo
- Evitar dependência de plataforma fechada
- Manter o cliente no centro

**Regra de escalabilidade:**
Só adicionar algo novo quando houver demanda real, retorno claro e capacidade de manter.

---

## Licenças

Priorizar licenças permissivas (MIT, Apache 2.0, BSD). Evitar dependência crítica de AGPL, GPLv3 ou Fair-code no core do produto.

---

## Infraestrutura mínima

- 1 VPS com Docker Compose
- GitHub + GitHub Actions para deploy
- Backup diário
- Logs centralizados

---

## Suporte

**Canais:** e-mail, WhatsApp, Chatwoot, formulário interno, base de conhecimento

**Horário:** Segunda a sexta, horário comercial reduzido

**Tipos:** Dúvidas de uso, correções, ajustes leves, monitoramento, melhorias contratadas

---

*Documentação criada como se a empresa já fosse maior — para forçar organização, clareza e escala futura.*
