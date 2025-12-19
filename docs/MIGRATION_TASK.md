# 🔄 Plan de Migración: Chatwoot como Inbox Principal

## Objetivo
Migrar de arquitectura "Bot directo" a "Chatwoot como inbox principal" donde:
- Chatwoot recibe todos los mensajes de WhatsApp
- El bot responde como agente automático vía API
- Los vendedores atienden desde el panel de Chatwoot

---

## 📋 Checklist de Migración

### Fase 1: Infraestructura Chatwoot ✅ COMPLETADA

- [x] **1.1** Iniciar Chatwoot con Docker
- [x] **1.2** Configurar PostgreSQL con pgvector
- [x] **1.3** Preparar base de datos
- [x] **1.4** Verificar que todos los contenedores estén corriendo

**Servicios corriendo:**
```
chatwoot_web     → http://localhost:3001
chatwoot_worker  → (procesador de jobs)
chatwoot_postgres → PostgreSQL con pgvector
chatwoot_redis   → Cache y colas
```

---

### Fase 2: Configuración Inicial de Chatwoot ⏱️ 15 min

- [ ] **2.1** Acceder a Chatwoot
  - URL: http://localhost:3001
  - Crear cuenta de administrador
  - Nombre sugerido: admin@monrepos-peru.com

- [ ] **2.2** Configurar datos de la empresa
  - Nombre: Alpaca Mon Repos
  - Subdominio: monrepos (o dejar default)

- [ ] **2.3** Crear usuarios para vendedores
  - Settings → Agents → Add Agent
  - Agregar emails de los vendedores

---

### Fase 3: Configurar WhatsApp en Chatwoot ⏱️ 20 min

- [ ] **3.1** Crear inbox de WhatsApp
  - Ir a Settings → Inboxes → Add Inbox
  - Seleccionar "WhatsApp" → "WhatsApp Cloud"
  
- [ ] **3.2** Ingresar credenciales de Meta
  ```
  Phone Number ID: (copiar de .env del bot)
  Business Account ID: (obtener de Meta Dashboard)
  API Key: (copiar META_ACCESS_TOKEN del bot)
  Webhook Verify Token: (crear uno nuevo)
  ```

- [ ] **3.3** Copiar el Webhook URL que genera Chatwoot
  - Se verá algo como: `https://TU_DOMINIO/webhooks/whatsapp/1`
  - **IMPORTANTE**: Guardar este URL

- [ ] **3.4** Actualizar webhook en Meta Dashboard
  - Ir a https://developers.facebook.com/apps
  - Tu App → WhatsApp → Configuration → Webhook
  - Cambiar URL del webhook al de Chatwoot
  - ⚠️ **NOTA**: Temporalmente el bot actual dejará de recibir mensajes

- [ ] **3.5** Verificar que mensajes llegan a Chatwoot
  - Enviar mensaje de prueba desde WhatsApp
  - Debe aparecer en Chatwoot inbox

---

### Fase 4: Obtener API Token de Chatwoot ⏱️ 5 min

- [ ] **4.1** Ir a Profile Settings
  - Click en tu avatar (esquina inferior izquierda)
  - Profile Settings

- [ ] **4.2** Copiar Access Token
  - Sección "Access Token"
  - Guardar como `CHATWOOT_API_TOKEN`

- [ ] **4.3** Obtener IDs necesarios
  - Account ID: En la URL `/app/accounts/X/...`
  - Inbox ID: Settings → Inboxes → Click en WhatsApp → Ver URL

---

### Fase 5: Modificar el Bot para usar API de Chatwoot ⏱️ 1 hora

- [ ] **5.1** Agregar variables de entorno al bot
  
  Editar `/monrepos-whatsapp-bot/.env`:
  ```env
  # ===== CHATWOOT =====
  CHATWOOT_URL=http://localhost:3001
  CHATWOOT_API_TOKEN=tu_token_aqui
  CHATWOOT_ACCOUNT_ID=1
  CHATWOOT_INBOX_ID=1
  ```

- [ ] **5.2** Crear servicio de Chatwoot
  
  Crear archivo: `src/services/chatwootService.js`
  ```javascript
  const axios = require('axios');

  const CHATWOOT_URL = process.env.CHATWOOT_URL;
  const API_TOKEN = process.env.CHATWOOT_API_TOKEN;
  const ACCOUNT_ID = process.env.CHATWOOT_ACCOUNT_ID;

  const api = axios.create({
    baseURL: `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}`,
    headers: {
      'api_access_token': API_TOKEN,
      'Content-Type': 'application/json'
    }
  });

  // Enviar mensaje como bot
  async function sendMessage(conversationId, content) {
    return api.post(`/conversations/${conversationId}/messages`, {
      content,
      message_type: 'outgoing',
      private: false
    });
  }

  // Asignar conversación a agente humano
  async function assignToAgent(conversationId, agentId) {
    return api.post(`/conversations/${conversationId}/assignments`, {
      assignee_id: agentId
    });
  }

  module.exports = { sendMessage, assignToAgent };
  ```

