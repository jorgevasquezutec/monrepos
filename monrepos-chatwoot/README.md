# 🦜 Chatwoot para Alpaca Mon Repos

Plataforma de customer engagement para gestionar mensajes de WhatsApp, con soporte para agentes humanos y bot.

## 📋 Requisitos

- Docker Desktop instalado
- 4GB RAM mínimo para Docker
- Puerto 3001 disponible

## 🚀 Instalación Rápida

### 1. Crear archivo .env

```bash
cp .env.example .env
```

### 2. Generar SECRET_KEY_BASE

```bash
openssl rand -hex 64
```

Copia el resultado y pégalo en `.env` en la línea `SECRET_KEY_BASE=`

### 3. Iniciar Chatwoot

```bash
docker-compose up -d
```

### 4. Preparar la base de datos (solo la primera vez)

```bash
docker exec -it chatwoot_web bundle exec rails db:chatwoot_prepare
```

### 5. Acceder a Chatwoot

Abre en tu navegador: **http://localhost:3001**

## 👤 Crear Cuenta de Admin

La primera vez que entres, Chatwoot te pedirá crear una cuenta de administrador.

1. Ingresa un email y contraseña
2. Configura el nombre de tu empresa
3. ¡Listo!

## 📱 Conectar WhatsApp

### Opción A: Usar WhatsApp Cloud API (Recomendado)

1. Ve a **Configuración** → **Inboxes** → **Añadir Inbox**
2. Selecciona **WhatsApp**
3. Elige **WhatsApp Cloud**
4. Ingresa tus credenciales de Meta:
   - Phone Number ID
   - Business Account ID
   - API Key (Access Token)
5. Configura el Webhook URL en Meta Dashboard:
   ```
   https://TU_DOMINIO/webhooks/whatsapp/TU_INBOX_ID
   ```

### Opción B: Conectar con tu Bot existente

El bot de Mon Repos puede enviar mensajes a Chatwoot cuando necesita escalar:

```javascript
// En tu bot, cuando el cliente pide hablar con humano:
await axios.post('http://localhost:3001/api/v1/accounts/1/conversations', {
  contact: { phone_number: clientePhone },
  message: { content: 'Cliente solicita atención humana' }
}, {
  headers: { 'api_access_token': 'TU_API_TOKEN_DE_CHATWOOT' }
});
```

## 🔧 Comandos Útiles

```bash
# Ver logs
docker-compose logs -f

# Reiniciar
docker-compose restart

# Detener
docker-compose down

# Detener y eliminar datos
docker-compose down -v

# Actualizar Chatwoot
docker-compose pull
docker-compose up -d
```

## 📁 Estructura

```
monrepos-chatwoot/
├── docker-compose.yml    # Configuración de Docker
├── .env.example          # Variables de entorno ejemplo
├── .env                  # Variables de entorno (crear)
└── README.md             # Esta guía
```

## 🌐 Producción

Para usar en producción:

1. **Dominio**: Necesitas un dominio con HTTPS (ej: chat.monrepos-peru.com)
2. **Hosting**: VPS con Docker (ej: DigitalOcean, AWS, Render)
3. **SSL**: Configurar nginx con Let's Encrypt

### Variables para producción

```env
FRONTEND_URL=https://chat.monrepos-peru.com
SMTP_ADDRESS=tu_servidor_smtp
```

## 📊 Arquitectura con el Bot

```
┌─────────────────────────────────────────────────────────────┐
│                    FLUJO DE MENSAJES                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   Cliente WhatsApp                                          │
│         │                                                    │
│         ▼                                                    │
│   Meta Cloud API (Webhook)                                  │
│         │                                                    │
│         ├───────────────────┐                               │
│         ▼                   ▼                               │
│   ┌──────────┐       ┌──────────────┐                      │
│   │  Tu Bot  │       │  Chatwoot    │                      │
│   │ (Node.js)│◄─────►│  (Panel web) │                      │
│   └──────────┘       └──────────────┘                      │
│         │                   │                               │
│         │   "Escalar a     │                               │
│         │    humano"       │                               │
│         └──────────────────┘                               │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## 🔗 Links

- [Documentación Chatwoot](https://www.chatwoot.com/docs)
- [Chatwoot + WhatsApp](https://www.chatwoot.com/docs/product/channels/whatsapp/whatsapp-cloud)
- [API de Chatwoot](https://www.chatwoot.com/developers/api)

---

**Proyecto:** Alpaca Mon Repos  
**Fecha:** Diciembre 2024
