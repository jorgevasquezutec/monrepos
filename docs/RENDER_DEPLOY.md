# 🚀 Guía de Despliegue en Render

Basado en la documentación oficial de Meta: [Set up WhatsApp Echo Bot](https://developers.facebook.com/docs/whatsapp/cloud-api/guides/set-up-whatsapp-echo-bot)

---

## Requisitos

- ✅ Cuenta en [Render.com](https://render.com)
- ✅ Cuenta en [GitHub.com](https://github.com)
- ✅ Código del bot en un repositorio GitHub

---

## Paso 1: Preparar el Repositorio GitHub

### Opción A: Subir tu código actual a GitHub

```bash
cd /Users/jorge/Documents/proyectos/monrepos/monrepos-whatsapp-bot

# Inicializar git si no está
git init

# Agregar archivos
git add .

# Commit
git commit -m "Initial commit - WhatsApp Bot Alpaca Mon Repos"

# Crear repo en GitHub y conectar
git remote add origin https://github.com/TU_USUARIO/monrepos-whatsapp-bot.git
git branch -M main
git push -u origin main
```

### Opción B: Usar GitHub Desktop o crear directamente en GitHub

---

## Paso 2: Desplegar en Render

### 2.1 Crear Web Service

1. Ve a [render.com](https://render.com)
2. Click en **"New +"** → **"Web Service"**
3. Conecta tu cuenta de GitHub (si no lo has hecho)
4. Selecciona tu repositorio: `monrepos-whatsapp-bot`
5. Click en **"Connect"**

### 2.2 Configurar el Service

Completa estos campos:

| Campo | Valor |
|-------|-------|
| **Name** | `monrepos-whatsapp-bot` (o el que prefieras) |
| **Region** | `Oregon (US West)` o el más cercano |
| **Branch** | `main` |
| **Root Directory** | (dejar vacío) |
| **Runtime** | `Node` (detectado automáticamente) |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |
| **Instance Type** | `Free` (para empezar) |

### 2.3 Agregar Variables de Entorno

En la sección **"Environment Variables"**, agrega:

```
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
ASSISTANT_ID=asst_xxxxxxxxxxxxx
META_PHONE_NUMBER_ID=123456789
META_BUSINESS_ACCOUNT_ID=987654321
META_ACCESS_TOKEN=EAAAxxxxxxxxxx
META_WEBHOOK_VERIFY_TOKEN=mi_token_secreto_123
PORT=3000
NODE_ENV=production
BUSINESS_HOURS_START=9
BUSINESS_HOURS_END=18
BUSINESS_WHATSAPP=+51941194064
BUSINESS_EMAIL=sales@monrepos-peru.com
```

**⚠️ Importante**: Usa los valores reales de tu configuración.

### 2.4 Deploy

1. Click en **"Create Web Service"**
2. Espera que se complete el despliegue (2-5 minutos)
3. Verás los logs en tiempo real
4. Cuando veas "Your service is live 🎉", está listo

### 2.5 Obtener URL

En la parte superior verás tu URL pública:
```
https://monrepos-whatsapp-bot.onrender.com
```

**Cópiala** - la necesitarás para configurar el webhook en Meta.

---

## Paso 3: Configurar Webhook en Meta

### 3.1 Agregar URL en Meta Dashboard

1. Ve a [developers.facebook.com/apps](https://developers.facebook.com/apps)
2. Selecciona tu App
3. Ve a **WhatsApp** → **Configuration** → **Webhooks**
4. Click en **"Edit"**

### 3.2 Completar Campos

| Campo | Valor |
|-------|-------|
| **Callback URL** | `https://tu-app.onrender.com/` |
| **Verify token** | El mismo que pusiste en `META_WEBHOOK_VERIFY_TOKEN` |

Ejemplo:
```
Callback URL: https://monrepos-whatsapp-bot.onrender.com/
Verify token: mi_token_secreto_123
```

### 3.3 Verificar y Guardar

1. Click en **"Verify and save"**
2. Si todo está bien, verás ✅ **"Verified"**
3. En Render logs deberías ver: `WEBHOOK_VERIFIED`

### 3.4 Suscribirse a Mensajes

1. En la misma página de Webhooks
2. Busca **"Webhook fields"**
3. Click en **"Manage"**
4. Activa:
   - ☑️ **messages**
5. Click en **"Subscribe"**

---

## Paso 4: Probar

### 4.1 Test desde Meta Dashboard

1. En **WhatsApp** → **Configuration** → **Webhooks**
2. Busca el campo **messages**
3. Click en **"Test"**
4. Revisa los logs en Render:
   ```
   📥 Webhook received 2025-11-27 15:30:45
   {
     "object": "whatsapp_business_account",
     "entry": [...]
   }
   ```

### 4.2 Test desde WhatsApp Real

1. Abre WhatsApp en tu teléfono
2. Envía mensaje al número configurado:
   ```
   Hola
   ```
3. Deberías recibir respuesta del bot en segundos

---

## 📊 Monitorear la App

### Ver Logs en Tiempo Real

1. En Render dashboard
2. Click en tu service
3. Pestaña **"Logs"**
4. Verás todos los mensajes en tiempo real

### Comandos útiles en logs:

```
✅ Servidor corriendo en puerto 3000
📱 Webhook URL: http://localhost:3000/
WEBHOOK_VERIFIED
📥 Webhook received 2025-11-27 15:30:45
✅ Respuesta enviada a +51...
```

---

## 🔄 Actualizar la App

Cada vez que hagas cambios:

```bash
git add .
git commit -m "Descripción del cambio"
git push origin main
```

Render **automáticamente** detectará el push y redesplegará.

---

## ⚙️ Configuración Adicional de Render

### Auto-Deploy

Por defecto está activado. Para desactivar:
1. Settings → Build & Deploy
2. Desactiva "Auto-Deploy"

### Custom Domain (Opcional)

Para usar tu propio dominio:
1. Settings → Custom Domain
2. Sigue las instrucciones
3. Actualiza la URL del webhook en Meta

### Health Checks

Render automáticamente verifica que tu app esté viva:
- URL: `https://tu-app.onrender.com/`
- Cada 5 minutos
- Si falla, reinicia automáticamente

---

## 💰 Costos de Render

### Plan Free

- ✅ 750 horas/mes gratis
- ⚠️ La app se "duerme" después de 15 minutos de inactividad
- ⚠️ Primera petición después de dormir toma ~30 segundos

**Problema**: Si un usuario envía mensaje mientras duerme, puede perderse.

### Plan Starter ($7/mes)

- ✅ Nunca se duerme
- ✅ Respuestas instantáneas
- ✅ 400 horas/mes de build time
- **Recomendado para producción**

Para actualizar:
1. Dashboard → Settings → Plan
2. Selecciona "Starter"
3. Ingresa método de pago

---

## 🐛 Troubleshooting

### Webhook no se verifica

**Síntoma**: Error "Couldn't verify the URL"

**Soluciones**:
1. Verifica que la app esté corriendo (visita la URL)
2. Revisa que `META_WEBHOOK_VERIFY_TOKEN` en Render coincida con el token en Meta
3. Revisa los logs: debería aparecer el intento de verificación
4. Asegúrate de usar la URL raíz: `https://tu-app.onrender.com/` (con `/` al final)

### App se cae constantemente

**Síntoma**: En logs ves reinicios frecuentes

**Soluciones**:
1. Verifica variables de entorno (todas deben estar configuradas)
2. Revisa que `OPENAI_API_KEY` y `ASSISTANT_ID` sean válidos
3. Verifica que tienes créditos en OpenAI
4. Chequea que no hay errores de sintaxis en el código

### Respuestas lentas

**Causa**: Plan Free - App dormida

**Solución**: Actualizar a plan Starter ($7/mes)

**Workaround temporal**: Usar un servicio de "keep-alive"
- [UptimeRobot](https://uptimerobot.com/) - ping cada 5 minutos
- Gratis pero no ideal

### Build falla

**Síntoma**: "Build failed" en logs

**Soluciones**:
1. Verifica `package.json` esté en el repo
2. Asegúrate que todas las dependencias están listadas
3. Revisa que no hay errores de sintaxis
4. Build command debe ser: `npm install`

---

## 📚 Recursos

- [Render Node.js Deploy Guide](https://render.com/docs/deploy-node-express-app)
- [Meta WhatsApp Webhooks](https://developers.facebook.com/docs/whatsapp/cloud-api/guides/set-up-webhooks)
- [Render Environment Variables](https://render.com/docs/environment-variables)

---

## ✅ Checklist de Despliegue

- [ ] Código subido a GitHub
- [ ] Web Service creado en Render
- [ ] Todas las variables de entorno configuradas
- [ ] App desplegada exitosamente (ves "Your service is live")
- [ ] URL copiada
- [ ] Webhook configurado en Meta
- [ ] Webhook verificado (ves "Verified")
- [ ] Suscrito a "messages"
- [ ] Test desde Meta dashboard exitoso
- [ ] Test desde WhatsApp real exitoso
- [ ] Logs mostrando mensajes correctamente

---

**¡Listo!** Tu bot está en producción 🎉

Si tienes más de 100 conversaciones/día, considera actualizar a plan Starter para mejor rendimiento.
