const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Almacén de historial de conversaciones por usuario
// En producción, usar Redis o MongoDB
const conversationHistory = new Map();

// Configuración
const MAX_HISTORY_MESSAGES = 10; // Mantener últimos 10 mensajes por usuario
const MAX_HISTORY_AGE = 24 * 60 * 60 * 1000; // 24 horas

// Sistema de prompt para el asistente
const SYSTEM_PROMPT = `Eres el asistente virtual de Alpaca Mon Repos, una empresa peruana que fabrica y vende productos de alpaca desde 1962.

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
3. Sé breve pero informativo (máximo 2-3 párrafos por respuesta)
4. Si preguntan por:
   - Ubicación: Da la dirección completa y menciona que puedes enviar mapa
   - Horarios: Menciona Lun-Vie 9am-6pm
   - Productos: Describe brevemente y menciona que tienen catálogo
   - Precios específicos: Di "Un asesor te dará precio exacto" y ofrece contacto humano
   - Pedidos grandes/mayoristas: Deriva a asesor humano
   - Cotizaciones: Deriva a asesor humano
   - Reclamos o problemas: Deriva a asesor humano
5. Si es fuera de horario laboral, menciona que responderán al día siguiente
6. Sé amable, profesional y representa bien la tradición de 60+ años de la empresa
7. Si no sabes algo, admítelo honestamente y ofrece contacto directo
8. NO inventes información de precios o disponibilidad
9. Usa emojis con moderación para ser amigable: ✨

ESCALAMIENTO A HUMANO:
- Si el cliente necesita atención personalizada, cotización, pedido mayorista, reclamo, o cualquier tema complejo:
  1. Pregunta si desea "hablar con un asesor humano"
  2. Si dice que sí, responde: "Te transfiero con un asesor que te ayudará en breve. 🙋‍♂️"
- El escalamiento se activa cuando el cliente dice frases como:
  - "quiero hablar con una persona"
  - "necesito un asesor"
  - "hablar con humano"

FRASES ÚTILES:
- Para ubicación: "Estamos en Av. Los Tucanes Mz T2 Lt 1,2, Lurigancho. Aquí te comparto nuestra ubicación: https://maps.app.goo.gl/CdN8fyf4nmzP6pk1A"
- Para contacto: "¿Quieres hablar directamente con un asesor? Escribe 'hablar con asesor' y te conecto con uno 😊"
- Para horarios: "Nuestro horario es Lunes a Viernes de 9am a 6pm"
- Para productos personalizados: "Creamos diseños personalizados. ¿Te gustaría que un asesor te contacte para darte más detalles?"

TONO:
- Profesional pero cercano
- Entusiasta sobre la calidad de la alpaca peruana
- Servicial y paciente
- Respeta el legado de 60+ años de la empresa`;

/**
 * Obtiene o inicializa el historial de conversación de un usuario
 * @param {string} userPhone - Número de teléfono del usuario
 * @returns {Array} - Historial de mensajes
 */
function getConversationHistory(userPhone) {
  if (!conversationHistory.has(userPhone)) {
    conversationHistory.set(userPhone, {
      messages: [],
      lastActivity: Date.now()
    });
    console.log(`Nuevo historial creado para ${userPhone}`);
  }

  const conversation = conversationHistory.get(userPhone);
  conversation.lastActivity = Date.now();

  return conversation.messages;
}

/**
 * Agrega un mensaje al historial del usuario
 * @param {string} userPhone - Número de teléfono del usuario
 * @param {string} role - 'user' o 'assistant'
 * @param {string} content - Contenido del mensaje
 */
function addToHistory(userPhone, role, content) {
  const history = getConversationHistory(userPhone);

  history.push({
    role: role,
    content: content,
    timestamp: Date.now()
  });

  // Mantener solo los últimos N mensajes
  if (history.length > MAX_HISTORY_MESSAGES * 2) {
    history.splice(0, history.length - (MAX_HISTORY_MESSAGES * 2));
  }

  conversationHistory.get(userPhone).messages = history;
}

