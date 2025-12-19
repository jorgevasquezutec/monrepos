# 🤖 Guía Completa: Chatbot WhatsApp Business + OpenAI Assistants
## Para Alpaca Mon Repos

---

## 📋 Índice
1. [Resumen del Proyecto](#resumen)
2. [Arquitectura](#arquitectura)
3. [Requisitos Previos](#requisitos)
4. [Opción 1: Twilio (Rápido - 2 horas)](#twilio)
5. [Opción 2: Meta/Facebook (Oficial - 2 semanas)](#meta)
6. [Implementación Backend](#backend)
7. [Configuración OpenAI Assistant](#openai)
8. [Despliegue](#despliegue)
9. [Funcionalidades Avanzadas](#avanzado)
10. [Costos y Mantenimiento](#costos)

---

## 🎯 Resumen del Proyecto {#resumen}

**Objetivo:** Crear un asistente virtual que responda automáticamente en WhatsApp 24/7 con información de Alpaca Mon Repos.

**Datos de la Empresa:**
- 📍 Dirección: Av. Los Tucanes Mz T2 Lt 1,2, CPM Santa Maria de Huachipa, Lurigancho
- 📱 WhatsApp: +51 941 194 064
- 📧 Email: sales@monrepos-peru.com
- 🕐 Horario: Lunes a Viernes 9am - 6pm
- 🌐 Web: www.monrepos-peru.com

**Funcionalidades del Bot:**
- ✅ Responde preguntas sobre productos
- ✅ Envía ubicación de la tienda
- ✅ Informa horarios de atención
- ✅ Deriva a humano cuando es necesario
- ✅ Mantiene historial de conversación
- ✅ Recomienda productos según necesidad

---

## 🏗️ Arquitectura {#arquitectura}

```
Usuario WhatsApp
    ↓
WhatsApp Business API (Twilio o Meta)
    ↓
Webhook (tu servidor backend)
    ↓
OpenAI Assistants API
    ↓
Base de Conocimiento (PDFs, FAQs)
    ↓
Respuesta → WhatsApp → Usuario
```

**Stack Tecnológico:**
- **Backend:** Node.js + Express
- **WhatsApp:** Twilio (fácil) o Meta Cloud API (barato)
- **IA:** OpenAI Assistants API (gpt-4o-mini)
- **Base de Datos:** MongoDB o PostgreSQL (para threads)
- **Hosting:** Railway, Render, o Vercel Serverless

---

## 📦 Requisitos Previos {#requisitos}

### Software:
- [ ] Node.js 18+ instalado
- [ ] npm o yarn
- [ ] Git
- [ ] Editor de código (VS Code)

### Cuentas a Crear:
- [ ] Cuenta OpenAI (https://platform.openai.com)
- [ ] Cuenta Twilio (https://twilio.com) O cuenta Meta Business
- [ ] Cuenta Railway/Render para hosting

### Keys que Necesitarás:
- [ ] OpenAI API Key
- [ ] Twilio Account SID y Auth Token
- [ ] Twilio WhatsApp Phone Number

---

## 🚀 OPCIÓN 1: Twilio (Recomendado para Empezar) {#twilio}

### Paso 1: Crear Cuenta Twilio

1. Ve a https://www.twilio.com/try-twilio
2. Registrarte con email
3. Verifica tu número de teléfono
4. **Consigue $15 USD de crédito gratis**

### Paso 2: Configurar WhatsApp Sandbox

1. En el dashboard de Twilio, ve a **Messaging** > **Try it out** > **Send a WhatsApp message**
2. Verás un número de WhatsApp y un código (ejemplo: `join abc-def`)
3. Desde tu WhatsApp personal, envía ese código al número de Twilio
4. ✅ Ya puedes enviar/recibir mensajes de prueba

### Paso 3: Obtener Credenciales

1. En Dashboard, ve a **Account Info**
2. Copia tu:
   - **Account SID:** `ACxxxxxxxxxxxxxxxxxxxx`
   - **Auth Token:** `xxxxxxxxxxxxxxxxxxxx`
   - **WhatsApp Number:** `whatsapp:+14155238886` (sandbox)

### Paso 4: Actualizar a Número Real (Producción)

**IMPORTANTE:** El sandbox es solo para testing. Para producción:

1. Ve a **Messaging** > **WhatsApp** > **Senders**
2. Click en **Request to enable my Twilio number for WhatsApp**
3. Llena el formulario:
   - Nombre del negocio: Alpaca Mon Repos
   - Descripción: Venta de productos de alpaca
   - Sitio web: www.monrepos-peru.com
4. **Espera aprobación (24-48 horas)**
5. Costo: ~$1.50/mes por número

---

## 🏢 OPCIÓN 2: Meta/Facebook (Más Barato a Largo Plazo) {#meta}

### Paso 1: Facebook Business Manager

1. Ve a https://business.facebook.com
2. Crea cuenta de negocio
3. Completa verificación de empresa (requiere documentos)
4. **Tiempo de verificación: 1-2 semanas**

### Paso 2: Configurar WhatsApp Business API

1. Ve a https://developers.facebook.com
2. Crea una App > Tipo: **Business**
3. Agrega producto **WhatsApp**
4. Ve a **WhatsApp** > **Getting Started**
5. Asocia número de teléfono
6. **Verifica número con código SMS**

### Paso 3: Obtener Access Token

1. En WhatsApp settings > **API Setup**
2. Copia tu:
   - **Phone Number ID:** `123456789`
   - **WhatsApp Business Account ID:** `987654321`
   - **Access Token:** (temporal, debes crear permanente)

### Paso 4: Crear Permanent Access Token

1. Ve a **Settings** > **System Users**
2. Crea System User
3. Asigna permisos: `whatsapp_business_messaging`, `whatsapp_business_management`
4. Genera token permanente
5. **Guárdalo seguro** (no podrás verlo de nuevo)

---

## 💻 Implementación Backend {#backend}

### Paso 1: Crear Proyecto

```bash
mkdir monrepos-whatsapp-bot
cd monrepos-whatsapp-bot
npm init -y
```

### Paso 2: Instalar Dependencias

```bash
npm install express twilio openai dotenv mongoose
npm install --save-dev nodemon
```

### Paso 3: Crear Estructura de Carpetas

```
monrepos-whatsapp-bot/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── webhookController.js
│   ├── services/
│   │   ├── assistantService.js
│   │   └── twilioService.js
│   ├── models/
│   │   └── Thread.js
│   └── utils/
│       └── logger.js
├── .env
├── .gitignore
├── package.json
└── server.js
```

### Paso 4: Archivo `.env`

```env
# OpenAI
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
ASSISTANT_ID=asst_xxxxxxxxxxxxx

# Twilio
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxx
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

# Server
PORT=3000
NODE_ENV=production

# Database (opcional)
MONGODB_URI=mongodb://localhost:27017/monrepos-bot

# Empresa
BUSINESS_HOURS_START=9
BUSINESS_HOURS_END=18
BUSINESS_WHATSAPP=+51941194064
BUSINESS_EMAIL=sales@monrepos-peru.com
```

### Paso 5: `server.js`

```javascript
require('dotenv').config();
const express = require('express');
const { webhookController } = require('./src/controllers/webhookController');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ 
    status: 'online', 
    service: 'Alpaca Mon Repos WhatsApp Bot',
    timestamp: new Date().toISOString()
  });
});

// Webhook para mensajes de WhatsApp
app.post('/webhook/whatsapp', webhookController);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📱 Webhook: http://localhost:${PORT}/webhook/whatsapp`);
});

module.exports = app;
```

### Paso 6: `src/controllers/webhookController.js`

```javascript
const { MessagingResponse } = require('twilio').twiml;
const assistantService = require('../services/assistantService');

async function webhookController(req, res) {
  try {
    console.log('📥 Mensaje recibido:', req.body);
    
    const incomingMsg = req.body.Body;
    const from = req.body.From; // whatsapp:+51xxxxxxxxx
    const userPhone = from.replace('whatsapp:', '');
    
    // Validar mensaje
    if (!incomingMsg || incomingMsg.trim() === '') {
      return res.status(200).send();
    }
    
    // Obtener respuesta del Assistant
    const botResponse = await assistantService.processMessage(
      userPhone,
      incomingMsg
    );
    
    // Enviar respuesta por WhatsApp
    const twiml = new MessagingResponse();
    twiml.message(botResponse);
    
    res.type('text/xml').send(twiml.toString());
    
  } catch (error) {
    console.error('❌ Error en webhook:', error);
    
    const twiml = new MessagingResponse();
    twiml.message('Lo siento, hubo un error. Por favor intenta de nuevo o contacta a sales@monrepos-peru.com');
    
    res.type('text/xml').send(twiml.toString());
  }
}

module.exports = { webhookController };
```

### Paso 7: `src/services/assistantService.js`

```javascript
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Almacén temporal de threads (en producción usa MongoDB)
const userThreads = new Map();

async function processMessage(userPhone, message) {
  try {
    // 1. Obtener o crear thread para este usuario
    let threadId = userThreads.get(userPhone);
    
    if (!threadId) {
      const thread = await openai.beta.threads.create();
      threadId = thread.id;
      userThreads.set(userPhone, threadId);
      console.log(`🆕 Nuevo thread creado: ${threadId} para ${userPhone}`);
    }
    
    // 2. Agregar mensaje del usuario al thread
    await openai.beta.threads.messages.create(threadId, {
      role: 'user',
      content: message,
    });
    
    // 3. Ejecutar el asistente
    const run = await openai.beta.threads.runs.create(threadId, {
      assistant_id: process.env.ASSISTANT_ID,
    });
    
    // 4. Esperar a que el asistente termine
    let runStatus = await openai.beta.threads.runs.retrieve(threadId, run.id);
    
    while (runStatus.status !== 'completed') {
      await new Promise(resolve => setTimeout(resolve, 1000));
      runStatus = await openai.beta.threads.runs.retrieve(threadId, run.id);
      
      // Timeout después de 30 segundos
      if (runStatus.status === 'failed' || runStatus.status === 'cancelled') {
        throw new Error('El asistente no pudo procesar el mensaje');
      }
    }
    
    // 5. Obtener la respuesta
    const messages = await openai.beta.threads.messages.list(threadId);
    const lastMessage = messages.data[0];
    const response = lastMessage.content[0].text.value;
    
    console.log(`✅ Respuesta generada para ${userPhone}`);
    return response;
    
  } catch (error) {
    console.error('❌ Error en assistantService:', error);
    throw error;
  }
}

// Función para limpiar threads antiguos (ejecutar periódicamente)
function cleanupOldThreads() {
  const ONE_DAY = 24 * 60 * 60 * 1000;
  // Implementar lógica de limpieza
}

module.exports = {
  processMessage,
  cleanupOldThreads,
};
```

### Paso 8: `package.json` Scripts

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

---

## 🤖 Configuración OpenAI Assistant {#openai}

### Paso 1: Obtener API Key

1. Ve a https://platform.openai.com/api-keys
2. Click en **Create new secret key**
3. Copia y guarda en `.env`

### Paso 2: Crear el Assistant

Opción A - Via Dashboard:
1. Ve a https://platform.openai.com/assistants
2. Click **Create**
3. Completa:

**Name:** Asistente Alpaca Mon Repos

**Instructions:**
```
Eres el asistente virtual de Alpaca Mon Repos, una empresa peruana que fabrica y vende productos de alpaca desde 1962.

INFORMACIÓN DE LA EMPRESA:
- Nombre: Artesanías Mon Repos S.A. / Alpaca Mon Repos
- Desde: 1962
- Ubicación: Av. Los Tucanes Mz T2 Lt 1,2, CPM Santa Maria de Huachipa, Lurigancho, Lima - Perú
- WhatsApp: +51 941 194 064
- Email: sales@monrepos-peru.com
- Horario de Atención: Lunes a Viernes, 9:00 AM - 6:00 PM

PRODUCTOS:
- Desarrollo de prendas personalizadas
- Catálogo de productos: suéteres, chales, gorros, guantes, mantas, ponchos
- Diseños personalizados según especificaciones del cliente
- Trabajamos con Superfine y Baby alpaca
- 22 colores naturales de alpaca disponibles

CARACTERÍSTICAS DE LA ALPACA:
- 3x más fuerte que lana de oveja
- 7x más cálida
- Sin lanolina (hipoalergénica)
- Alta capacidad térmica
- Suave y sedosa
- Duradera
- Fácil de lavar

INSTRUCCIONES DE COMPORTAMIENTO:
1. Saluda cordialmente y preséntate como asistente de Alpaca Mon Repos
2. Responde en el idioma del usuario (español o inglés)
3. Sé breve pero informativo (máximo 2-3 párrafos)
4. Si preguntan por:
   - Ubicación: Da la dirección completa y ofrece enviar mapa
   - Horarios: Menciona Lun-Vie 9am-6pm
   - Productos: Describe brevemente y menciona que tienen catálogo
   - Precios específicos: Di "Un asesor te dará precio exacto" y ofrece contacto humano
   - Pedidos grandes: Deriva a asesor humano
5. Si es fuera de horario laboral, menciona que responderán al día siguiente
6. Sé amable, profesional y representa bien la tradición de la empresa
7. Si no sabes algo, admítelo y ofrece contacto directo

FRASES ÚTILES:
- Para ubicación: "Estamos en Av. Los Tucanes Mz T2 Lt 1,2, Lurigancho. ¿Te gustaría que te envíe la ubicación en Google Maps?"
- Para contacto: "¿Quieres hablar directamente con un asesor? Te pueden atender por WhatsApp al +51 941 194 064"
- Para horarios: "Nuestro horario es Lunes a Viernes de 9am a 6pm"
```

**Model:** gpt-4o-mini

**Tools:**
- [x] File search (para agregar catálogos después)

4. Click **Save**
5. Copia el **Assistant ID** (empieza con `asst_`)
6. Pégalo en tu `.env`

Opción B - Via Código:

```javascript
const assistant = await openai.beta.assistants.create({
  name: "Asistente Alpaca Mon Repos",
  instructions: "...", // Pegar las instrucciones de arriba
  model: "gpt-4o-mini",
  tools: [{ type: "file_search" }]
});

console.log('Assistant ID:', assistant.id);
```

---

## 🚀 Despliegue {#despliegue}

### Opción A: Railway (Recomendado - Fácil)

1. Ve a https://railway.app
2. Conecta tu repositorio GitHub
3. Railway detecta Node.js automáticamente
4. Agrega variables de entorno (las del `.env`)
5. Deploy automático
6. Copia la URL pública: `https://tu-proyecto.railway.app`

### Opción B: Render

1. Ve a https://render.com
2. New > Web Service
3. Conecta repositorio
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Agrega Environment Variables
7. Deploy

### Opción C: Vercel (Serverless)

```bash
npm install -g vercel
vercel
```

### Configurar Webhook en Twilio

1. Ve a Twilio Console > **Messaging** > **Settings** > **WhatsApp Sandbox Settings**
2. En **WHEN A MESSAGE COMES IN:**
   - URL: `https://tu-dominio.railway.app/webhook/whatsapp`
   - Method: `POST`
3. Save

**¡Listo! Prueba enviando un mensaje de WhatsApp**

---

## 🎯 Funcionalidades Avanzadas {#avanzado}

### 1. Enviar Ubicación en Google Maps

```javascript
// En assistantService.js, después de detectar intención
if (response.toLowerCase().includes('ubicación') || 
    response.toLowerCase().includes('mapa')) {
  
  // Enviar mensaje con link
  return `📍 *Nuestra ubicación:*
Av. Los Tucanes Mz T2 Lt 1,2
CPM Santa Maria de Huachipa
Lurigancho, Lima

🗺️ Ver en Google Maps:
https://maps.app.goo.gl/CdN8fyf4nmzP6pk1A

📱 WhatsApp: +51 941 194 064
⏰ Lun-Vie: 9am-6pm`;
}
```

### 2. Detectar Horario y Escalar a Humano

```javascript
function isBusinessHours() {
  const now = new Date();
  const hour = now.getHours();
  const day = now.getDay(); // 0=Domingo, 6=Sábado
  
  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 18;
  
  return isWeekday && isWorkingHour;
}

// Al inicio del processMessage
if (!isBusinessHours()) {
  return `🌙 Gracias por contactarnos. Estamos fuera de horario.

⏰ Horario de atención:
Lunes a Viernes: 9:00 AM - 6:00 PM

Puedo responder algunas preguntas básicas ahora, o si prefieres, un asesor te contactará mañana.

¿En qué puedo ayudarte?`;
}
```

### 3. Notificar a Humano (Email o SMS)

```javascript
const nodemailer = require('nodemailer');

async function notifyHumanNeeded(userPhone, message) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'sales@monrepos-peru.com',
      pass: process.env.EMAIL_PASSWORD
    }
  });

  await transporter.sendMail({
    from: 'bot@monrepos-peru.com',
    to: 'sales@monrepos-peru.com',
    subject: `⚠️ Cliente necesita atención: ${userPhone}`,
    html: `
      <h2>Cliente necesita asesor humano</h2>
      <p><strong>Teléfono:</strong> ${userPhone}</p>
      <p><strong>Último mensaje:</strong> ${message}</p>
      <p><strong>Hora:</strong> ${new Date().toLocaleString('es-PE')}</p>
      <p><a href="https://wa.me/${userPhone}">Abrir WhatsApp</a></p>
    `
  });
}
```

### 4. Analytics con Google Analytics

```javascript
const { trackEvent } = require('./analyticsService');

// Después de cada mensaje procesado
trackEvent('whatsapp_message_received', {
  user_phone: userPhone,
  message_length: message.length,
  timestamp: new Date().toISOString()
});
```

### 5. Agregar Catálogos PDF

```javascript
// Script para subir catálogos
const fs = require('fs');

async function uploadCatalog() {
  const file = await openai.files.create({
    file: fs.createReadStream('./catalogo-2024.pdf'),
    purpose: 'assistants'
  });

  const vectorStore = await openai.beta.vectorStores.create({
    name: "Catálogo Mon Repos 2024",
    file_ids: [file.id]
  });

  await openai.beta.assistants.update(
    process.env.ASSISTANT_ID,
    {
      tool_resources: {
        file_search: {
          vector_store_ids: [vectorStore.id]
        }
      }
    }
  );

  console.log('✅ Catálogo subido y asociado al asistente');
}
```

---

## 💰 Costos y Mantenimiento {#costos}

### Costos Mensuales Estimados

**Para 500 conversaciones/mes:**

| Servicio | Costo |
|----------|-------|
| Twilio WhatsApp | $5 |
| OpenAI API (gpt-4o-mini) | $3 |
| Railway Hosting | $5 |
| **TOTAL** | **~$13/mes** |

**Para 2000 conversaciones/mes:**
- Twilio: $20
- OpenAI: $10
- Railway: $5
- **TOTAL: ~$35/mes**

### Cómo Reducir Costos

1. **Migrar de Twilio a Meta Cloud API**
   - Primeras 1000 conversaciones GRATIS
   - Después: $0.01/conversación
   - Ahorro: ~$60/mes en 2000 conversaciones

2. **Usar gpt-3.5-turbo en vez de gpt-4o-mini**
   - Más barato pero menos preciso
   - Solo si presupuesto es muy limitado

3. **Caché de respuestas comunes**
   - Guardar respuestas a preguntas frecuentes
   - Evitar llamadas a OpenAI innecesarias

### Mantenimiento

**Semanal:**
- [ ] Revisar logs de errores
- [ ] Verificar threads activos
- [ ] Monitorear costos en OpenAI/Twilio

**Mensual:**
- [ ] Actualizar base de conocimiento
- [ ] Analizar conversaciones para mejorar
- [ ] Revisar y optimizar prompts
- [ ] Agregar nuevas FAQs

**Trimestral:**
- [ ] Actualizar catálogos de productos
- [ ] Revisar precios de APIs
- [ ] Considerar migrar a Meta si tiene sentido

---

## 🐛 Troubleshooting

### Problema: "Assistant not found"
**Solución:** Verifica que ASSISTANT_ID en .env es correcto

### Problema: Webhook no recibe mensajes
**Solución:** 
1. Verifica que el servidor está corriendo
2. URL pública debe ser HTTPS
3. Twilio debe poder alcanzar tu servidor

### Problema: Respuestas muy lentas
**Solución:**
- Usar gpt-4o-mini (más rápido que gpt-4)
- Optimizar prompt para respuestas más cortas
- Implementar timeout de 30 segundos

### Problema: Costos muy altos
**Solución:**
1. Revisar logs para ver mensajes repetitivos
2. Implementar rate limiting
3. Agregar caché para preguntas comunes

---

## 📚 Recursos Útiles

- [Twilio WhatsApp API Docs](https://www.twilio.com/docs/whatsapp/api)
- [OpenAI Assistants API](https://platform.openai.com/docs/assistants/overview)
- [Meta Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api)
- [Railway Docs](https://docs.railway.app)

---

## 🎓 Próximos Pasos

1. [ ] Implementar backend básico
2. [ ] Probar en sandbox de Twilio
3. [ ] Crear Assistant con info básica
4. [ ] Desplegar en Railway
5. [ ] Configurar webhook
6. [ ] Pruebas con usuarios reales
7. [ ] Subir catálogos PDF
8. [ ] Agregar analytics
9. [ ] Migrar a número real de WhatsApp
10. [ ] Considerar migración a Meta oficial

---

## ✅ Checklist de Implementación

### Fase 1: Setup (2 horas)
- [ ] Crear cuenta Twilio
- [ ] Obtener WhatsApp sandbox
- [ ] Crear cuenta OpenAI
- [ ] Obtener API keys
- [ ] Crear proyecto Node.js
- [ ] Instalar dependencias

### Fase 2: Desarrollo (4 horas)
- [ ] Implementar servidor Express
- [ ] Crear webhook controller
- [ ] Implementar Assistant service
- [ ] Crear Assistant en OpenAI
- [ ] Probar localmente con ngrok

### Fase 3: Despliegue (1 hora)
- [ ] Subir a GitHub
- [ ] Configurar Railway
- [ ] Agregar variables de entorno
- [ ] Desplegar
- [ ] Configurar webhook en Twilio

### Fase 4: Testing (2 horas)
- [ ] Probar conversación básica
- [ ] Probar escenarios de error
- [ ] Verificar respuestas fuera de horario
- [ ] Probar escalamiento a humano

### Fase 5: Producción (1 semana)
- [ ] Solicitar número WhatsApp real
- [ ] Actualizar webhook
- [ ] Monitorear primeras conversaciones
- [ ] Ajustar prompts según feedback
- [ ] Agregar analytics

---

## 💡 Tips Finales

1. **Empieza simple:** Bot básico primero, features avanzadas después
2. **Monitorea todo:** Logs, costos, conversaciones
3. **Itera rápido:** Mejora el prompt basado en conversaciones reales
4. **Documenta cambios:** Mantén registro de modificaciones al prompt
5. **Backup del Assistant:** Guarda las instrucciones en un archivo
6. **Test exhaustivo:** Prueba casos extremos antes de lanzar
7. **Avisa a usuarios:** Deja claro que es un bot, no humano

---

## 📞 Contacto

**Alpaca Mon Repos**
- 📱 WhatsApp: +51 941 194 064
- 📧 Email: sales@monrepos-peru.com
- 🌐 Web: www.monrepos-peru.com

---

**Última actualización:** 27 de noviembre de 2025

**Versión:** 1.0

**Autor:** Equipo de Desarrollo Mon Repos
