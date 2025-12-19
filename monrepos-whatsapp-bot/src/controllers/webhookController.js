const assistantService = require('../services/assistantService');
const metaService = require('../services/metaService');

/**
 * Verificación del webhook (GET)
 * Meta/Facebook usa esto para verificar que tu servidor es legítimo
 * Según docs: https://developers.facebook.com/docs/whatsapp/cloud-api/guides/set-up-webhooks
 */
function verifyWebhook(req, res) {
  const VERIFY_TOKEN = process.env.META_WEBHOOK_VERIFY_TOKEN;

  // Parse params from the webhook verification request
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  // Check if a token and mode were sent
  if (mode && token) {
    // Check the mode and token sent are correct
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      // Respond with 200 OK and challenge token from the request
      console.log('WEBHOOK_VERIFIED');
      console.log('Webhook verificado correctamente');
      res.status(200).send(challenge);
    } else {
      // Responds with '403 Forbidden' if verify tokens do not match
      console.error('Verificación fallida - Token incorrecto');
      console.error(`   Esperado: ${VERIFY_TOKEN}`);
      console.error(`   Recibido: ${token}`);
      res.sendStatus(403);
    }
  } else {
    console.error('Verificación fallida - Faltan parámetros');
    res.sendStatus(403);
  }
}

/**
 * Controlador principal del webhook (POST)
 * Recibe mensajes de WhatsApp desde Meta
 */
async function webhookController(req, res) {
  try {
    // Log con timestamp como en la documentación oficial de Meta
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    console.log(`\n\nWebhook received ${timestamp}\n`);
    console.log(JSON.stringify(req.body, null, 2));

    // Responder inmediatamente a Meta (tienen timeout de 5 segundos)
    res.sendStatus(200);

    // Extraer información del mensaje
    const entry = req.body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const messages = value?.messages;

    // Validar que hay un mensaje
    if (!messages || messages.length === 0) {
      console.log('No hay mensajes en el webhook');
      return;
    }

    const message = messages[0];
    const from = message.from; // Número de teléfono del usuario
    const messageBody = message.text?.body;
    const messageType = message.type;

    // Solo procesar mensajes de texto
    if (messageType !== 'text') {
      console.log(`Tipo de mensaje no soportado: ${messageType}`);
      await metaService.sendMessage(
        from,
        'Lo siento, solo puedo procesar mensajes de texto por ahora. ¿En qué puedo ayudarte? 😊'
      );
      return;
    }

    // Validar que hay contenido
    if (!messageBody || messageBody.trim() === '') {
      console.log('Mensaje vacío');
      return;
    }

    console.log(`Mensaje de ${from}: ${messageBody}`);

    // Marcar mensaje como leído + mostrar indicador "escribiendo..."
    // Según documentación oficial de Meta, se pueden combinar en una sola llamada
    // El typing indicator se descarta al responder o después de 25 segundos
    await metaService.markAsRead(message.id, true);

    // Procesar con OpenAI Assistant
    const botResponse = await assistantService.processMessage(from, messageBody);

    // Enviar respuesta por WhatsApp
    await metaService.sendMessage(from, botResponse);

    console.log(`Respuesta enviada a ${from}`);

  } catch (error) {
    console.error('Error en webhook:', error);

    // Intentar enviar mensaje de error al usuario
    try {
      const from = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.from;
      if (from) {
        await metaService.sendMessage(
          from,
          'Lo siento, hubo un error temporal. Por favor intenta de nuevo en un momento o contacta directamente a sales@monrepos-peru.com 📧'
        );
      }
    } catch (sendError) {
      console.error('No se pudo enviar mensaje de error:', sendError);
    }
  }
}

module.exports = {
  webhookController,
  verifyWebhook,
};
