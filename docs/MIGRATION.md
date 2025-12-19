# 🔄 Migración: Assistants API → Chat Completions API

## ✅ Migración Completada - Diciembre 2025

Este bot ha sido migrado de **Assistants API** (con threads persistentes) a **Chat Completions API** (stateless con historial en memoria).

---

## 🎯 ¿Por qué migrar?

### Problemas con Assistants API:
- ❌ Más caro (~$0.10 por thread)
- ❌ Latencia adicional (manejo de threads)
- ❌ Menos control sobre el contexto
- ❌ OpenAI está promoviendo Responses/Chat Completions

### Ventajas de Chat Completions:
- ✅ **80% más barato** (~$0.002 por mensaje)
- ✅ **Más rápido** (sin overhead de threads)
- ✅ **Más control** sobre el prompt y contexto
- ✅ **Recomendado por OpenAI** para casos como este
- ✅ **Más escalable** (tú manejas el estado)

---

## 📊 Comparación de Costos

### Antes (Assistants API):
- 1000 conversaciones/mes: **~$10-15**
- Thread storage: **~$2-3/mes**
- **Total: ~$12-18/mes**

### Ahora (Chat Completions):
- 1000 conversaciones/mes: **~$2-4**
- Sin storage costs
- **Total: ~$2-4/mes**

**Ahorro: 75-80%** 💰

---

## 🔧 Cambios Técnicos

### 1. Variables de Entorno

**Eliminado:**
```env
ASSISTANT_ID=asst_xxxxxxxxxxxxx
```

**Agregado:**
```env
OPENAI_MODEL=gpt-4o-mini
```

### 2. Código Actualizado

#### Antes (Assistants):
```javascript
// Crear/obtener thread
const thread = await openai.beta.threads.create();

// Agregar mensaje
await openai.beta.threads.messages.create(threadId, {
  role: 'user',
  content: message,
});

// Ejecutar asistente
const run = await openai.beta.threads.runs.create(threadId, {
  assistant_id: process.env.ASSISTANT_ID,
});

// Esperar respuesta...
```

#### Ahora (Chat Completions):
```javascript
// Construir mensajes con historial
const messages = [
  { role: 'system', content: SYSTEM_PROMPT },
  ...conversationHistory,
  { role: 'user', content: message }
];

// Llamar directamente
const response = await openai.chat.completions.create({
  model: 'gpt-4o-mini',
  messages: messages,
  temperature: 0.7,
  max_tokens: 500
});
```

---

## 💾 Gestión de Historial

### Sistema Implementado:

```javascript
// Estructura de datos
conversationHistory = Map {
  '+51941194064': {
    messages: [
      { role: 'user', content: 'Hola', timestamp: 1234567890 },
      { role: 'assistant', content: 'Hola! ...', timestamp: 1234567891 }
    ],
    lastActivity: 1234567891
  }
}
```

### Características:
- ✅ Mantiene últimos **10 mensajes** por usuario
- ✅ Limpieza automática después de **24 horas** sin actividad
- ✅ Almacenamiento en **memoria** (rápido)
- ✅ Fácil migrar a **Redis/MongoDB** para producción

---

## 🚀 Próximos Pasos (Opcional)

### Para Escalar a Miles de Usuarios:

#### 1. Migrar a Redis (Recomendado)
```bash
npm install redis
```

```javascript
const redis = require('redis');
const client = redis.createClient();

// Guardar historial
await client.set(
  `chat:${userPhone}`,
  JSON.stringify(messages),
  'EX',
  86400 // 24 horas
);

// Obtener historial
const history = await client.get(`chat:${userPhone}`);
```

**Ventajas:**
- Persistente entre reinicios
- Compartido entre instancias
- TTL automático

#### 2. Agregar Vector Store para FAQs

```bash
npm install @pinecone-database/pinecone
```

