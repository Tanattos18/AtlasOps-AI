# Documento de Marketing — AtlasOps AI

## Objetivo da área

Atrair leads qualificados, nutrir relacionamento e converter contatos em clientes, usando automação de marketing com a stack open source e conteúdo direcionado aos segmentos-alvo.

---

## O que faz

Gera e qualifica leads, cria campanhas de nutrição, gerencia conteúdo, opera automações de marketing no Mautic e acompanha conversão em cada etapa do funil.

## O que não faz

- Não faz anúncio pago sem definição de métricas e ROI
- Não dispara e-mails sem permissão do contato
- Não terceiriza criação de conteúdo no início
- Não faz marketing de massa sem segmentação

---

## Nicho

Pequenos e médios negócios com alto volume de atendimento que precisam de automação acessível — clínicas, imobiliárias, contabilidade, escolas, agências e prestadores B2B.

## Canais de aquisição

| Canal | Estratégia |
|---|---|
| **LinkedIn** | Conteúdo sobre automação, posts comparativos (open source vs SaaS caro), cases |
| **WhatsApp** | Grupo de discussão sobre automação para PMEs, indicação boca a boca |
| **Indicação** | Clientes satisfeitos indicarem para outros negócios |
| **Conteúdo orgânico** | Blog ou LinkedIn explicando como automatizar processos com stack open source |
| **Parcerias** | Agências de marketing ou desenvolvimento que precisam de automação para clientes |

---

## Conteúdo

### Formatos
- Posts no LinkedIn explicando conceitos de automação
- Mini-guia prático ("Como automatizar o atendimento do seu negócio em 7 dias")
- Comparativos (Chatwoot vs. plataformas pagas)
- Case studies (mesmo que anônimos no início)

### Temas
- Automação de atendimento para PMEs
- Stack open source vs. SaaS proprietário
- Redução de custo com infraestrutura própria
- Integração entre Chatwoot, ERP e automação
- Como não perder leads no WhatsApp

---

## Campanhas

### Campanha de Nutrição — Lead Inbound

| Etapa | Ação | Ferramenta |
|---|---|---|
| Lead baixa | E-mail de boas-vindas com oferta de diagnóstico gratuito | Mautic |
| 3 dias | E-mail com case de automação | Mautic |
| 7 dias | E-mail com guia prático + CTA para agendar diagnóstico | Mautic |
| 14 dias | E-mail de quebra de objeção ("É caro?") | Mautic |
| 30 dias | E-mail de reengajamento se não converteu | Mautic |
| Lead qualificado | Notificação para operador entrar em contato | Activepieces |

### Campanha de Reativação — Lead Perdido

| Etapa | Ação | Ferramenta |
|---|---|---|
| 30 dias sem contato | E-mail "Ainda está interessado?" | Mautic |
| 60 dias sem contato | E-mail com novo case ou novidade | Mautic |
| 90 dias | E-mail de última tentativa | Mautic |
| Sem resposta | Lead arquivado | ERPNext |

---

## Oferta de entrada

**Diagnóstico gratuito de automação** — levantamento dos canais de atendimento, volume de mensagens e processos manuais do negócio, com relatório de oportunidades.

## Lead scoring

| Critério | Pontos |
|---|---|
| Segmento-alvo (clínica, imobiliária, etc.) | +20 |
| Respondeu e-mail de nutrição | +10 |
| Acessou link de diagnóstico | +15 |
| Solicitou diagnóstico | +30 |
| Empresa com mais de 5 funcionários | +10 |
| Já usa alguma ferramenta paga | +5 |

**Lead qualificado:** ≥ 50 pontos

---

## Conversão

1. Lead qualificado → operador entra em contato via WhatsApp
2. Diagnóstico é agendado e realizado
3. Proposta enviada com base no diagnóstico
4. Acompanhamento até fechamento
5. Lead convertido migra para cliente no ERPNext

---

## Ferramentas usadas

| Ferramenta | Função no marketing |
|---|---|
| Mautic | Automação de marketing, campanhas, nutrição, lead scoring |
| ERPNext | CRM, segmentação de leads, pipeline |
| Activepieces | Integração Mautic → notificação ao operador |
| Chatwoot | Atendimento de leads que chegam por canais |
| LinkedIn | Presença orgânica e conteúdo |

---

## Fluxo de trabalho

1. Lead chega por formulário, indicação ou WhatsApp
2. Registrado no ERPNext como lead
3. Se e-mail disponível → Mautic adiciona à campanha de nutrição
4. Lead pontua conforme interações (lead scoring)
5. Quando qualificado → Activepieces notifica operador
6. Operador entra em contato e agenda diagnóstico

---

## Responsável

Fundador / Marketing (cria conteúdo, opera campanhas e acompanha métricas).

---

## Métricas

- Leads captados por mês (por canal)
- Taxa de abertura de e-mail
- Taxa de clique nas campanhas
- Leads qualificados (%)
- Custo por lead (CPL) — mesmo que seja só tempo investido
- Taxa de conversão lead → cliente
- Tempo médio lead → fechamento

---

## Riscos

- Depender apenas de indicação e não gerar leads suficientes
- Conteúdo não encontrar audiência no LinkedIn
- Campanha de nutrição ser vista como spam
- Lead qualificado não ser contactado rápido e esfriar
- Falta de tempo para criar conteúdo consistente

---

## Checklist de execução

- [ ] Definir nicho e canais de aquisição
- [ ] Criar perfil no LinkedIn com posicionamento claro
- [ ] Estruturar campanha de nutrição no Mautic
- [ ] Configurar lead scoring
- [ ] Criar oferta de entrada (diagnóstico gratuito)
- [ ] Definir templates de e-mail para cada etapa
- [ ] Integrar Mautic com ERPNext e Activepieces
- [ ] Estabelecer rotina de conteúdo (1 post/semana)
- [ ] Revisar métricas semanalmente e ajustar campanhas
