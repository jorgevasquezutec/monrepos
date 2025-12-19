# 🦙 Alpaca Mon Repos - Plataforma Integral de Atención al Cliente

**Solución empresarial completa** para gestión de sitio web, atención automatizada por WhatsApp y panel de agentes.

![Arquitectura](docs/architecture.png)

---

## 📋 Tabla de Contenidos

- [Descripción General](#-descripción-general)
- [Arquitectura del Sistema](#-arquitectura-del-sistema)
- [Componentes](#-componentes)
- [Tecnologías](#-tecnologías-utilizadas)
- [Requisitos](#-requisitos)
- [Instalación Rápida](#-instalación-rápida)
- [Flujo de Mensajes](#-flujo-de-mensajes)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Despliegue](#-despliegue)
- [Costos Estimados](#-costos-estimados)
- [Contacto](#-contacto)

---

## 🎯 Descripción General

Alpaca Mon Repos es una empresa peruana de textiles de alpaca premium fundada en 1962. Esta plataforma integra:

1. **Sitio Web Premium** - Landing page moderna con React + Vite
2. **Bot de WhatsApp con IA** - Atención 24/7 usando OpenAI GPT-4
3. **Panel de Agentes (Chatwoot)** - Para escalamiento a atención humana

### Características Principales

| Componente | Características |
|------------|-----------------|
| **Web** | React 18, TypeScript, Tailwind CSS, Radix UI, Internacionalización (ES/EN) |
| **Bot** | OpenAI Chat Completions, Historial por usuario, Typing indicator, Meta Cloud API v24.0 |
| **Chatwoot** | Docker, PostgreSQL, Redis, Panel multi-agente, Webhooks |

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    ARQUITECTURA ALPACA MON REPOS                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│    ┌──────────────────┐                                                     │
│    │   Visitante Web  │────────────► monrepos-web (Vercel)                 │
│    └──────────────────┘              React + Vite + Tailwind               │
│             │                               │                               │
│             │ Click WhatsApp               │                               │
│             ▼                               ▼                               │
│    ┌──────────────────┐         ┌─────────────────────┐                    │
│    │  Cliente WhatsApp│────────►│    Meta Cloud API   │                    │
│    └──────────────────┘         │  (WhatsApp Business)│                    │
│                                  └─────────────────────┘                    │
│                                           │                                  │
│                                           │ Webhook                          │
│                                           ▼                                  │
│                                  ┌─────────────────────┐                    │
│                                  │  monrepos-chatwoot  │                    │
│                                  │   (Docker local)    │◄──────────────┐   │
│                                  │  Puerto: 3001       │               │   │
│                                  └─────────────────────┘               │   │
│                                           │                             │   │
│                                           │ Webhook interno             │   │
│                                           ▼                             │   │
│                                  ┌─────────────────────┐               │   │
│                                  │ monrepos-whatsapp-  │               │   │
│                                  │       bot           │───────────────┘   │
│                                  │  (Node.js + OpenAI) │  Respuestas IA   │
│                                  │  Puerto: 3000       │                   │
│                                  └─────────────────────┘                   │
│                                           │                                  │
│                                           │ API                              │
│                                           ▼                                  │
│                                  ┌─────────────────────┐                    │
│                                  │      OpenAI API     │                    │
│                                  │    (gpt-4o-mini)    │                    │
│                                  └─────────────────────┘                    │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📦 Componentes

### 1. 🌐 `monrepos-web` - Sitio Web

**Descripción:** Landing page premium para promocionar productos de alpaca y captar leads.

**Stack:**
- React 18 + TypeScript
- Vite 6.3
- Tailwind CSS
- Radix UI (componentes)
- Lucide React (iconos)

**Características:**
- ✅ Diseño responsive y premium
- ✅ Internacionalización (Español/Inglés)
- ✅ Formulario de contacto con Web3Forms
- ✅ Botón flotante de WhatsApp
- ✅ Google Analytics integrado
- ✅ SEO optimizado
- ✅ Deploy en Vercel

**Comandos:**
```bash
cd monrepos-web
npm install
npm run dev      # Desarrollo (localhost:5173)
npm run build    # Build producción
npx vercel --prod  # Deploy a producción
```

**URL Producción:** https://monrepos-web.vercel.app

---

### 2. 🤖 `monrepos-whatsapp-bot` - Bot de WhatsApp

**Descripción:** Bot inteligente con IA para atención automatizada 24/7 vía WhatsApp.

**Stack:**
- Node.js 18+
- Express 5
- OpenAI API (Chat Completions)
- Meta WhatsApp Cloud API v24.0
- Mongoose (para futuro MongoDB)

**Características:**
- ✅ Respuestas con IA (GPT-4o-mini)
- ✅ Historial de conversación por usuario
- ✅ Typing indicator ("escribiendo...")
- ✅ Integración con Chatwoot
- ✅ Información de productos, ubicación, horarios
- ✅ Escalamiento a humano

**Comandos:**
```bash
cd monrepos-whatsapp-bot
npm install
npm run dev      # Desarrollo con nodemon
npm start        # Producción

# Con Makefile
make start       # Inicia servidor + ngrok
make url         # Ver URL pública
make stop        # Detener todo
```

**Puerto:** 3000  
**Webhook:** `/webhook/chatwoot`

**Variables de entorno principales:**
```env
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
META_PHONE_NUMBER_ID=...
META_ACCESS_TOKEN=...
CHATWOOT_URL=http://localhost:3001
CHATWOOT_API_KEY=...
CHATWOOT_ACCOUNT_ID=1
```

---

### 3. 🦜 `monrepos-chatwoot` - Panel de Agentes

**Descripción:** Plataforma de customer engagement para agentes humanos.

**Stack:**
- Docker Compose
- Chatwoot (Rails)
- PostgreSQL 15 + pgvector
- Redis 7
- Sidekiq

**Servicios Docker:**
| Servicio | Puerto | Descripción |
|----------|--------|-------------|
| chatwoot_web | 3001 | Panel web principal |
| chatwoot_worker | - | Procesador de jobs |
| postgres | 5432 | Base de datos |
| redis | 6379 | Cache y colas |
| adminer | 8081 | Admin de BD |

**Comandos:**
```bash
cd monrepos-chatwoot
cp .env.example .env   # Configurar variables
docker-compose up -d   # Iniciar servicios

# Primera vez:
docker exec -it chatwoot_web bundle exec rails db:chatwoot_prepare

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

**URL Local:** http://localhost:3001

---

### 4. 📚 `docs` - Documentación

Contiene guías detalladas del proyecto:
- `ANALISIS-PROYECTO.md` - Análisis inicial del proyecto
- `WHATSAPP-CHATBOT-GUIDE.md` - Guía completa del chatbot

---

## 🛠️ Tecnologías Utilizadas

### Frontend
| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 18.3 | UI Library |
| TypeScript | - | Type safety |
| Vite | 6.3.5 | Build tool |
| Tailwind CSS | * | Estilos |
| Radix UI | * | Componentes accesibles |
| Lucide React | 0.487 | Iconos |

### Backend (Bot)
| Tecnología | Versión | Uso |
|------------|---------|-----|
| Node.js | 18+ | Runtime |
| Express | 5.1 | Framework web |
| OpenAI | 6.9 | AI/LLM |
| Axios | 1.13 | HTTP client |
| Mongoose | 9.0 | ODM MongoDB |

### Infraestructura
| Tecnología | Versión | Uso |
|------------|---------|-----|
| Docker | - | Contenedores |
| PostgreSQL | 15 | Base de datos |
| Redis | 7 | Cache |
| Chatwoot | latest | Panel agentes |
| Vercel | - | Hosting web |
| ngrok | - | Túneles dev |

### APIs Externas
| API | Uso |
|-----|-----|
| OpenAI Chat Completions | Generación de respuestas IA |
| Meta WhatsApp Cloud API v24.0 | Mensajería WhatsApp |
| Web3Forms | Formulario de contacto |
| Google Analytics | Analítica web |

---

## 📋 Requisitos

### Sistema
- macOS / Linux / Windows WSL2
- Node.js 18+
- Docker Desktop (4GB RAM mínimo)
- Git

### Cuentas Necesarias
- **OpenAI** - API key con créditos
- **Meta/Facebook Business** - WhatsApp Cloud API
- **Vercel** (opcional) - Deploy del sitio web
- **ngrok** (desarrollo) - Túneles HTTPS

---

## 🚀 Instalación Rápida

### 1. Clonar el repositorio
```bash
git clone https://github.com/TU_USUARIO/monrepos.git
cd monrepos
```

### 2. Iniciar Chatwoot
```bash
cd monrepos-chatwoot
cp .env.example .env
# Editar .env con SECRET_KEY_BASE (usar: openssl rand -hex 64)
docker-compose up -d
docker exec -it chatwoot_web bundle exec rails db:chatwoot_prepare
```
Acceder: http://localhost:3001

### 3. Iniciar Bot de WhatsApp
```bash
cd monrepos-whatsapp-bot
cp .env.example .env
# Editar .env con credenciales de OpenAI, Meta y Chatwoot
npm install
npm run dev
```

En otra terminal:
```bash
ngrok http 3000
# Configurar URL en Meta Dashboard
```

### 4. Iniciar Web (desarrollo)
```bash
cd monrepos-web
npm install
npm run dev
```
Acceder: http://localhost:5173

---

## 🔄 Flujo de Mensajes

```
1. Cliente envía mensaje por WhatsApp
         │
         ▼
2. Meta Cloud API recibe el mensaje
         │
         ▼
3. Webhook envía a Chatwoot (localhost:3001)
         │
         ▼
4. Chatwoot crea/actualiza conversación
   y envía webhook interno al Bot
         │
         ▼
5. Bot (localhost:3000) recibe webhook
         │
         ├── Si NO hay agente asignado:
         │   │
         │   ▼
         │   5a. Procesa con OpenAI (gpt-4o-mini)
         │   5b. Envía respuesta vía Chatwoot API
         │
         └── Si HAY agente asignado:
             │
             ▼
             5c. Ignora mensaje (agente atiende)
```

---

## 📁 Estructura del Proyecto

```
monrepos/
│
├── README.md                    # Este archivo
│
├── docs/                        # Documentación
│   ├── ANALISIS-PROYECTO.md
│   └── WHATSAPP-CHATBOT-GUIDE.md
│
├── monrepos-web/               # 🌐 Sitio Web (React)
│   ├── src/
│   │   ├── components/         # Componentes React
│   │   │   ├── ui/            # Componentes Radix/shadcn
│   │   │   ├── Header.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ProductsSection.tsx
│   │   │   ├── ContactSection.tsx
│   │   │   ├── WhatsAppButton.tsx
│   │   │   └── ...
│   │   ├── hooks/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   │   └── favicon.png
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── vercel.json
│
├── monrepos-whatsapp-bot/      # 🤖 Bot WhatsApp (Node.js)
│   ├── src/
│   │   ├── controllers/
│   │   │   └── webhookController.js
│   │   ├── services/
│   │   │   ├── assistantService.js  # OpenAI Chat Completions
│   │   │   └── metaService.js       # Meta API + typing
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   └── models/
│   ├── server.js
│   ├── package.json
│   ├── Makefile
│   ├── FAQ_EMPRESA.md          # Base de conocimiento
│   ├── README.md
│   ├── META_SETUP.md
│   ├── OPENAI_SETUP.md
│   ├── RENDER_DEPLOY.md
│   └── MIGRATION.md
│
├── monrepos-chatwoot/          # 🦜 Panel de Agentes (Docker)
│   ├── docker-compose.yml
│   ├── .env.example
│   ├── README.md
│   └── MIGRATION_TASK.md
│
└── monrepos-web-backup/        # 📦 Backup versión anterior
```

---

## 🚀 Despliegue

### Web (Vercel)
```bash
cd monrepos-web
npm run build
npx vercel --prod
```
**URL:** https://monrepos-web.vercel.app

### Bot (Render / Railway)
Ver guía: `monrepos-whatsapp-bot/RENDER_DEPLOY.md`

### Chatwoot (VPS con Docker)
1. Configurar servidor con Docker
2. Copiar `docker-compose.yml` y `.env`
3. Configurar dominio + SSL (nginx + certbot)
4. `docker-compose up -d`

---

## 💰 Costos Estimados

| Servicio | Costo Mensual | Notas |
|----------|---------------|-------|
| **Vercel** (Web) | $0 | Plan gratuito |
| **Meta WhatsApp API** | $0 | Primeros 1000 msg/mes gratis |
| **OpenAI API** | $2-4 | gpt-4o-mini, ~1000 conversaciones |
| **Render** (Bot) | $5-7 | Plan Starter |
| **VPS** (Chatwoot) | $10-20 | DigitalOcean/AWS |

**Total estimado:** $17-31/mes

---

## 📞 Contacto

**Alpaca Mon Repos**

| Canal | Información |
|-------|-------------|
| 📱 WhatsApp | +51 900 085 075 |
| 📧 Email | sales@monrepos-peru.com |
| 🌐 Web | https://monrepos-web.vercel.app |
| 📍 Ubicación | Av. Los Tucanes Mz T2 Lt 1,2, CPM Santa Maria de Huachipa, Lurigancho, Perú |

---

## 📄 Licencia

Este proyecto es privado y propietario de Alpaca Mon Repos.

---

**Versión:** 2.0.0  
**Última actualización:** Diciembre 2025

