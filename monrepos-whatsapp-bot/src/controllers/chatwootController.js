/**
 * Controlador para webhooks de Chatwoot
 * Recibe eventos cuando hay nuevos mensajes y responde con el bot
 */
const assistantService = require('../services/assistantService');
const chatwootService = require('../services/chatwootService');
const metaService = require('../services/metaService');

// Palabras clave que activan escalamiento a humano
const ESCALATION_KEYWORDS = [
    'hablar con humano',
    'hablar con asesor',
    'hablar con persona',
    'agente humano',
    'quiero un asesor',
    'necesito un asesor',
    'persona real',
    'hablar con alguien',
    'talk to human',
    'speak to agent',
    'real person'
];

/**
 * Verifica si el mensaje solicita escalamiento a humano
 */
function needsEscalation(message) {
    const lowerMessage = message.toLowerCase();
    return ESCALATION_KEYWORDS.some(keyword => lowerMessage.includes(keyword));
}

/**
 * Controlador principal del webhook de Chatwoot
 */
async function handleChatwootWebhook(req, res) {
    try {
        // Responder inmediatamente a Chatwoot
        res.sendStatus(200);

        const event = req.body;

        // Log del evento recibido
        console.log(`\nWebhook Chatwoot: ${event.event}`);

        // Solo procesar mensajes entrantes (del cliente)
        if (event.event !== 'message_created') {
            console.log('Evento ignorado (no es message_created)');
            return;
        }

        // Solo procesar mensajes incoming (del cliente, no del bot/agente)
        if (event.message_type !== 'incoming') {
            console.log('Mensaje ignorado (no es incoming)');
            return;
        }

        // Extraer información del mensaje
        const conversationId = event.conversation?.id;
        const messageContent = event.content;
        const senderPhone = event.sender?.phone_number || event.sender?.identifier;
        const senderName = event.sender?.name || 'Cliente';
        // source_id es el wamid de WhatsApp (necesario para typing indicator)
        const whatsappMessageId = event.source_id;
        // Chatwoot envía el assignee en meta.assignee, no directamente como assignee_id
        const assignee = event.conversation?.meta?.assignee;
        const assigneeId = assignee?.id;
        const assigneeName = assignee?.name;
        const conversationStatus = event.conversation?.status;
        const conversationLabels = event.conversation?.labels || [];

        // Validar que tenemos los datos necesarios
        if (!conversationId || !messageContent) {
            console.log('Mensaje sin conversationId o content');
            return;
        }

        console.log(`Mensaje de ${senderName} (${senderPhone}): "${messageContent.substring(0, 50)}..."`);
        console.log(`Asignado a: ${assigneeName || 'nadie'} (id: ${assigneeId || 'ninguno'})`);

        // Si la conversación tiene un agente humano asignado, NO responder
        if (assigneeId) {
            console.log(`Conversación asignada a ${assigneeName} (${assigneeId}), bot NO responde`);
            return;
        }

        // Si la conversación tiene etiqueta "escalado" o estado "pending", NO responder
        // (fue escalada y está esperando que un humano la atienda)
        if (conversationLabels.includes('escalado') || conversationStatus === 'pending') {
            console.log(`Conversación escalada (status: ${conversationStatus}, labels: ${conversationLabels.join(',')}), bot no responde`);
            return;
        }

        // Verificar si necesita escalamiento a humano
        if (needsEscalation(messageContent)) {
            console.log('Escalamiento solicitado, transfiriendo a humano...');

            // Responder con mensaje de escalamiento
            await chatwootService.sendMessage(
                conversationId,
                `¡Por supuesto! \n\nUn asesor de Alpaca Mon Repos te contactará en breve.\n\nHorario de atención: Lunes a Viernes, 9:00 AM - 6:00 PM\nTambién puedes llamar al: +51 941 194 064\n\nGracias por tu paciencia. ✨`
            );

            // Agregar etiqueta para que los agentes lo vean
            await chatwootService.addLabels(conversationId, ['escalado', 'pendiente-agente']);

            // Cambiar estado a pending para que aparezca en cola de agentes
            await chatwootService.updateStatus(conversationId, 'pending');

            console.log('Conversación escalada correctamente');
            return;
        }

        // Activar indicador "escribiendo..." en WhatsApp (y marcar como leído)
        // Esto muestra "escribiendo..." directamente al cliente en WhatsApp
        if (whatsappMessageId) {
            await metaService.markAsRead(whatsappMessageId, true);
        }

        // Procesar con IA (OpenAI)
        console.log('Procesando con IA...');
        const botResponse = await assistantService.processMessage(senderPhone, messageContent);

        // Enviar respuesta vía Chatwoot
        await chatwootService.sendMessage(conversationId, botResponse);

        console.log(`Respuesta enviada en conversación ${conversationId}`);

    } catch (error) {
        console.error('Error en webhook de Chatwoot:', error);

        // Intentar enviar mensaje de error
        try {
            const conversationId = req.body?.conversation?.id;
            if (conversationId) {
                await chatwootService.sendMessage(
                    conversationId,
                    'Lo siento, tuve un problema procesando tu mensaje. Por favor intenta de nuevo o contacta a sales@monrepos-peru.com 📧'
                );
            }
        } catch (sendError) {
            console.error('No se pudo enviar mensaje de error:', sendError);
        }
    }
}

/**
 * Endpoint de verificación (health check)
 */
function verifyChatwootWebhook(req, res) {
    res.status(200).json({
        status: 'ok',
        message: 'Chatwoot webhook endpoint ready',
        timestamp: new Date().toISOString()
    });
}

module.exports = {
    handleChatwootWebhook,
    verifyChatwootWebhook
};
