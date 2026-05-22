<div align="center">
  <h1>AtlasOps AI</h1>
  <p><strong>Automação operacional e atendimento com IA para pequenos e médios negócios</strong></p>

  ![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
  ![Stack](https://img.shields.io/badge/stack-open%20source-blue)
  ![Licenças](https://img.shields.io/badge/licen%C3%A7as-MIT%20|%20Apache%202.0-green)
  ![Feito com](https://img.shields.io/badge/feito%20com-Docker-2496ED?logo=docker)
</div>

---

## Sobre a empresa

A **AtlasOps AI** integra atendimento omnichannel, automação de processos, CRM, marketing e gestão interna usando uma **stack open source auto-hospedada**. O foco é oferecer baixo custo, implantação rápida e controle total sobre os dados.

> "Automação de atendimento e operação com IA em infraestrutura própria, com custo de VPS e stack open source — sem mensalidades de SaaS proprietário."

---

## Missão, Visão e Valores

<table>
  <tr>
    <td width="33%" align="center"><strong>Missão</strong></td>
    <td width="33%" align="center"><strong>Visão</strong></td>
    <td width="33%" align="center"><strong>Valores</strong></td>
  </tr>
  <tr>
    <td>Ajudar empresas a atender melhor, vender mais e operar com menos trabalho manual, usando automação e agentes de IA em infraestrutura própria.</td>
    <td>Ser uma microempresa que começa simples, com operação enxuta, e evolui para uma plataforma SaaS B2B modular e escalável.</td>
    <td>Simplicidade | Controle dos dados | Automação inteligente | Documentação como produto | Crescimento sustentável</td>
  </tr>
</table>

---

## Público-alvo

<div align="center">
  <table>
    <tr>
      <td align="center">Clinicas e consultorios</td>
      <td align="center">Imobiliarias</td>
      <td align="center">Escritorios de contabilidade</td>
    </tr>
    <tr>
      <td align="center">Escolas e cursos</td>
      <td align="center">Agencias de marketing</td>
      <td align="center">Prestadores de servico B2B</td>
    </tr>
  </table>
</div>

Pequenas empresas com **alto volume de atendimento** que precisam organizar canais, automatizar respostas e nao perder leads.

---

## Servicos

### Principal
Implantacao de automacao de atendimento e operacao com IA, incluindo:
- Central de atendimento omnichannel
- Automacao de respostas e triagem
- Registro e nutricao de leads
- Integracao com operacao interna
- Relatorios e acompanhamento

### Complementares
Configuracao de canais | Treinamento da equipe | Documentacao de uso | Manutencao mensal | Otimizacao de fluxos | Suporte tecnico

---

## Stack tecnologica

<div align="center">

| Componente | Funcao | Entrega ao cliente |
|---|---|---|
| **Chatwoot** | Atendimento omnichannel | Inbox central, atendimento humano e automacoes de conversa |
| **Dify** | IA e agentes | Classificacao, resposta assistida, fluxos de IA e apps LLM |
| **Activepieces** | Automacao | Integra eventos entre sistemas e executa workflows |
| **ERPNext** | Gestao interna | CRM, financeiro, projetos, vendas, estoque e processos |
| **Mautic** | Marketing automation | Nutricao, campanhas e jornadas de leads |
| **CapRover / Coolify** | Infra e deploy | Hospedagem self-hosted com Docker |

</div>

---

## Fluxo de operacao

```mermaid
graph LR
    A[Lead: WhatsApp / Email / Chat] --> B[Chatwoot]
    B --> C[Activepieces]
    C --> D[Dify - IA]
    D --> E[ERPNext]
    E --> F[Mautic]
    F --> G[Painel e Relatorios]
```

1. Lead entra por **WhatsApp**, **e-mail** ou **chat**
2. Atendimento cai no **Chatwoot**
3. **Workflow** (Activepieces) envia dados para automacao
4. **IA** (Dify) classifica, responde ou resume
5. **ERPNext** registra lead e status
6. **Mautic** dispara nutricao quando necessario
7. Time acompanha por **painel e relatorios**

---

## Planos comerciais

<div align="center">

| Servico | Preco sugerido |
|---|---|
| Diagnostico inicial | R$ 0 a R$ 150 |
| Implantacao basica | R$ 500 a R$ 2.000 |
| Suporte mensal | R$ 150 a R$ 800 |
| Evolucoes sob demanda | Sob orcamento |

</div>

<details>
  <summary><strong>Plano 1 — Implantacao</strong></summary>
  Diagnostico, configuracao inicial, fluxos principais, treinamento basico, entrega documentada.
</details>

<details>
  <summary><strong>Plano 2 — Suporte mensal</strong></summary>
  Manutencao de fluxos, correcoes, ajustes leves, monitoramento basico.
</details>

<details>
  <summary><strong>Plano 3 — Evolucao</strong></summary>
  Novos canais, automacoes, agentes e integracoes com ERP/CRM/marketing.
</details>

---

## Estrutura de areas

```
Fundador / Diretor Geral
├── Comercial           — Prospeccao, diagnostico, proposta, fechamento
├── Operacoes           — Onboarding, implantacao, suporte, manutencao
├── Produto             — MVP, roadmap, UX/fluxos, validacao com cliente
├── Automacao & IA      — Workflows, agentes, integracoes, regras de decisao
├── Atendimento         — Inbox, respostas, SLA, escalonamento humano
├── Marketing           — Captacao de leads, nutricao, campanhas, conteudo
└── Infraestrutura      — VPS/Docker, GitHub/deploy, backup, monitoramento
```

---

## Documentacao empresarial

Toda a documentacao da empresa esta organizada na pasta **`documentacao-empresarial/`**, com **10 areas documentadas**. Cada documento segue o padrao: `objetivo > o que faz > o que nao faz > ferramentas > fluxo > responsavel > metricas > riscos > checklist`.

<div align="center">

| Pasta | Conteudo |
|---|---|
| `01-institucional/` | Nome, missao, visao, valores, problema, publico-alvo, proposta de valor, diferenciais, modelo de negocio |
| `02-comercial/` | Cliente ideal, oferta, planos, precos, ciclo de vendas, objeccoes, politicas |
| `03-produto/` | MVP, modulos, roadmap, casos de uso, criterios de sucesso, melhorias futuras |
| `04-atendimento/` | Canais, horarios, tempo de resposta, escalonamento, base de respostas, urgencia |
| `05-automacao/` | Gatilhos, condicoes, acoes, fallbacks, logs, dependencias, erros esperados |
| `06-ia-agentes/` | Agentes SDR, suporte, operacional, financeiro, CS |
| `07-marketing/` | Nicho, canais de aquisicao, conteudo, campanhas, nutricao, lead scoring |
| `08-infraestrutura/` | VPS, Docker, banco, backups, dominio, SSL, CI/CD, logs, monitoramento |
| `09-financeiro/` | Custos, receitas, margem, ponto de equilibrio, previsoes |
| `10-sla-suporte/` | Oferta de suporte, SLAs, horarios, canais, planos basico e premium |

</div>

---

## Site institucional

A landing page da AtlasOps AI esta em `landing-page/` e ja esta funcional com formulario de contato ativo.

| Item | Detalhe |
|---|---|
| **Tecnologia** | HTML + CSS + JS + API Node.js + SQLite |
| **Formulario** | Envia mensagens para `/api/contact` e armazena em banco |
| **Docker** | `docker compose up -d` na raiz do projeto sobe o site completo |
| **Documentacao** | [`landing-page/LEIAME.md`](landing-page/LEIAME.md) |
| **Porta** | `3001` |

### Para rodar

```bash
docker compose up -d
```

Acessar `http://localhost:3001`. As mensagens do formulario ficam salvas no volume `atlasops-data` e podem ser consultadas em `/api/messages`.

---

## Roadmap

| Etapa | Descricao | Status |
|---|---|---|
| **Etapa 1** | Criar oferta, landing page e demonstracao funcional | Concluido |
| **Etapa 2** | Fechar primeiros clientes e ajustar processo | Pendente |
| **Etapa 3** | Padronizar instalacao e suporte | Pendente |
| **Etapa 4** | Transformar o que se repete em software proprio | Pendente |
| **Etapa 5** | Escalar com produto e automacao mais madura | Pendente |

---

## Politica operacional

### Principios
- **Comecar simples** — solucoes enxutas que resolvem o problema real sem excessos
- **Automatizar so o que economiza tempo** — cada automacao deve ter retorno claro
- **Documentar tudo** — a documentacao e parte do produto
- **Evitar dependencia de plataforma fechada** — controle dos dados e liberdade tecnica
- **Manter o cliente no centro** — toda decisao parte da necessidade real do cliente

### Regra de escalabilidade
So adicionar algo novo quando houver: **demanda real**, **retorno claro** e **capacidade de manter**.

---

## Licencas

<div align="center">

| Seguras para SaaS | Exigem atencao |
|---|---|
| MIT | GPLv3 |
| Apache 2.0 | AGPL |
| BSD | Fair-code / BSL |

</div>

Evitar dependencia de licenca restritiva no coracao do produto.

---

## Infraestrutura minima

- **1 VPS** com Docker Compose
- **GitHub** + **GitHub Actions** para deploy
- **Backup diario** para storage externo
- **Logs centralizados**

---

## Suporte

| Item | Detalhe |
|---|---|
| **Canais** | E-mail, WhatsApp, Chatwoot, formulario interno, base de conhecimento |
| **Horario** | Segunda a sexta, horario comercial reduzido |
| **Tipos** | Duvidas de uso, correcoes, ajustes leves, monitoramento, melhorias contratadas |

---

<div align="center">
  <p><em>Documentacao criada como se a empresa ja fosse maior — para forcar organizacao, clareza e escala futura.</em></p>
  <br>
  <p>
    <a href="documentacao-empresarial/01-institucional/documento.md">Institucional</a> |
    <a href="documentacao-empresarial/02-comercial/documento.md">Comercial</a> |
    <a href="documentacao-empresarial/03-produto/documento.md">Produto</a> |
    <a href="documentacao-empresarial/04-atendimento/documento.md">Atendimento</a> |
    <a href="documentacao-empresarial/05-automacao/documento.md">Automacao</a> |
    <a href="documentacao-empresarial/06-ia-agentes/documento.md">IA e Agentes</a> |
    <a href="documentacao-empresarial/07-marketing/documento.md">Marketing</a> |
    <a href="documentacao-empresarial/08-infraestrutura/documento.md">Infraestrutura</a> |
    <a href="documentacao-empresarial/09-financeiro/documento.md">Financeiro</a> |
    <a href="documentacao-empresarial/10-sla-suporte/documento.md">SLA e Suporte</a>
  </p>
</div>
