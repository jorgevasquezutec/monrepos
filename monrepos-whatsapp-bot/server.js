require('dotenv').config();
const express = require('express');
const { webhookController, verifyWebhook } = require('./src/controllers/webhookController');
const { handleChatwootWebhook, verifyChatwootWebhook } = require('./src/controllers/chatwootController');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Root endpoint - Según docs oficiales de Meta, puede servir como webhook
app.get('/', (req, res) => {
  // Si es una verificación de webhook, manejarla
  if (req.query['hub.mode'] && req.query['hub.verify_token']) {
    return verifyWebhook(req, res);
  }

  // Si no, mostrar status
  res.json({
    status: 'online',
    service: 'Alpaca Mon Repos WhatsApp Bot',
    timestamp: new Date().toISOString(),
    version: '2.1.0',
    chatwoot: process.env.CHATWOOT_URL ? 'configured' : 'not configured'
  });
});

// POST endpoint para recibir mensajes (ruta raíz como en docs de Meta)
app.post('/', webhookController);

// Rutas alternativas (por compatibilidad con Meta)
app.get('/webhook/whatsapp', verifyWebhook);
app.post('/webhook/whatsapp', webhookController);

// ===== RUTAS CHATWOOT =====
// Webhook para recibir eventos de Chatwoot
app.get('/webhook/chatwoot', verifyChatwootWebhook);
app.post('/webhook/chatwoot', handleChatwootWebhook);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\nServidor corriendo en puerto ${PORT}`);
  console.log(`Webhook Meta: http://localhost:${PORT}/webhook/whatsapp`);
  console.log(`🦜 Webhook Chatwoot: http://localhost:${PORT}/webhook/chatwoot`);
  console.log(`Modelo OpenAI: ${process.env.OPENAI_MODEL || 'gpt-4o-mini'}`);
  console.log(`🔐 Verify Token: ${process.env.META_WEBHOOK_VERIFY_TOKEN ? '✓ Configurado' : '✗ Falta configurar'}`);
  console.log(`Sistema: Chat Completions API + Chatwoot`);
  console.log(`\nEsperando mensajes...\n`);
});

module.exports = app;

