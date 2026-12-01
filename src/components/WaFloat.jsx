import { waLink } from '../utils/whatsapp'
import Icon, { I } from './ui/Icon'

// The round chat button that floats in the bottom-right corner on every page.
// z-30 keeps it below the drawers (z-50) so it never sits on top of the cart.
export default function WaFloat() {
  return (
    <a
      href={waLink('Hello Stacy’s Trails, I would like some help choosing.')}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-30 w-14 h-14 rounded-full grid place-items-center bg-burgundy text-ivory shadow-lg hover:bg-[#5f0a1f] transition"
    >
      <Icon d={I.chat} size={26} />
    </a>
  )
}
