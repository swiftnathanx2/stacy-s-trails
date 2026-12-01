import { Link } from 'react-router-dom'
import { EMAIL, WA_DISPLAY } from '../../data/siteConfig'
import { waLink } from '../../utils/whatsapp'

export default function Footer() {
  return (
    <footer className="mt-28 bg-espresso text-ivory/80">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-script text-4xl text-ivory">Stacy’s Trails</p>
          <p className="mt-3 max-w-sm text-ivory/60 leading-relaxed">Premium hair, mesh and wigs imported from Germany. Based in Bamenda, delivering across Cameroon.</p>
          <p className="mt-4 text-sm text-ivory/60">MTN MoMo · Orange Money · Bank transfer · Payoneer</p>
        </div>
        <div>
          <p className="text-ivory mb-3">Shop</p>
          <Link to="/shop" className="block py-1 hover:text-gold">All hair</Link>
          <Link to="/about" className="block py-1 hover:text-gold">About us</Link>
          <Link to="/checkout" className="block py-1 hover:text-gold">Checkout</Link>
        </div>
        <div>
          <p className="text-ivory mb-3">Contact</p>
          <a href={waLink('')} target="_blank" rel="noopener" className="block py-1 hover:text-gold">{WA_DISPLAY}</a>
          <a href={'mailto:' + EMAIL} className="block py-1 hover:text-gold break-all">{EMAIL}</a>
          <p className="py-1">Bamenda, North West Region, Cameroon</p>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-5 text-center text-xs text-ivory/50">© 2026 Stacy’s Trails. All rights reserved.</div>
    </footer>
  )
}
