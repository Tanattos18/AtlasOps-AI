# Setup do Projeto — AtlasOps AI

Checklist completo para tirar a empresa do papel, do registro ao primeiro cliente.

---

## Indice

0. [Projeto e Documentacao](#0-projeto-e-documentacao)
1. [Legal e Financeiro](#1-legal-e-financeiro)
2. [Infraestrutura](#2-infraestrutura)
3. [Dominio e SSL](#3-dominio-e-ssl)
4. [Instalacao da Stack](#4-instalacao-da-stack)
5. [Integracoes](#5-integracoes)
6. [Comercial e Marketing](#6-comercial-e-marketing)
7. [Primeiro Cliente](#7-primeiro-cliente)

---

## 0. Projeto e Documentacao

- [x] Criar repositorio no GitHub (Tanattos18/AtlasOps-AI)
- [x] Criar documentacao empresarial (10 areas)
- [x] Criar landing page com HTML/CSS/JS
- [x] Criar backend da API (Node.js + SQLite) para formulario de contato
- [x] Criar Dockerfile e docker-compose.yml
- [x] Criar documentacao do site (LEIAME.md)
- [x] Criar checklist de setup (este documento)

---

## 1. Legal e Financeiro

- [ ] Abrir MEI (Portal do Empreendedor)
- [ ] Escolher CNAE (consultoria em tecnologia da informacao ou suporte tecnico)
- [ ] Emitir nota fiscal (sistema gratuito do governo ou contratar contador)
- [ ] Abrir conta bancaria juridica (separar pessoal do empresarial)
- [ ] Definir precos finais (basear no documento comercial)
- [ ] Criar contrato de prestacao de servico simples

## 2. Infraestrutura

- [ ] Escolher provedor de VPS (Hetzner, Contabo, DigitalOcean, OVHcloud)
- [ ] Provisionar VPS (minimo 4GB RAM, 2 vCPUs, 80GB SSD)
- [ ] Instalar Docker e Docker Compose
- [ ] Configurar firewall basico (UFW)
- [ ] Configurar SSH com chave (sem senha)
- [ ] Criar usuario no servidor (nao usar root)
- [ ] Configurar timezone e hostname

## 3. Dominio e SSL

- [ ] Comprar dominio (Registro.br, HostGator, GoDaddy)
- [ ] Configurar DNS apontando para IP da VPS
- [ ] Criar subdominios para cada servico:
  - [ ] chat.dominio.com (Chatwoot)
  - [ ] dify.dominio.com (Dify)
  - [ ] activepieces.dominio.com (Activepieces)
  - [ ] erp.dominio.com (ERPNext)
  - [ ] mautic.dominio.com (Mautic)
  - [ ] captain.dominio.com (CapRover/Coolify)
- [ ] Instalar SSL com Let's Encrypt e Certbot
- [ ] Configurar renovacao automatica do SSL

## 4. Instalacao da Stack

### Chatwoot
- [ ] Baixar Docker Compose do Chatwoot
- [ ] Configurar .env (dominio, banco, chaves)
- [ ] Subir containers
- [ ] Configurar primeiro usuario admin
- [ ] Testar inbox (e-mail e chat)

### Dify
- [ ] Baixar Docker Compose do Dify
- [ ] Configurar .env (modelo LLM, chave API)
- [ ] Subir containers
- [ ] Configurar primeiro agente basico
- [ ] Testar classificacao de mensagem

### Activepieces
- [ ] Baixar Docker Compose do Activepieces
- [ ] Configurar .env (dominio, banco)
- [ ] Subir containers
- [ ] Criar primeiro workflow de teste
- [ ] Testar webhook de entrada

### ERPNext
- [ ] Baixar Docker Compose do ERPNext (Frappe bench ou imagem oficial)
- [ ] Configurar .env (dominio, banco, admin)
- [ ] Subir containers
- [ ] Configurar empresa e primeiro usuario
- [ ] Ativar modulos: CRM, Vendas, Projetos

### Mautic
- [ ] Baixar Docker Compose do Mautic
- [ ] Configurar .env (dominio, banco, email)
- [ ] Subir containers
- [ ] Criar primeira campanha de teste
- [ ] Configurar template de e-mail

## 5. Integracoes

- [ ] Configurar webhook do Chatwoot para Activepieces
- [ ] Conectar Dify ao Chatwoot (classificacao de mensagens)
- [ ] Conectar Activepieces ao ERPNext (criar lead)
- [ ] Conectar Activepieces ao Mautic (nutricao de lead)
- [ ] Configurar Activepieces para pesquisa de satisfacao
- [ ] Testar fluxo completo: lead -> Chatwoot -> Dify -> ERPNext -> Mautic

## 6. Comercial e Marketing

### Presenca digital
- [x] Criar landing page com formulario funcional
- [ ] Publicar landing page em dominio (VPS ou Vercel/Netlify)
- [ ] Criar perfil no LinkedIn da empresa
- [ ] Criar conta de e-mail profissional (contato@dominio.com)
- [ ] Configurar WhatsApp Business
- [ ] Criar primeiro post no LinkedIn sobre a empresa

### Material comercial
- [ ] Criar apresentacao da empresa (pitch deck)
- [ ] Criar formulario de diagnostico
- [ ] Criar modelo de proposta
- [ ] Criar contrato de prestacao de servico

## 7. Primeiro Cliente

- [ ] Definir cliente piloto ideal (conhecido ou indicacao)
- [ ] Oferecer implantacao com desconto ou gratuita em troca de case
- [ ] Executar diagnostico
- [ ] Implantar stack para o cliente piloto
- [ ] Documentar todo o processo
- [ ] Coletar depoimento e autorizacao para case
- [ ] Ajustar fluxos com base no aprendizado
- [ ] Definir precos definitivos apos primeiro piloto

---

## Proximo passo

Quando este setup estiver concluido, o proximo passo e executar o [checklist do documento comercial](../documentacao-empresarial/02-comercial/documento.md) e iniciar a prospeccao ativa.
