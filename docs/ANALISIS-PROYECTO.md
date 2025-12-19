# 📋 Análisis Completo del Proyecto Mon Repos

**Fecha de análisis:** 18 de Diciembre, 2025  
**Autor:** Análisis automático del proyecto

---

## 📁 Estructura General del Monorepo

El proyecto **monrepos** es un **monorepo** que contiene dos subproyectos independientes para la empresa **Alpaca Mon Repos**, una empresa peruana especializada en productos de alpaca desde 1962.

```
monrepos/
├── docs/                           # Documentación del proyecto
├── monrepos-web/                   # 🌐 Sitio web moderno (React + Vite)
├── monrepos-whatsapp-bot/          # 🤖 Chatbot de WhatsApp (Node.js + OpenAI)
└── WHATSAPP-CHATBOT-GUIDE.md       # Guía completa del bot
```

---

## 🌐 Subproyecto 1: monrepos-web

### Descripción
Sitio web moderno y responsive para Monrepos Perú, diseñado para mostrar la empresa, productos y servicios.

### Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **React** | 19.2.0 | Framework UI |
| **Vite** | 7.2.4 | Build tool y dev server |
| **Tailwind CSS** | 4.1.17 | Framework de estilos |
| **i18next** | 25.6.3 | Internacionalización (ES/EN) |
| **Lucide React** | 0.555.0 | Iconografía |

### Estructura del Proyecto

```
monrepos-web/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navegación principal
│   │   ├── Hero.jsx            # Sección hero/banner
│   │   ├── About.jsx           # Sección "Nosotros"
│   │   ├── Products.jsx        # Catálogo de productos
│   │   ├── Products_New.jsx    # Versión alternativa del catálogo
│   │   ├── Contact.jsx         # Formulario de contacto
│   │   ├── Footer.jsx          # Pie de página
│   │   ├── News.jsx            # Sección de noticias
│   │   ├── Videos.jsx          # Galería de videos
│   │   └── WhatsAppButton.jsx  # Botón flotante de WhatsApp
│   ├── hooks/                  # Custom hooks
│   ├── assets/                 # Recursos estáticos
│   ├── i18n.js                 # Configuración de traducciones
│   ├── App.jsx                 # Componente principal
│   ├── main.jsx                # Punto de entrada
│   └── index.css               # Estilos globales
├── public/                     # Archivos públicos
├── dist/                       # Build de producción
├── .nvmrc                      # Versión Node.js (22)
├── vite.config.js              # Configuración Vite
├── tailwind.config.js          # Configuración Tailwind
└── package.json
```

### Características Principales

- ✅ **Diseño Responsive** - Adaptado para móviles, tablets y desktop
- ✅ **Multiidioma** - Soporte para Español e Inglés
- ✅ **Navegación Fixed** - Barra siempre visible
- ✅ **Smooth Scrolling** - Navegación suave entre secciones
- ✅ **Animaciones modernas** - Transiciones y efectos hover
- ✅ **Botón WhatsApp** - Acceso rápido al chatbot

### Secciones de la Web

1. **Hero** - Presentación principal con CTA
2. **About** - Misión y visión de la empresa
3. **Products** - Catálogo: Telas, Prendas, Accesorios
4. **News** - Últimas novedades (actualmente comentado)
5. **Contact** - Formulario e información de contacto
6. **Footer** - Información legal y enlaces

### Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo (http://localhost:5173)
npm run build    # Build de producción
npm run preview  # Preview del build
npm run lint     # Verificación de código
```

### Requisitos

- **Node.js 22.x** o superior (especificado en `.nvmrc`)
- npm o yarn

### Despliegue

El proyecto está configurado para **Vercel**:
- `vercel.json` configurado
- Carpeta `.vercel/` presente (ya desplegado)

---

## 🤖 Subproyecto 2: monrepos-whatsapp-bot

### Descripción
Bot de WhatsApp Business integrado con OpenAI para atención automática 24/7. Responde preguntas sobre productos, ubicación, horarios y deriva a humanos cuando es necesario.

### Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Node.js** | ≥18.0.0 | Runtime |
| **Express** | 5.1.0 | Servidor HTTP |
| **OpenAI** | 6.9.1 | API de IA (Chat Completions) |
| **Axios** | 1.13.2 | HTTP Client |
| **Mongoose** | 9.0.0 | MongoDB ODM (preparado) |
| **dotenv** | 17.2.3 | Variables de entorno |

### Estructura del Proyecto

```
monrepos-whatsapp-bot/
├── src/
│   ├── controllers/
│   │   └── webhookController.js  # Manejo de webhooks
│   ├── services/
│   │   ├── assistantService.js   # Integración OpenAI
│   │   └── metaService.js        # API de Meta/WhatsApp
│   ├── models/                   # (Preparado para MongoDB)
│   ├── config/                   # Configuraciones
│   └── utils/                    # Utilidades
├── scripts/                      # Scripts de utilidad
├── server.js                     # Servidor principal
├── Makefile                      # Atajos de comandos
├── setup.sh                      # Script de instalación
├── .env                          # Variables de entorno
├── .env.example                  # Ejemplo de configuración
└── package.json
```

### Arquitectura del Bot

```
Usuario WhatsApp
      ↓
Meta WhatsApp Cloud API
      ↓
Webhook (server.js) ← Express
      ↓
webhookController.js
      ↓
assistantService.js → OpenAI Chat Completions API
      ↓
metaService.js → Envía respuesta
      ↓
Usuario recibe respuesta
```

### Características del Bot

- ✅ **OpenAI Chat Completions** - API moderna (80% más barata que Assistants)
- ✅ **Historial en memoria** - Contexto de conversación por usuario
- ✅ **Meta Cloud API** - Integración oficial de WhatsApp
- ✅ **Multilenguaje** - Responde en español o inglés
- ✅ **Escalamiento humano** - Deriva cuando es necesario
- ✅ **Limpieza automática** - Historiales de 24h sin actividad

### Configuración del Sistema Prompt

El bot tiene personalizado su comportamiento como asistente de Alpaca Mon Repos:
- Información de la empresa (dirección, horarios, contacto)
- Catálogo de productos (suéteres, chales, gorros, mantas, etc.)
- Características de la fibra de alpaca
- Instrucciones de comportamiento y tono
- Frases útiles predefinidas

### Configuración Requerida

Variables de entorno (`.env`):

```env
# OpenAI
OPENAI_API_KEY=sk-proj-xxxxx
OPENAI_MODEL=gpt-4o-mini

# Meta/WhatsApp
META_PHONE_NUMBER_ID=123456789
META_ACCESS_TOKEN=access_token_here
META_WEBHOOK_VERIFY_TOKEN=mi_token_secreto

# Empresa
BUSINESS_WHATSAPP=+51941194064
BUSINESS_EMAIL=sales@monrepos-peru.com
```

### Scripts Disponibles

```bash
npm start     # Producción
npm run dev   # Desarrollo con nodemon