- [ ] **5.3** Crear controlador para webhooks de Chatwoot
  
  Crear archivo: `src/controllers/chatwootController.js`
  ```javascript
  const assistantService = require('../services/assistantService');
  const chatwootService = require('../services/chatwootService');

  async function handleChatwootWebhook(req, res) {
    res.sendStatus(200);
    
    const event = req.body;
    
    // Solo procesar mensajes entrantes
    if (event.event !== 'message_created' || 
        event.message_type !== 'incoming') {
      return;
    }
    
    const conversationId = event.conversation.id;
    const message = event.content;
    const senderPhone = event.sender?.phone_number;
    
    // Verificar si conversación tiene agente asignado
    if (event.conversation.assignee_id) {
      console.log('Conversación con agente humano, bot no responde');
      return;
    }
    
    // Procesar con IA
    const response = await assistantService.processMessage(
      senderPhone, 
      message
    );
    
    // Enviar respuesta vía Chatwoot
    await chatwootService.sendMessage(conversationId, response);
  }

  module.exports = { handleChatwootWebhook };
  ```

- [ ] **5.4** Agregar ruta en server.js
  ```javascript
  const chatwootController = require('./src/controllers/chatwootController');
  
  app.post('/webhook/chatwoot', chatwootController.handleChatwootWebhook);
  ```

---

### Fase 6: Configurar Webhook en Chatwoot ⏱️ 10 min

- [ ] **6.1** En Chatwoot, ir a:
  - Settings → Applications → Webhooks → Add webhook

- [ ] **6.2** Configurar webhook:
  ```
  URL: http://localhost:3000/webhook/chatwoot
  Events: message_created, conversation_created
  ```

- [ ] **6.3** Para producción (con ngrok para pruebas):
  ```bash
  ngrok http 3000
  # Usar la URL HTTPS que genera ngrok
  ```

---

### Fase 7: Configurar Bot como Agente Automático ⏱️ 10 min

- [ ] **7.1** Crear agente bot en Chatwoot
  - Settings → Agents → Add Agent
  - Nombre: "Asistente Virtual"
  - Email: bot@monrepos-peru.com
  - Rol: Agent

- [ ] **7.2** (Opcional) Configurar auto-assignment
  - Settings → Inboxes → WhatsApp → Edit
  - Auto assignment: Enable
  - Asignar al agente "Asistente Virtual" por defecto

---

### Fase 8: Probar Flujo Completo ⏱️ 30 min

- [ ] **8.1** Prueba: Mensaje nuevo
  1. Cliente escribe por WhatsApp
  2. ✓ Mensaje aparece en Chatwoot
  3. ✓ Bot responde automáticamente
  4. ✓ Cliente recibe respuesta en WhatsApp

- [ ] **8.2** Prueba: Escalamiento a humano
  1. Cliente dice "quiero hablar con un asesor"
  2. ✓ Bot responde "Un asesor te contactará"
  3. ✓ Conversación se asigna a agente humano
  4. ✓ Bot deja de responder

- [ ] **8.3** Prueba: Respuesta humana
  1. Vendedor escribe desde Chatwoot
  2. ✓ Cliente recibe mensaje
  3. ✓ Bot no interfiere

---

## 📁 Archivos a Crear

```
monrepos-whatsapp-bot/
├── src/
│   ├── services/
│   │   └── chatwootService.js     ← NUEVO
│   ├── controllers/
│   │   └── chatwootController.js  ← NUEVO
├── .env                           ← MODIFICAR (agregar variables)
└── server.js                      ← MODIFICAR (agregar ruta)
```

---

## ⚠️ Notas Importantes

1. **Downtime**: Al cambiar webhook en Meta, habrá ~5 min sin respuestas
2. **Pruebas primero**: Usar ngrok para probar antes de producción
3. **Backup webhook**: Guardar URL del webhook actual del bot
4. **Histórico**: Conversaciones anteriores no migran a Chatwoot

---

## 🕐 Tiempo Estimado Total

| Fase | Tiempo |
|------|--------|
| 1. Infraestructura (✅) | Completada |
| 2. Config Chatwoot | 15 min |
| 3. WhatsApp Config | 20 min |
| 4. API Token | 5 min |
| 5. Modificar Bot | 1 hora |
| 6. Webhook Chatwoot | 10 min |
| 7. Agente Bot | 10 min |
| 8. Pruebas | 30 min |
| **TOTAL** | **~2.5 horas** |

---

## ✅ Criterios de Éxito

- [ ] Mensajes de WhatsApp llegan a Chatwoot
- [ ] Bot responde automáticamente
- [ ] Vendedores pueden responder desde panel
- [ ] Escalamiento bot→humano funciona
- [ ] No hay mensajes duplicados

---

## 📞 Comandos Útiles Docker

```bash
# Ver estado
docker compose ps

# Ver logs
docker compose logs -f chatwoot_web

# Reiniciar
docker compose restart

# Detener todo
docker compose down

# Detener y borrar datos
docker compose down -v
```

---

**Estado:** Fase 1 completada ✅  
**Siguiente paso:** Configurar cuenta admin en Chatwoot  
**Creado:** 2024-12-18  
