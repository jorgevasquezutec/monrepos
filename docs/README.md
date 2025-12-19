# 🤖 Chatbot WhatsApp para Alpaca Mon Repos

Bot de WhatsApp Business integrado con OpenAI Assistants API para atención automática 24/7.

## 🚀 Características

- ✅ Respuestas automáticas con IA (OpenAI GPT-4)
- ✅ Historial de conversaciones por usuario
- ✅ Integración con Meta/Facebook WhatsApp Cloud API v24.0
- ✅ **Typing indicator** ("escribiendo...") para UX más natural
- ✅ Información sobre productos, ubicación y horarios
- ✅ Escalamiento a atención humana cuando es necesario

## 📋 Requisitos

- Node.js 18+
- Cuenta de Facebook Business
- Cuenta de OpenAI con API key
- WhatsApp Business API configurado

## ⚡ Nueva Versión 2.0

**Ahora usa Chat Completions API** (más rápido y 80% más barato)
- ✅ Sin Assistants API
- ✅ Historial en memoria
- ✅ Costos: ~$2-4 por 1000 conversaciones

Ver detalles: [MIGRATION.md](./MIGRATION.md)

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
cd monrepos-whatsapp-bot
npm install
```

2. **Configurar variables de entorno**

Copia `.env.example` a `.env` y completa los valores:

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales:
- `OPENAI_API_KEY`: Tu API key de OpenAI
- `OPENAI_MODEL`: Modelo a usar (por defecto `gpt-4o-mini`)
- `META_PHONE_NUMBER_ID`: ID del teléfono en Meta
- `META_ACCESS_TOKEN`: Token de acceso de Meta
- `META_WEBHOOK_VERIFY_TOKEN`: Token para verificar webhook (elige uno secreto)

## 🔧 Configuración

### 1. Configurar OpenAI API Key

1. Ve a [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Crea una nueva API key
3. Cópiala a tu `.env`

**No necesitas crear un Assistant** - ahora usa Chat Completions directamente.

Para más detalles sobre la migración: [MIGRATION.md](./MIGRATION.md)

### 2. Configurar Meta/Facebook WhatsApp

1. Ve a [developers.facebook.com](https://developers.facebook.com)
2. Crea una App de tipo Business
3. Agrega el producto WhatsApp
4. Configura tu número de teléfono
5. Obtén tu **Phone Number ID** y **Access Token**
6. Configura el webhook (ver sección siguiente)

Ver guía completa: [META_SETUP.md](./META_SETUP.md)

### 3. Configurar Webhook

Necesitas una URL pública HTTPS. Opciones:

**Para desarrollo (ngrok):**
```bash
npm run dev
# En otra terminal:
ngrok http 3000
# Usa la URL HTTPS que te da (ej: https://abc123.ngrok.io)
```

**Para producción:**
- Deploy en Render (ver [RENDER_DEPLOY.md](./RENDER_DEPLOY.md))
- Deploy en Railway o Vercel
- Usa la URL proporcionada

En Meta Dashboard:
1. Ve a WhatsApp > Configuration > Webhook
2. URL del webhook: `https://tu-dominio.com/` (raíz, como en docs oficiales)
   - También puedes usar: `https://tu-dominio.com/webhook/whatsapp`
3. Verify token: El que pusiste en `META_WEBHOOK_VERIFY_TOKEN`
4. Click en "Verify and save" - deberías ver ✅ "Verified"
5. Suscríbete a: `messages`

## 🚀 Uso

**Desarrollo:**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

El servidor estará en `http://localhost:3000`

### Atajos con Makefile

```bash
# Iniciar servidor (npm run dev) + ngrok
make start

# Ver URL pública de ngrok (requiere que ngrok esté corriendo)
make url

# Ver logs recientes
make logs

# Detener procesos iniciados por make start
make stop
```

> Nota: se crean archivos `.server.pid`, `.ngrok.pid`, `server.log` y `ngrok.log` para controlar los procesos y logs. `make stop` los borra automáticamente.

