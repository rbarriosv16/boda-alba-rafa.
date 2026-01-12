# Página editable desde GitHub

Esta carpeta contiene la página dedicada editable desde GitHub. Para actualizar los textos o imágenes, edita `index.html` y haz push al repositorio.

Despliegue recomendado: conectar el repo a Vercel (detecta la carpeta raíz y desplegará la función `api/send-whatsapp.js`).

Antes de hacer deploy, asegúrate de añadir los siguientes secrets en GitHub (Repository → Settings → Secrets → Actions) o en Vercel (Project → Settings → Environment Variables):

- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `TWILIO_WHATSAPP_FROM` (ej. `whatsapp:+1415...`)
- `WHATSAPP_RECIPIENT` (tu número de teléfono — por defecto +34 639 453 393)

> PRUEBA EN DIRECTO: después de añadir secrets y desplegar a Vercel, ejecuta el script `test/send-whatsapp-live.sh` o envía el formulario en la web para recibir un WhatsApp de confirmación automática.
