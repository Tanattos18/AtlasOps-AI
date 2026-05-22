# Documento Financeiro — AtlasOps AI

## Objetivo da área

Controlar custos, receitas, margens e projeções financeiras da empresa. Garantir que a operação seja sustentável desde o início, com visibilidade clara de quanto entra, quanto sai e onde melhorar.

---

## O que faz

Registra e acompanha todos os custos fixos e variáveis, controla receitas de implantação e recorrência, calcula margens, projeta cenários e mantém o ponto de equilíbrio atualizado.

## O que não faz

- Não faz contabilidade fiscal completa (início simples, depois contador)
- Não emite nota fiscal sem registro MEI adequado
- Não faz investimento sem retorno claro projetado
- Não acumula dívidas sem plano de pagamento

---

## Custos iniciais

| Item | Custo mensal estimado | Observação |
|---|---|---|
| **Domínio** | R$ 30 a R$ 60 | Anual, rateado por mês |
| **VPS** | R$ 40 a R$ 100 | Conforme plano e provedor |
| **Backups (storage)** | R$ 5 a R$ 20 | Backblaze B2 ou similar |
| **Ferramentas de e-mail** | R$ 0 a R$ 30 | SMTP transacional se necessário |
| **WhatsApp (API)** | R$ 0 a R$ 50 | Depende do provedor |
| **Total estimado** | **R$ 75 a R$ 260/mês** | |

## Custos que deve evitar no início

- Equipe fixa
- Múltiplas VPS
- IA com uso intenso de GPU
- Ferramentas pagas desnecessárias
- Desenvolvimento de módulos sob medida
- Assinaturas de SaaS que a stack open source substitui

---

## Receitas

### Receita de implantação (única)

| Serviço | Preço sugerido |
|---|---|
| Diagnóstico inicial | R$ 0 a R$ 150 |
| Implantação básica | R$ 500 a R$ 2.000 |

### Receita recorrente (mensal)

| Serviço | Preço sugerido |
|---|---|
| Suporte mensal | R$ 150 a R$ 800 |
| Evoluções sob demanda | Sob orçamento |

---

## Margem estimada

| Cenário | Receita/mês | Custo/mês | Margem bruta |
|---|---|---|---|
| 1 cliente (implantação + suporte R$ 200) | R$ 200 | R$ 150 | ~25% |
| 3 clientes (suporte R$ 200 cada) | R$ 600 | R$ 200 | ~67% |
| 5 clientes (suporte R$ 300 cada) | R$ 1.500 | R$ 250 | ~83% |
| 10 clientes (suporte R$ 400 cada) | R$ 4.000 | R$ 400 | ~90% |

## Ponto de equilíbrio (break-even)

Com custo mensal estimado de R$ 150 a R$ 260:
- **2 clientes de suporte mensal** (R$ 150 cada) já cobrem os custos
- A partir do 3º cliente, a operação começa a gerar lucro

---

## Previsões

### Cenário conservador (primeiros 6 meses)

| Mês | Clientes novos | Receita implantação | Receita recorrente | Receita total |
|---|---|---|---|---|
| 1 | 1 | R$ 1.000 | R$ 0 | R$ 1.000 |
| 2 | 1 | R$ 1.000 | R$ 200 | R$ 1.200 |
| 3 | 1 | R$ 1.000 | R$ 400 | R$ 1.400 |
| 4 | 1 | R$ 1.000 | R$ 600 | R$ 1.600 |
| 5 | 1 | R$ 1.000 | R$ 800 | R$ 1.800 |
| 6 | 1 | R$ 1.000 | R$ 1.000 | R$ 2.000 |

### Cenário moderado (primeiros 6 meses)

| Mês | Clientes novos | Receita implantação | Receita recorrente | Receita total |
|---|---|---|---|---|
| 1 | 2 | R$ 2.000 | R$ 0 | R$ 2.000 |
| 2 | 2 | R$ 2.000 | R$ 400 | R$ 2.400 |
| 3 | 2 | R$ 2.000 | R$ 800 | R$ 2.800 |
| 4 | 2 | R$ 2.000 | R$ 1.200 | R$ 3.200 |
| 5 | 2 | R$ 2.000 | R$ 1.600 | R$ 3.600 |
| 6 | 2 | R$ 2.000 | R$ 2.000 | R$ 4.000 |

---

## Fluxo de trabalho

1. Toda despesa é registrada no ERPNext (módulo financeiro)
2. Toda receita é registrada no momento da cobrança
3. Ao final do mês, custos e receitas são reconciliados
4. Margem e ponto de equilíbrio são recalculados
5. Projeção é atualizada com base nos dados reais

---

## Ferramentas usadas

| Ferramenta | Função financeira |
|---|---|
| ERPNext | Módulo financeiro, contas a pagar/receber |
| Planilha (fase inicial) | Controle simples de fluxo de caixa |

---

## Responsável

Fundador / Financeiro (controla e projeta as finanças pessoalmente no início).

---

## Métricas

- Receita recorrente mensal (MRR)
- Receita total mensal
- Custo operacional mensal
- Margem bruta (%)
- Ponto de equilíbrio (em clientes)
- Ticket médio (implantação + suporte)
- Tempo médio de payback da implantação
- Clientes inadimplentes

---

## Riscos

- Subestimar custos de VPS e storage
- Cliente atrasar pagamento recorrente
- Depender apenas de receita de implantação (não recorrente)
- Precificar abaixo do necessário para cobrir custos
- Não separar finanças pessoais das da empresa

---

## Checklist de execução

- [ ] Abrir MEI para emissão de notas fiscais
- [ ] Separar conta bancária pessoal da empresarial
- [ ] Registrar todos os custos fixos e variáveis
- [ ] Definir preços com margem mínima de 50%
- [ ] Criar planilha de fluxo de caixa
- [ ] Configurar módulo financeiro no ERPNext
- [ ] Estabelecer política de cobrança (data de vencimento, multa, juros)
- [ ] Revisar finanças semanalmente
- [ ] Atualizar projeções mensalmente com dados reais
