#!/usr/bin/env bash
# Script para probar envío en directo a la URL desplegada (Vercel)
# Uso: VERCEL_URL=https://your-project.vercel.app ./test/send-whatsapp-live.sh
set -e
if [ -z "$VERCEL_URL" ]; then
  echo "Setea VERCEL_URL, por ejemplo: https://mi-proyecto.vercel.app"; exit 1
fi
curl -X POST "$VERCEL_URL/api/send-whatsapp" \
  -H "Content-Type: application/json" \
  -d '{"formName":"rsvp-boda","nombre":"Prueba","email":"prueba@example.com","asistencia":"Sí","mensaje":"Prueba en directo"}'
echo