## 📁 Estructura del Proyecto

```
monrepos-whatsapp-bot/
├── src/
│   ├── controllers/
│   │   └── webhookController.js    # Maneja webhooks de Meta
│   ├── services/
│   │   ├── assistantService.js     # Integración OpenAI Chat Completions
│   │   └── metaService.js          # Integración Meta API v24.0 (mensajes, typing indicator)
│   ├── utils/
│   │   └── helpers.js              # Funciones auxiliares
│   └── models/                     # (Futuro: modelos MongoDB)
├── .env                            # Variables de entorno
├── .env.example                    # Ejemplo de configuración
├── server.js                       # Servidor principal
└── package.json
```

## 🧪 Pruebas

1. Asegúrate que el servidor está corriendo
2. Verifica que el webhook está configurado en Meta
3. Envía un mensaje de WhatsApp al número configurado
4. Revisa los logs en la consola

**Mensaje de prueba:**
```
Hola, quisiera información sobre sus productos
```

## 📊 Monitoreo

Los logs mostrarán:
- 📥 Mensajes recibidos
- 🆕 Nuevos threads creados
- ✅ Respuestas enviadas
- ❌ Errores

## 💰 Costos Estimados

Para 1000 conversaciones/mes:
- Meta WhatsApp Cloud API: **Gratis** (primeras 1000)
- OpenAI API (gpt-4o-mini): **~$2-4** (Chat Completions)
- Hosting (Railway/Render): **$5**

**Total: ~$7-9/mes** (antes era ~$18/mes con Assistants)

**Ahorro de 50-60%** 💰

## 🔐 Seguridad

- Nunca commitees el archivo `.env`
- Usa tokens de verificación fuertes
- Mantén tu Access Token seguro
- Rota tokens periódicamente

## 🚀 Despliegue

### Render (Recomendado - Oficial en docs de Meta)

**📖 Ver guía completa paso a paso:** [RENDER_DEPLOY.md](./RENDER_DEPLOY.md)

1. Sube tu código a GitHub
2. Crea Web Service en [render.com](https://render.com)
3. Build Command: `npm install`
4. Start Command: `node server.js`
5. Agrega todas las variables de entorno
6. Deploy automático
7. Copia URL pública: `https://tu-app.onrender.com`
8. Configura webhook en Meta con esa URL

### Railway

1. Conecta tu repo a Railway
2. Agrega las variables de entorno
3. Deploy automático

### Render

1. New Web Service
2. Conecta repositorio
3. Build: `npm install`
4. Start: `npm start`
5. Agrega environment variables

## 🐛 Troubleshooting

**Webhook no recibe mensajes:**
- Verifica que la URL es HTTPS
- Revisa que el verify token coincide
- Comprueba que estás suscrito a "messages"

**Assistant no responde:**
- Verifica OPENAI_API_KEY en .env
- Revisa que tienes créditos en OpenAI
- Comprueba los logs del servidor
- El modelo por defecto es gpt-4o-mini

**Mensajes no se envían:**
- Verifica META_ACCESS_TOKEN
- Comprueba META_PHONE_NUMBER_ID
- Revisa límites de mensajería en Meta

## 📚 Recursos

- [Meta WhatsApp Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api)
- [OpenAI Assistants API](https://platform.openai.com/docs/assistants)
- [Documentación completa](./WHATSAPP-CHATBOT-GUIDE.md)

## 📞 Contacto

**Alpaca Mon Repos**
- 📱 WhatsApp: +51 941 194 064
- 📧 Email: sales@monrepos-peru.com
- 🌐 Web: www.monrepos-peru.com

---

**Versión:** 2.1.0  
**Última actualización:** Diciembre 2025

### Changelog v2.1.0
- ✨ **Typing indicator**: Indicador "escribiendo..." según documentación oficial de Meta
- 🔄 **API actualizada**: Meta Graph API v24.0
- ⚡ **Optimización**: Combina mark as read + typing indicator en una sola llamada API
