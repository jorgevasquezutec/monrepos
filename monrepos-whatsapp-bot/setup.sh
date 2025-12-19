#!/bin/bash

# Script para configurar el chatbot de WhatsApp
echo "🤖 Configuración del Chatbot WhatsApp - Alpaca Mon Repos"
echo "=========================================================="
echo ""

# Verificar si existe .env
if [ ! -f .env ]; then
    echo "❌ No se encuentra el archivo .env"
    echo "📋 Copiando .env.example a .env..."
    cp .env.example .env
    echo "✅ Archivo .env creado"
fi

echo "📝 Por favor completa los siguientes datos en el archivo .env:"
echo ""
echo "1. 🔑 OpenAI API Key:"
echo "   - Ve a: https://platform.openai.com/api-keys"
echo "   - Crea una nueva API key"
echo "   - Cópiala en OPENAI_API_KEY"
echo ""
echo "2. 🤖 OpenAI Assistant ID:"
echo "   - Ve a: https://platform.openai.com/assistants"
echo "   - Crea un nuevo asistente (ver README.md para instrucciones)"
echo "   - Copia el Assistant ID en ASSISTANT_ID"
echo ""
echo "3. 📱 Meta/Facebook WhatsApp:"
echo "   - Ve a: https://developers.facebook.com"
echo "   - Configura tu App de WhatsApp Business"
echo "   - Obtén: Phone Number ID, Access Token"
echo "   - Configúralos en .env"
echo ""
echo "4. 🔐 Webhook Verify Token:"
echo "   - Crea un token secreto cualquiera (ej: 'mi_token_123')"
echo "   - Úsalo en META_WEBHOOK_VERIFY_TOKEN"
echo ""

# Abrir .env en el editor
if command -v code &> /dev/null; then
    echo "📝 Abriendo .env en VS Code..."
    code .env
elif command -v nano &> /dev/null; then
    echo "📝 Abriendo .env en nano..."
    nano .env
else
    echo "⚠️  Por favor edita manualmente el archivo .env"
fi

echo ""
echo "✅ Una vez configurado el .env, ejecuta:"
echo "   npm run dev"
echo ""
echo "📚 Consulta el README.md para más información"