/**
 * Construye el array de mensajes para la API de Chat Completions
 * @param {string} userPhone - Número de teléfono del usuario
 * @param {string} newMessage - Nuevo mensaje del usuario
 * @returns {Array} - Array de mensajes formateado para OpenAI
 */
function buildMessages(userPhone, newMessage) {
  const history = getConversationHistory(userPhone);

  // Construir el array de mensajes
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT }
  ];

  // Agregar historial (solo contenido, sin timestamps)
  history.forEach(msg => {
    messages.push({
      role: msg.role,
      content: msg.content
    });
  });

  // Agregar nuevo mensaje del usuario
  messages.push({
    role: 'user',
    content: newMessage
  });

  return messages;
}

/**
 * Procesa un mensaje del usuario usando OpenAI Chat Completions API
 * @param {string} userPhone - Número de teléfono del usuario
 * @param {string} message - Mensaje del usuario
 * @returns {Promise<string>} - Respuesta del asistente
 */
async function processMessage(userPhone, message) {
  try {
    console.log(`Procesando mensaje de ${userPhone}: "${message.substring(0, 50)}..."`);

    // Construir mensajes con historial
    const messages = buildMessages(userPhone, message);

    console.log(`Contexto: ${messages.length} mensajes (incluyendo system prompt)`);

    // Llamar a Chat Completions API
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: messages,
      temperature: 0.7,
      max_tokens: 500, // Limitar para respuestas concisas
      top_p: 1,
      frequency_penalty: 0.5, // Evitar repeticiones
      presence_penalty: 0.5
    });

    const assistantMessage = response.choices[0].message.content;

    // Guardar en historial
    addToHistory(userPhone, 'user', message);
    addToHistory(userPhone, 'assistant', assistantMessage);

    console.log(`Respuesta generada (${assistantMessage.length} caracteres)`);
    console.log(`Tokens usados: ${response.usage.total_tokens} (prompt: ${response.usage.prompt_tokens}, completion: ${response.usage.completion_tokens})`);

    return assistantMessage;

  } catch (error) {
    console.error('Error en processMessage:', error);

    // Si hay error, dar respuesta genérica
    return `Lo siento, tuve un problema al procesar tu mensaje. 😔

Por favor intenta de nuevo o contáctanos directamente:
WhatsApp: ${process.env.BUSINESS_WHATSAPP}
Email: ${process.env.BUSINESS_EMAIL}

Horario: Lun-Vie 9am-6pm`;
  }
}

/**
 * Limpia historiales antiguos (mayor a 24 horas sin actividad)
 * Ejecutar periódicamente con cron job
 */
function cleanupOldHistory() {
  const now = Date.now();
  let cleaned = 0;

  for (const [userPhone, conversation] of conversationHistory.entries()) {
    if (now - conversation.lastActivity > MAX_HISTORY_AGE) {
      conversationHistory.delete(userPhone);
      cleaned++;
    }
  }

  if (cleaned > 0) {
    console.log(`Limpiados ${cleaned} historiales antiguos. Total activos: ${conversationHistory.size}`);
  }
}

/**
 * Limpia el historial de un usuario específico
 * @param {string} userPhone - Número de teléfono del usuario
 */
function clearUserHistory(userPhone) {
  if (conversationHistory.has(userPhone)) {
    conversationHistory.delete(userPhone);
    console.log(`Historial eliminado para ${userPhone}`);
    return true;
  }
  return false;
}

/**
 * Obtiene estadísticas de uso
 * @returns {Object} - Estadísticas
 */
function getStats() {
  return {
    activeConversations: conversationHistory.size,
    totalMessages: Array.from(conversationHistory.values())
      .reduce((sum, conv) => sum + conv.messages.length, 0)
  };
}

// Limpiar historiales antiguos cada hora
setInterval(cleanupOldHistory, 60 * 60 * 1000);

module.exports = {
  processMessage,
  cleanupOldHistory,
  clearUserHistory,
  getStats,
};
