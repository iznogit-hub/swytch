export const EVOLUTION_BASE_URL = process.env.EVOLUTION_BASE_URL || 'http://localhost:8080';
export const EVOLUTION_API_KEY = process.env.EVOLUTION_API_KEY || 'swytch_evolution_secret';
export const INSTANCE_NAME = 'swytch_primary_bot';

const headers = {
  'Content-Type': 'application/json',
  apikey: EVOLUTION_API_KEY,
};

export async function createInstance(instanceName: string = INSTANCE_NAME) {
  const res = await fetch(`${EVOLUTION_BASE_URL}/instance/create`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      instanceName,
      qrcode: true,
      integration: 'WHATSAPP-BAILEYS',
    }),
  });
  return res.json();
}

export async function getInstanceQR(instanceName: string = INSTANCE_NAME) {
  const res = await fetch(`${EVOLUTION_BASE_URL}/instance/connect/${instanceName}`, {
    method: 'GET',
    headers,
  });
  const data = await res.json();
  return data.base64 || null; // Returns base64 QR for scanning
}

export async function sendWhatsAppMessage(phoneNumber: string, message: string) {
  try {
    // Sanitize phone number (strip everything except digits)
    const sanitizedNumber = phoneNumber.replace(/\D/g, '');
    
    // Attempt sending
    const res = await fetch(`${EVOLUTION_BASE_URL}/message/sendText/${INSTANCE_NAME}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        number: sanitizedNumber,
        options: { delay: 1200, presence: 'composing' },
        textMessage: { text: message }
      }),
    });
    
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Evolution API Error: ${errorText}`);
    }
    
    return await res.json();
  } catch (error: any) {
    console.error('[Evolution API Warning]: Failed to send message:', error.message);
    // Graceful error handling - we don't want a disconnected WA session crashing Next.js
    return null; 
  }
}
