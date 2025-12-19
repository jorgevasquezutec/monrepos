/**
 * Verifica si está dentro del horario de atención
 * @returns {boolean}
 */
function isBusinessHours() {
  const now = new Date();
  const hour = now.getHours();
  const day = now.getDay(); // 0=Domingo, 6=Sábado
  
  const startHour = parseInt(process.env.BUSINESS_HOURS_START) || 9;
  const endHour = parseInt(process.env.BUSINESS_HOURS_END) || 18;
  
  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= startHour && hour < endHour;
  
  return isWeekday && isWorkingHour;
}

/**
 * Formatea un número de teléfono
 * @param {string} phone - Número de teléfono
 * @returns {string} - Número formateado
 */
function formatPhone(phone) {
  // Remover espacios, guiones, paréntesis
  return phone.replace(/[\s\-\(\)]/g, '');
}

/**
 * Logger mejorado con timestamp
 */
const logger = {
  info: (message, ...args) => {
    console.log(`[${new Date().toISOString()}] ${message}`, ...args);
  },
  error: (message, ...args) => {
    console.error(`[${new Date().toISOString()}] ${message}`, ...args);
  },
  warn: (message, ...args) => {
    console.warn(`[${new Date().toISOString()}] ${message}`, ...args);
  },
  success: (message, ...args) => {
    console.log(`[${new Date().toISOString()}] ${message}`, ...args);
  }
};

module.exports = {
  isBusinessHours,
  formatPhone,
  logger,
};