```javascript
// Para búsqueda semántica en catálogos
const embedding = await openai.embeddings.create({
  model: "text-embedding-3-small",
  input: userQuestion,
});

// Buscar productos similares
const results = await vectorStore.query(embedding);
```

**Casos de uso:**
- Búsqueda inteligente en catálogo
- FAQs automáticas
- Recomendaciones de productos

#### 3. Implementar Rate Limiting

```javascript
// Limitar a 10 mensajes por usuario por minuto
const rateLimit = new Map();

function checkRateLimit(userPhone) {
  const now = Date.now();
  const userLimit = rateLimit.get(userPhone) || { count: 0, resetTime: now + 60000 };
  
  if (now > userLimit.resetTime) {
    userLimit.count = 0;
    userLimit.resetTime = now + 60000;
  }
  
  if (userLimit.count >= 10) {
    return false; // Bloqueado
  }
  
  userLimit.count++;
  rateLimit.set(userPhone, userLimit);
  return true;
}
```

---

## 🧪 Testing

### Probar Localmente:

```bash
# 1. Actualizar .env (eliminar ASSISTANT_ID, agregar OPENAI_MODEL)
npm run dev

# 2. En otra terminal:
ngrok http 3000

# 3. Actualizar webhook en Meta con URL de ngrok

# 4. Enviar mensajes de prueba:
# - "Hola"
# - "¿Qué productos tienen?"
# - "¿Dónde están ubicados?"
```

### Verificar Logs:

```
💬 Procesando mensaje de +51941194064: "Hola"
📊 Contexto: 2 mensajes (incluyendo system prompt)
✅ Respuesta generada (150 caracteres)
💰 Tokens usados: 450 (prompt: 350, completion: 100)
```

---

## 📈 Monitoreo de Costos

### Ver uso en OpenAI:
1. https://platform.openai.com/usage
2. Filtrar por modelo: `gpt-4o-mini`
3. Ver costos diarios

### Estimaciones:
- **Input**: ~350 tokens por mensaje = $0.00005
- **Output**: ~100 tokens por respuesta = $0.00006
- **Total por mensaje**: ~$0.0001

**1000 mensajes = $0.10** (vs $10-15 con Assistants)

---

## 🐛 Troubleshooting

### "Model not found"
- Verifica que `OPENAI_MODEL=gpt-4o-mini` esté en `.env`
- Modelos válidos: `gpt-4o-mini`, `gpt-4o`, `gpt-4-turbo`

### Respuestas sin contexto
- Verifica que el historial se esté guardando
- Check logs: `📊 Contexto: X mensajes`
- El historial dura 24 horas, luego se limpia

### Costos altos
- Reduce `MAX_HISTORY_MESSAGES` (actualmente 10)
- Reduce `max_tokens` (actualmente 500)
- Implementa rate limiting

### Memoria alta
- Implementa Redis para historial persistente
- Reduce `MAX_HISTORY_AGE` (actualmente 24h)
- Monitorea `conversationHistory.size`

---

## 📚 Recursos

- [OpenAI Chat Completions Docs](https://platform.openai.com/docs/guides/text-generation)
- [Responses API Guide](https://platform.openai.com/docs/guides/responses)
- [Redis Quick Start](https://redis.io/docs/getting-started/)
- [Pinecone Vector DB](https://www.pinecone.io/)

---

## ✅ Checklist de Migración

- [x] Código actualizado a Chat Completions
- [x] Sistema de historial en memoria implementado
- [x] Variables de entorno actualizadas
- [x] Limpieza automática de historial antiguo
- [ ] Actualizar `.env` en producción (Render)
- [ ] Desplegar nueva versión
- [ ] Probar conversaciones con historial
- [ ] Monitorear costos primera semana
- [ ] (Opcional) Migrar a Redis si >500 usuarios activos

---

**Migración completada el:** 1 de Diciembre de 2025  
**Versión:** 2.0.0  
**Sistema:** Chat Completions API con historial en memoria
