/**
 * Servicio para comunicarse con la API de Chatwoot
 * Permite enviar mensajes y gestionar conversaciones
 */
const axios = require('axios');

const CHATWOOT_URL = process.env.CHATWOOT_URL || 'http://localhost:3001';
const API_TOKEN = process.env.CHATWOOT_API_TOKEN;
const ACCOUNT_ID = process.env.CHATWOOT_ACCOUNT_ID || '1';

// Cliente axios configurado para Chatwoot
const api = axios.create({
    baseURL: `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}`,
    headers: {
        'api_access_token': API_TOKEN,
        'Content-Type': 'application/json'
    }
});

/**
 * Envía un mensaje en una conversación
 * @param {number} conversationId - ID de la conversación en Chatwoot
 * @param {string} content - Contenido del mensaje
 * @param {boolean} isPrivate - Si es nota privada (solo visible para agentes)
 */
async function sendMessage(conversationId, content, isPrivate = false) {
    try {
        const response = await api.post(`/conversations/${conversationId}/messages`, {
            content,
            message_type: 'outgoing',
            private: isPrivate
        });

        console.log(`Mensaje enviado en conversación ${conversationId}`);
        return response.data;

    } catch (error) {
        console.error('Error enviando mensaje a Chatwoot:', error.response?.data || error.message);
        throw error;
    }
}

/**
 * Asigna una conversación a un agente específico
 * @param {number} conversationId - ID de la conversación
 * @param {number} agentId - ID del agente (null para desasignar)
 */
async function assignToAgent(conversationId, agentId) {
    try {
        const response = await api.post(`/conversations/${conversationId}/assignments`, {
            assignee_id: agentId
        });

        console.log(`Conversación ${conversationId} asignada a agente ${agentId}`);
        return response.data;

    } catch (error) {
        console.error('Error asignando agente:', error.response?.data || error.message);
        throw error;
    }
}

/**
 * Cambia el estado de una conversación
 * @param {number} conversationId - ID de la conversación
 * @param {string} status - 'open', 'resolved', 'pending', 'snoozed'
 */
async function updateStatus(conversationId, status) {
    try {
        const response = await api.post(`/conversations/${conversationId}/toggle_status`, {
            status
        });

        console.log(`Conversación ${conversationId} cambiada a ${status}`);
        return response.data;

    } catch (error) {
        console.error('Error actualizando estado:', error.response?.data || error.message);
        throw error;
    }
}

/**
 * Agrega etiquetas a una conversación
 * @param {number} conversationId - ID de la conversación
 * @param {Array<string>} labels - Array de etiquetas
 */
async function addLabels(conversationId, labels) {
    try {
        const response = await api.post(`/conversations/${conversationId}/labels`, {
            labels
        });

        console.log(`Etiquetas agregadas a conversación ${conversationId}`);
        return response.data;

    } catch (error) {
        console.error('Error agregando etiquetas:', error.response?.data || error.message);
        throw error;
    }
}

/**
 * Obtiene información de una conversación
 * @param {number} conversationId - ID de la conversación
 */
async function getConversation(conversationId) {
    try {
        const response = await api.get(`/conversations/${conversationId}`);
        return response.data;

    } catch (error) {
        console.error('Error obteniendo conversación:', error.response?.data || error.message);
        throw error;
    }
}

/**
 * Obtiene lista de agentes disponibles
 */
async function getAgents() {
    try {
        const response = await api.get('/agents');
        return response.data;

    } catch (error) {
        console.error('Error obteniendo agentes:', error.response?.data || error.message);
        throw error;
    }
}

/**
 * Activa/desactiva el indicador de "escribiendo..." en una conversación
 * @param {number} conversationId - ID de la conversación
 * @param {string} status - 'on' para activar, 'off' para desactivar
 */
async function toggleTypingIndicator(conversationId, status = 'on') {
    try {
        const response = await api.post(`/conversations/${conversationId}/toggle_typing_status`, {
            typing_status: status
        });

        console.log(`Typing indicator ${status} en conversación ${conversationId}`);
        return response.data;

    } catch (error) {
        // No hacer throw, el typing indicator no es crítico
        console.error('Error en typing indicator:', error.response?.data || error.message);
        return null;
    }
}

module.exports = {
    sendMessage,
    assignToAgent,
    updateStatus,
    addLabels,
    getConversation,
    getAgents,
    toggleTypingIndicator
};
