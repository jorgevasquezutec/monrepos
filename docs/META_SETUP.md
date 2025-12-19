# 📱 Guía de Configuración: Meta/Facebook WhatsApp Cloud API

Ya que tienes tu cuenta de Facebook Business, ahora configuraremos WhatsApp.

## Paso 1: Crear App en Facebook

1. Ve a [developers.facebook.com](https://developers.facebook.com)
2. Click en **"My Apps"** → **"Create App"**
3. Selecciona tipo: **"Business"**
4. Completa:
   - **App name**: Alpaca Mon Repos Bot
   - **App contact email**: sales@monrepos-peru.com
   - **Business account**: Selecciona tu cuenta business
5. Click en **"Create App"**

## Paso 2: Agregar WhatsApp Product

1. En el Dashboard de tu App, busca **"WhatsApp"**
2. Click en **"Set up"** o **"Add to app"**
3. Acepta los términos

## Paso 3: Configurar Número de WhatsApp

### Opción A: Número de Prueba (Gratis - Para Testing)

1. Ve a **WhatsApp** → **Getting Started**
2. Verás un número de prueba (ej: +1 555 XXX XXXX)
3. Sigue las instrucciones para agregar tu número como destinatario de prueba
4. Envía un mensaje desde tu WhatsApp al número de prueba
5. **Limitación**: Solo puedes enviar mensajes a 5 números registrados

### Opción B: Tu Propio Número (Recomendado para Producción)

1. Ve a **WhatsApp** → **Getting Started** → **Add phone number**
2. Click en **"Add phone number"**
3. Opciones:
   - **Usar número existente**: +51 941 194 064
   - **Conseguir nuevo número**: Meta te provee uno
4. **Verificación por SMS**:
   - Ingresa el número
   - Recibirás un código SMS
   - Ingresa el código
5. **Espera aprobación**: 5-10 minutos

⚠️ **IMPORTANTE**: Si usas +51 941 194 064, ese número **dejará de funcionar en WhatsApp normal** y solo funcionará para la API Business.

## Paso 4: Obtener Credenciales

### Phone Number ID

1. Ve a **WhatsApp** → **Getting Started**
2. Busca sección **"Phone number ID"**
3. Copia el ID (números largos, ej: `109876543210`)
4. Pégalo en `.env` → `META_PHONE_NUMBER_ID`

### WhatsApp Business Account ID

1. En la misma sección, busca **"WhatsApp Business Account ID"**
2. Cópialo
3. Pégalo en `.env` → `META_BUSINESS_ACCOUNT_ID`

### Temporary Access Token

1. Busca **"Temporary access token"**
2. Cópialo (empieza con `EAAA...`)
3. **NO uses este en producción** (expira en 24 horas)
4. Para testing inicial, pégalo en `.env` → `META_ACCESS_TOKEN`

## Paso 5: Crear Permanent Access Token

⚠️ **Necesario para producción**

### Método 1: Via System Users (Recomendado)

1. Ve a **Meta Business Suite** → [business.facebook.com](https://business.facebook.com)
2. Ve a **Settings** → **System Users**
3. Click en **"Add"**
4. Nombre: "WhatsApp Bot"
5. Role: **Admin**
6. Click en **"Create system user"**
7. Click en **"Add Assets"**
8. Selecciona tu App de WhatsApp
9. Activa permisos:
   - ☑️ **whatsapp_business_messaging**
   - ☑️ **whatsapp_business_management**
10. Click en **"Generate New Token"**
11. Selecciona tu App
12. Expiration: **Never** (nunca expira)
13. **Copia el token** (solo lo verás una vez)
14. Pégalo en `.env` → `META_ACCESS_TOKEN`

### Método 2: Via App Settings (Alternativa)

1. Ve a tu App en [developers.facebook.com](https://developers.facebook.com)
2. **Settings** → **Basic**
3. Copia **App ID** y **App Secret**
4. Haz una llamada a la API (ver script abajo)

## Paso 6: Configurar Webhook

Tu servidor debe estar **corriendo en HTTPS público**.

### Para Testing: Usar ngrok

```bash
# Terminal 1: Inicia tu servidor
npm run dev

# Terminal 2: Expón con ngrok
ngrok http 3000
```

Copia la URL HTTPS (ej: `https://abc123.ngrok.io`)

### Configurar Webhook en Meta

1. Ve a **WhatsApp** → **Configuration** → **Webhook**
2. Click en **"Edit"**
3. Completa:
   - **Callback URL**: `https://tu-dominio.com/webhook/whatsapp`
   - **Verify token**: Crea uno secreto (ej: `mi_token_super_secreto_123`)
4. Click en **"Verify and save"**
5. Si todo está bien, verás ✅ **Verified**

### Suscribirse a Mensajes

1. En la misma sección de Webhook
2. Click en **"Manage"**
3. Busca sección **"Webhook fields"**
4. Activa:
   - ☑️ **messages**
5. Click en **"Subscribe"**

## Paso 7: Tu `.env` Final

Debería verse así:

```env
# OpenAI
OPENAI_API_KEY=sk-proj-abc123...
ASSISTANT_ID=asst_xyz789...

# Meta/Facebook WhatsApp
META_PHONE_NUMBER_ID=109876543210
META_BUSINESS_ACCOUNT_ID=987654321
META_ACCESS_TOKEN=EAAaBbCc...DdEeFf
META_WEBHOOK_VERIFY_TOKEN=mi_token_super_secreto_123

# Server
PORT=3000
NODE_ENV=development

# Empresa
BUSINESS_HOURS_START=9
BUSINESS_HOURS_END=18
BUSINESS_WHATSAPP=+51941194064
BUSINESS_EMAIL=sales@monrepos-peru.com
```

## 🧪 Probar la Integración

### Test 1: Webhook Verification

```bash
curl "http://localhost:3000/webhook/whatsapp?hub.mode=subscribe&hub.verify_token=mi_token_super_secreto_123&hub.challenge=CHALLENGE_ACCEPTED"
```

Deberías ver: `CHALLENGE_ACCEPTED`

### Test 2: Enviar Mensaje de Prueba

1. Abre WhatsApp en tu teléfono
2. Envía mensaje al número configurado:
   ```
   Hola
   ```
3. Revisa logs del servidor
4. Deberías recibir respuesta del bot en WhatsApp

### Test 3: Verificar que Funciona Todo

Envía estos mensajes:
1. ✅ "Hola"
2. ✅ "¿Qué productos tienen?"
3. ✅ "¿Dónde están ubicados?"
4. ✅ "Quiero hacer un pedido grande"

## 📊 Monitorear en Meta

1. Ve a **WhatsApp** → **Insights**
2. Verás:
   - Mensajes enviados
   - Mensajes recibidos
   - Errores
   - Costos

## 💰 Costos de Meta WhatsApp Cloud API

- ✅ **Primeras 1000 conversaciones/mes**: GRATIS
- Después:
  - Conversaciones iniciadas por usuario: **$0.005 - $0.01**
  - Conversaciones iniciadas por negocio: **$0.02 - $0.05**
- Región Perú: ~$0.01 por conversación

**Mucho más barato que Twilio ($0.005 vs $0.03)**

## 🆘 Troubleshooting

### Webhook no se verifica

**Error**: "Invalid verify token"
- Verifica que `META_WEBHOOK_VERIFY_TOKEN` en `.env` coincida exactamente
- No debe tener espacios extras
- Reinicia el servidor después de cambiar `.env`

**Error**: "URL couldn't be validated"
- Tu servidor debe estar en HTTPS (no HTTP)
- Usa ngrok para testing
- Verifica que el servidor está corriendo

### No recibo mensajes

1. **Verifica suscripción**:
   - Ve a Webhook → Manage
   - Asegúrate de estar suscrito a "messages"

2. **Revisa logs**:
   ```bash
   # En tu servidor deberías ver:
   📥 Webhook recibido: {...}
   ```

3. **Prueba con curl**:
   ```bash
   curl -X POST http://localhost:3000/webhook/whatsapp \
     -H "Content-Type: application/json" \
     -d '{"entry":[{"changes":[{"value":{"messages":[{"from":"1234567890","text":{"body":"Test"}}]}}]}]}'
   ```

### Mensajes no se envían

**Error**: "Invalid access token"
- Token expirado (si usas temporary)
- Crea un Permanent Access Token

**Error**: "Phone number not registered"
- Registra el número en WhatsApp Business

**Error**: "Message rejected"
- El destinatario debe haber enviado mensaje primero (en últimas 24h)
- En producción, necesitas Message Templates aprobados

## 🚀 Siguiente Paso: Despliegue

Una vez que todo funciona localmente, despliega en:
- **Railway** (recomendado)
- **Render**
- **Heroku**
- **AWS/Azure**

Recuerda actualizar la URL del webhook en Meta después de desplegar.

## 📚 Recursos

- [WhatsApp Cloud API Docs](https://developers.facebook.com/docs/whatsapp/cloud-api)
- [Getting Started Guide](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started)
- [Webhooks Reference](https://developers.facebook.com/docs/whatsapp/cloud-api/webhooks/components)
- [Pricing](https://developers.facebook.com/docs/whatsapp/pricing)

---

✅ Una vez configurado, tu bot está listo para usar!
