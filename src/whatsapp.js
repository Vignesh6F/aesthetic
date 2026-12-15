export const CLINIC_WHATSAPP_NUMBER = '918939333233'

export function createWhatsAppUrl(message = '') {
  const messageQuery = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}${messageQuery}`
}
