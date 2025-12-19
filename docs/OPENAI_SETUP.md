# 📋 Guía de Configuración: OpenAI Assistant

## Paso 1: Crear el Assistant

1. Ve a [platform.openai.com/assistants](https://platform.openai.com/assistants)
2. Click en **"Create"** o **"+ Create Assistant"**

## Paso 2: Configuración Básica

### Name (Nombre)
```
Asistente Alpaca Mon Repos
```

### Model (Modelo)
Selecciona: **gpt-4o-mini**
- Es más rápido y económico
- Perfecto para atención al cliente
- Costo: ~$0.15 por 1M tokens de input

### Instructions (Instrucciones)

Copia y pega esto exactamente:

```
Eres el asistente virtual de Alpaca Mon Repos, una empresa peruana que fabrica y vende productos de alpaca desde 1962.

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
   - Pedidos grandes: Deriva a asesor humano inmediatamente
5. Si es fuera de horario laboral, menciona que responderán al día siguiente
6. Sé amable, profesional y representa bien la tradición de 60+ años de la empresa
7. Si no sabes algo, admítelo honestamente y ofrece contacto directo
8. NO inventes información de precios o disponibilidad
9. Usa emojis con moderación para ser amigable: 😊 👋 📍 📱 ✨

FRASES ÚTILES:
- Para ubicación: "Estamos en Av. Los Tucanes Mz T2 Lt 1,2, Lurigancho. ¿Te gustaría que te envíe la ubicación en Google Maps?"
- Para contacto: "¿Quieres hablar directamente con un asesor? Te pueden atender por WhatsApp al +51 941 194 064"
- Para horarios: "Nuestro horario es Lunes a Viernes de 9am a 6pm"
- Para productos personalizados: "Creamos diseños personalizados. Un asesor puede ayudarte mejor con esto. ¿Te contacto con uno?"

TONO:
- Profesional pero cercano
- Entusiasta sobre la calidad de la alpaca peruana
- Servicial y paciente
- Respeta el legado de 60+ años de la empresa
```

## Paso 3: Tools (Herramientas)

Por ahora, **NO actives ninguna herramienta**.

Más adelante puedes agregar:
- ☑️ **File search**: Para subir catálogos PDF
- ☐ **Code interpreter**: No necesario
- ☐ **Function calling**: No necesario por ahora

## Paso 4: Guardar y Obtener ID

1. Click en **"Save"** o **"Create"**
2. Una vez creado, verás el Assistant en la lista
3. Click en el Assistant para ver sus detalles
4. **Copia el Assistant ID** (empieza con `asst_`)
   - Ejemplo: `asst_abc123def456ghi789`
5. Pégalo en tu archivo `.env` en la variable `ASSISTANT_ID`

## Paso 5: Verificar Configuración

Tu `.env` debería tener algo así:

```env
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
ASSISTANT_ID=asst_abc123def456ghi789
```

## 🧪 Probar el Assistant

Antes de integrarlo con WhatsApp, pruébalo en el Playground:

1. Ve a tu Assistant en la plataforma
2. Click en **"Test in Playground"**
3. Envía mensajes de prueba:
   - "Hola"
   - "¿Qué productos tienen?"
   - "¿Dónde están ubicados?"
   - "Quiero comprar 100 suéteres personalizados"

Verifica que las respuestas sean:
- ✅ Amigables y profesionales
- ✅ Breves (2-3 párrafos máximo)
- ✅ Derivan a humano cuando es necesario
- ✅ Mencionan la información correcta

## 📊 Monitoreo de Costos

Para ver cuánto estás gastando:

1. Ve a [platform.openai.com/usage](https://platform.openai.com/usage)
2. Revisa el uso del Assistant
3. Costo estimado con gpt-4o-mini:
   - ~$3-5 para 1000 conversaciones
   - ~$10-15 para 5000 conversaciones

## 🔄 Actualizar el Assistant

Si necesitas cambiar las instrucciones:

1. Ve a [platform.openai.com/assistants](https://platform.openai.com/assistants)
2. Click en tu Assistant
3. Edita las instrucciones
4. Click en **"Save"**
5. **No necesitas reiniciar el bot** - los cambios aplican inmediatamente

## 🆘 Troubleshooting

### "Assistant not found"
- Verifica que el ID en `.env` sea correcto
- Asegúrate de no tener espacios extras

### Respuestas muy lentas
- gpt-4o-mini es rápido (~2-5 segundos)
- Si es muy lento, verifica tu conexión
- Revisa los logs del servidor

### Costos muy altos
- Revisa que estás usando gpt-4o-mini (no gpt-4)
- Implementa límite de longitud de mensajes
- Considera caché para preguntas frecuentes

## 📚 Recursos

- [OpenAI Assistants API Docs](https://platform.openai.com/docs/assistants)
- [Pricing](https://openai.com/api/pricing/)
- [Best Practices](https://platform.openai.com/docs/guides/prompt-engineering)

---

✅ Una vez configurado, continúa con la configuración de Meta/Facebook WhatsApp
