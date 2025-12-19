const axios = require('axios');

const META_API_URL = 'https://graph.facebook.com/v24.0';

/**
 * Envía un mensaje de WhatsApp usando Meta Cloud API
 * @param {string} to - Número de teléfono del destinatario (con código de país)
 * @param {string} message - Mensaje a enviar
 * @returns {Promise<Object>} - Respuesta de la API
 */
async function sendMessage(to, message) {
  try {
    const url = `${META_API_URL}/${process.env.META_PHONE_NUMBER_ID}/messages`;

    const data = {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: to,
      type: 'text',
      text: {
        preview_url: false,
        body: message
      }
    };

    const response = await axios.post(url, data, {
      headers: {
        'Authorization': `Bearer ${process.env.META_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      }
    });

    console.log('Mensaje enviado correctamente:', response.data);
    return response.data;

  } catch (error) {
    console.error('Error al enviar mensaje:', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Envía un mensaje con ubicación
 * @param {string} to - Número de teléfono del destinatario
 * @param {Object} location - {latitude, longitude, name, address}
 */
async function sendLocation(to, location) {
  try {
    const url = `${META_API_URL}/${process.env.META_PHONE_NUMBER_ID}/messages`;

    const data = {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: to,
      type: 'location',
      location: {
        latitude: location.latitude,
        longitude: location.longitude,
        name: location.name,
        address: location.address
      }
    };

    const response = await axios.post(url, data, {
      headers: {
        'Authorization': `Bearer ${process.env.META_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      }
    });

    console.log('Ubicación enviada correctamente');
    return response.data;

  } catch (error) {
    console.error('Error al enviar ubicación:', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Envía indicador de "escribiendo..." al usuario
 * Usa la API nativa de WhatsApp Cloud para mostrar el estado de escritura
 * El indicador permanece activo hasta 25 segundos o hasta que se envíe una respuesta
 * @param {string} to - Número de teléfono del destinatario
 * @returns {Promise<boolean>}
 */
async function sendTypingIndicator(to) {
  try {
    const url = `${META_API_URL}/${process.env.META_PHONE_NUMBER_ID}/messages`;

    const data = {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: to,
      typing_indicator: {
        type: 'text'
      }
    };

    await axios.post(url, data, {
      headers: {
        'Authorization': `Bearer ${process.env.META_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      }
    });

    console.log(`Indicador "escribiendo..." enviado a ${to}`);
    return true;

  } catch (error) {
    console.error('Error en typing indicator:', error.response?.data || error.message);
    // Si falla el typing indicator nativo, no bloquear el flujo
    // Podría ser que la versión de API no lo soporte
    return false;
  }
}

/**
 * Marca un mensaje como leído y opcionalmente muestra indicador de escritura
 * Según la documentación oficial de Meta, se puede combinar ambas acciones en una sola llamada.
 * El indicador de escritura se descartará cuando respondas o después de 25 segundos.
 * @param {string} messageId - ID del mensaje a marcar como leído (wamid.xxx)
 * @param {boolean} showTypingIndicator - Si true, también muestra el indicador "escribiendo..."
 */
async function markAsRead(messageId, showTypingIndicator = false) {
  try {
    const url = `${META_API_URL}/${process.env.META_PHONE_NUMBER_ID}/messages`;

    const data = {
      messaging_product: 'whatsapp',
      status: 'read',
      message_id: messageId
    };

    // Agregar typing indicator si se solicita
    if (showTypingIndicator) {
      data.typing_indicator = {
        type: 'text'
      };
    }

    const response = await axios.post(url, data, {
      headers: {
        'Authorization': `Bearer ${process.env.META_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      }
    });

    const typingMsg = showTypingIndicator ? ' + indicador escribiendo' : '';
    console.log(`Mensaje marcado como leído${typingMsg}`);
    return response.data;

  } catch (error) {
    console.error('Error al marcar mensaje como leído:', error.response?.data || error.message);
    throw error;
  }
}

module.exports = {
  sendMessage,
  sendLocation,
  sendTypingIndicator,
  markAsRead,
};
