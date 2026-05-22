# Documento de Infraestrutura — AtlasOps AI

## Objetivo da área

Garantir que todo o ambiente técnico da AtlasOps AI funcione de forma estável, segura e replicável. Este documento é o mapa técnico da operação: desde a VPS até o deploy e monitoramento.

---

## O que faz

Provisiona e mantém servidores, configura Docker Compose para cada ferramenta, gerencia domínios e SSL, automatiza deploys via GitHub Actions, executa backups diários e monitora a saúde do ambiente.

## O que não faz

- Não provisiona infraestrutura física
- Não gerencia rede corporativa ou firewall físico
- Não hospeda dados sensíveis sem criptografia
- Não mantém ambiente de produção sem backup configurado

---

## Ambiente mínimo

| Componente | Especificação |
|---|---|
| **VPS** | 1 servidor (4GB RAM, 2 vCPUs, 80GB SSD mínimo) |
| **SO** | Ubuntu 22.04 LTS |
| **Container** | Docker + Docker Compose |
| **Domínio** | 1 domínio com subdomínios para cada serviço |
| **SSL** | Certbot + Let's Encrypt (renovação automática) |
| **Deploy** | GitHub + GitHub Actions |
| **Backup** | Diário automático para storage externo |
| **Logs** | Centralizados via Docker ou serviço externo |

---

## Stack de serviços

| Serviço | Subdomínio | Porta | Container |
|---|---|---|---|
| Chatwoot | chat.dominio.com | 3000 | chatwoot/chatwoot |
| Dify | dify.dominio.com | 3001 | langgenius/dify |
| Activepieces | activepieces.dominio.com | 3002 | activepieces/activepieces |
| ERPNext | erp.dominio.com | 3003 | frappe/erpnext |
| Mautic | mautic.dominio.com | 3004 | mautic/mautic |
| CapRover/Coolify | captain.dominio.com | 3005 | painel de gerenciamento |

---

## Deploy

### Fluxo de deploy (GitHub Actions)

1. Código/config é alterado e commitado no GitHub
2. GitHub Actions é acionado
3. Workflow faz ssh na VPS
4. Pull das imagens Docker atualizadas
5. Docker Compose recria containers com zero downtime
6. Health check verifica se serviços subiram
7. Notificação enviada ao operador (sucesso ou falha)

### Estrutura de branches

| Branch | Ambiente |
|---|---|
| `main` | Produção |
| `staging` | Homologação/testes |

---

## Backup

### O que é backupado
- Banco de dados de cada serviço (PostgreSQL, MySQL, MariaDB)
- Arquivos de upload (Chatwoot, Dify, Mautic)
- Configurações do Docker Compose

### Frequência
- Backup completo: diário (00:00 UTC)
- Retenção: 7 dias (diário), 4 semanas (semanal)

### Destino
- Storage externo (Backblaze B2, S3 ou equivalente)
- Criptografia em trânsito e em repouso

### Restauração
- Procedimento documentado para cada serviço
- Teste de restauração a cada 30 dias

---

## Monitoramento

### Health checks
- Cada serviço tem endpoint de saúde verificado a cada 5 minutos
- Falha em 3 tentativas consecutivas → notificação ao operador

### Alertas
| Evento | Canal de notificação |
|---|---|
| Serviço fora do ar | WhatsApp + e-mail |
| Disco acima de 80% | WhatsApp |
| Backup falhou | E-mail |
| SSL próximo a expirar (30 dias) | E-mail |

### Logs
- Logs dos containers centralizados
- Retenção: 30 dias
- Acesso via comando `docker logs` ou serviço externo

---

## Ambiente de crescimento

| Componente | Adição futura |
|---|---|
| Produção separada de teste | VPS adicional para staging |
| Banco dedicado | Banco gerenciado separado dos containers |
| Observabilidade | Prometheus + Grafana |
| Filas | Redis ou RabbitMQ para processamento assíncrono |
| Storage externo | Volume NFS ou S3 para arquivos |
| Monitoramento de uptime | UptimeRobot ou类似 |

---

## Ferramentas usadas

| Ferramenta | Função |
|---|---|
| Docker Compose | Orquestração dos containers |
| GitHub Actions | CI/CD automatizado |
| CapRover / Coolify | Painel de gerenciamento de deploy |
| Certbot + Let's Encrypt | SSL gratuito e automático |
| Backblaze B2 / S3 | Storage externo para backups |
| UptimeRobot | Monitoramento de uptime (futuro) |

---

## Fluxo de trabalho

1. Alteração é commitada no GitHub
2. GitHub Actions executa deploy automático
3. Containers são recriados com nova configuração
4. Health check valida ambiente
5. Backup diário executa automaticamente
6. Monitoramento contínuo verifica saúde dos serviços
7. Falhas geram alertas e intervenção do operador

---

## Responsável

Fundador / Infraestrutura (configura e mantém todo o ambiente).

---

## Métricas

- Uptime dos serviços (%)
- Tempo médio de deploy
- Tamanho dos backups
- Tempo de restauração
- Uso de disco e RAM
- Número de incidentes por mês

---

## Riscos

- VPS única = ponto único de falha
- Backup não testado periodicamente
- Certificado SSL expirar sem renovação
- Atualização de container quebrar compatibilidade
- Custo de VPS crescer antes da receita acompanhar
- Ataque DDoS ou invasão sem proteção configurada

---

## Checklist de execução

- [ ] Provisionar VPS com SO e Docker instalados
- [ ] Configurar domínio e subdomínios para cada serviço
- [ ] Instalar e configurar SSL (Let's Encrypt + renovação automática)
- [ ] Subir Docker Compose com todos os serviços
- [ ] Configurar GitHub Actions para deploy automatizado
- [ ] Configurar backup diário com retenção definida
- [ ] Testar restauração de backup
- [ ] Configurar monitoramento e alertas
- [ ] Documentar procedimentos de recuperação
- [ ] Revisar segurança (firewall, senhas, acesso SSH)
