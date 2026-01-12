// Prueba local de la función send-whatsapp
const fn = require('../netlify/functions/send-whatsapp');

process.env.TWILIO_ACCOUNT_SID = 'ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';
process.env.TWILIO_AUTH_TOKEN = 'auth_token_dummy';
process.env.TWILIO_WHATSAPP_FROM = 'whatsapp:+15005550006'; // Twilio test number
process.env.WHATSAPP_RECIPIENT = '+34639453393';

const event = {
  httpMethod: 'POST',
  body: JSON.stringify({ nombre: 'Test User', email: 'test@example.com', asistencia: 'Sí', mensaje: '¡Felicidades!', formName: 'rsvp-boda' })
};

(async ()=>{
  const res = await fn.handler(event, {});
  console.log('Response:', res);
})();
