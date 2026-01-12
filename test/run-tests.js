import handler from '../api/send-whatsapp.js';

// Mock fetch to simulate Twilio API success
global.fetch = async (url, opts) => ({ ok: true, status: 200, text: async () => '' });

process.env.TWILIO_ACCOUNT_SID = 'AC_TEST';
process.env.TWILIO_AUTH_TOKEN = 'AUTH_TEST';
process.env.TWILIO_WHATSAPP_FROM = 'whatsapp:+15005550006';

const req = { method: 'POST', body: { nombre: 'Test User', email: 'test@example.com', asistencia: 'Sí', mensaje: '¡Felicidades!', formName: 'rsvp-boda' } };
let statusCode, body;
const res = {
  status(code){ statusCode = code; return this; },
  send(txt){ body = txt; return this; }
};

(async ()=>{
  await handler(req, res);
  if(statusCode === 200) {
    console.log('OK - handler returned 200');
    process.exit(0);
  } else {
    console.error('Handler failed', statusCode, body);
    process.exit(1);
  }
})();
