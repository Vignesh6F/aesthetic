import { createWhatsAppUrl } from '../whatsapp'

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.04 3.2A12.69 12.69 0 0 0 5.1 22.31L3.4 28.5l6.34-1.66A12.7 12.7 0 1 0 16.04 3.2Zm0 23.1c-1.9 0-3.77-.5-5.4-1.46l-.39-.23-3.77.99 1.01-3.67-.25-.4a10.34 10.34 0 1 1 8.8 4.77Zm5.68-7.75c-.31-.16-1.85-.92-2.13-1.03-.29-.1-.5-.16-.71.16-.21.31-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.31-.16-1.33-.49-2.54-1.56-.94-.83-1.57-1.86-1.75-2.17-.19-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.19.21-.32.31-.53.1-.21.05-.4-.03-.55-.08-.16-.71-1.7-.98-2.33-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.4-.29.31-1.1 1.08-1.1 2.62s1.13 3.04 1.28 3.25c.16.21 2.22 3.39 5.38 4.76.75.32 1.34.52 1.8.66.76.24 1.45.2 1.99.12.61-.09 1.85-.76 2.11-1.5.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.61-.37Z"
      />
    </svg>
  )
}

export default function WhatsAppLink() {
  return (
    <a
      className="whatsapp-float"
      href={createWhatsAppUrl('Hi, I would like to know more about your treatments.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Thee Derma Ran on WhatsApp"
    >
      <WhatsAppIcon />
      <span>Chat on WhatsApp</span>
    </a>
  )
}