# Con Makefile
make start    # Inicia servidor + ngrok
make url      # Muestra URL pública
make logs     # Ver logs
make stop     # Detiene procesos
```

### Endpoints

| Método | Ruta | Propósito |
|--------|------|-----------|
| GET | `/` | Health check + Verificación webhook |
| POST | `/` | Recibir mensajes (ruta principal) |
| GET | `/webhook/whatsapp` | Verificación (alternativa) |
| POST | `/webhook/whatsapp` | Mensajes (alternativa) |

### Costos Estimados (1000 conversaciones/mes)

| Servicio | Costo |
|----------|-------|
| Meta WhatsApp Cloud API | **Gratis** (primeras 1000) |
| OpenAI (gpt-4o-mini) | ~$2-4 |
| Hosting (Render/Railway) | ~$5 |
| **Total** | **~$7-9/mes** |

### Opciones de Despliegue

1. **Render** (Recomendado - documentado en `RENDER_DEPLOY.md`)
2. **Railway**
3. **Heroku**
4. **VPS propio**

---

## 📚 Documentación Incluida

El proyecto cuenta con amplia documentación:

| Archivo | Ubicación | Contenido |
|---------|-----------|-----------|
| `WHATSAPP-CHATBOT-GUIDE.md` | Raíz | Guía completa del chatbot (815 líneas) |
| `README.md` | monrepos-web | Documentación del sitio web |
| `README.md` | monrepos-whatsapp-bot | Documentación del bot |
| `META_SETUP.md` | monrepos-whatsapp-bot | Configuración de Meta |
| `OPENAI_SETUP.md` | monrepos-whatsapp-bot | Configuración de OpenAI |
| `RENDER_DEPLOY.md` | monrepos-whatsapp-bot | Despliegue en Render |
| `MIGRATION.md` | monrepos-whatsapp-bot | Migración a Chat Completions |
| `QUICKSTART.md` | monrepos-whatsapp-bot | Guía rápida |
| `INICIO-RAPIDO.md` | monrepos-web | Inicio rápido del sitio |

---

## 🏢 Información de la Empresa

| Campo | Valor |
|-------|-------|
| **Nombre** | Artesanías Mon Repos S.A. / Alpaca Mon Repos |
| **Fundación** | 1962 (60+ años de experiencia) |
| **Dirección** | Av. Los Tucanes Mz T2 Lt 1,2, CPM Santa Maria de Huachipa, Lurigancho, Lima - Perú |
| **WhatsApp** | +51 941 194 064 |
| **Email** | sales@monrepos-peru.com |
| **Web** | www.monrepos-peru.com |
| **Horario** | Lunes a Viernes, 9:00 AM - 6:00 PM |

### Productos Principales
- Suéteres
- Chales
- Gorros
- Guantes
- Mantas
- Ponchos
- Diseños personalizados
- Fibras: Superfine y Baby Alpaca
- 22 colores naturales disponibles

---

## 🔄 Estado de los Repositorios

| Repositorio | Git | Estado |
|-------------|-----|--------|
| monrepos-web | ✅ Inicializado | Proyecto activo |
| monrepos-whatsapp-bot | ✅ Inicializado | Proyecto activo |

---

## 📊 Resumen Técnico

### monrepos-web
- **Tipo:** SPA (Single Page Application)
- **Framework:** React 19 con Vite 7
- **Estilos:** Tailwind CSS 4
- **i18n:** i18next (ES/EN)
- **Componentes:** 10 componentes JSX
- **Despliegue:** Vercel

### monrepos-whatsapp-bot
- **Tipo:** API/Webhook Server
- **Runtime:** Node.js ≥18
- **Framework:** Express 5
- **IA:** OpenAI Chat Completions (gpt-4o-mini)
- **WhatsApp:** Meta Cloud API
- **Base de datos:** Preparado para MongoDB (historial en memoria actual)
- **Despliegue:** Render/Railway

---

## 🚀 Próximos Pasos Recomendados

### Para monrepos-web:
1. [ ] Reemplazar imágenes placeholder con fotos reales de productos
2. [ ] Configurar formulario de contacto con backend real
3. [ ] Agregar analytics (Google Analytics)
4. [ ] Optimizar SEO con meta tags

### Para monrepos-whatsapp-bot:
1. [ ] Migrar historial de memoria a MongoDB/Redis para producción
2. [ ] Implementar analytics de uso
3. [ ] Agregar catálogo PDF como file search
4. [ ] Configurar notificaciones por email cuando se necesite humano
5. [ ] Implementar rate limiting

### Para el monorepo:
1. [ ] Considerar herramientas de monorepo (Turborepo, Nx)
2. [ ] Agregar CI/CD unificado
3. [ ] Documentación de despliegue conjunto

---

## 📄 Licencia

© 2025 Monrepos Perú - Todos los derechos reservados

---

*Documento generado automáticamente como parte del análisis del proyecto.*
