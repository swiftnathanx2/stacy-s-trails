import { WA } from '../data/siteConfig'

// Builds a link that opens WhatsApp with a message already typed.
// encodeURIComponent makes spaces, line breaks and accents safe inside a URL.
export const waLink = (msg = '') => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`
