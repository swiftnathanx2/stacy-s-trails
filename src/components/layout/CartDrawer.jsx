import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../../contexts/StoreContext'
import { fmt, FREE_SHIP } from '../../utils/format'
import Icon, { I } from '../ui/Icon'
import Pimg from '../ui/Pimg'

export default function CartDrawer() {
  const { ui, setUi, items, subtotal, setQty } = useStore()
  const navigate = useNavigate()
  if (!ui.cart) return null
  const close = () => setUi((u) => ({ ...u, cart: false }))
  return (
    <div className="fixed inset-0 z-50 bg-espresso/40" onClick={close}>
      <aside className="drawer absolute right-0 top-0 h-full w-full max-w-md bg-ivory flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-champagne">
          <h2 className="font-serif text-4xl">Your bag</h2>
          <button onClick={close} aria-label="Close cart"><Icon d={I.x} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {items.length === 0 && (
            <div className="text-center mt-20">
              <p className="font-serif text-2xl">Your bag is empty</p>
              <p className="text-taupe mt-2 mb-6">Start with a German-imported bestseller.</p>
              <Link to="/shop" onClick={close} className="btn btn-primary">Shop the collection</Link>
            </div>
          )}
          {items.map((i) => (
            <div key={i.key} className="flex gap-4">
              <div className="w-20 h-24 rounded-xl overflow-hidden shrink-0"><Pimg p={i.p} /></div>
              <div className="flex-1">
                <h3 className="font-serif text-lg leading-tight">{i.p.name}</h3>
                <p className="text-xs text-taupe mt-1">{i.len}&quot; · {i.den}% density · Cap {i.cap}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-champagne rounded-full">
                    <button className="p-2" aria-label="Decrease" onClick={() => setQty(i.key, i.qty - 1)}><Icon d={I.minus} size={14} /></button>
                    <span className="w-6 text-center text-sm">{i.qty}</span>
                    <button className="p-2" aria-label="Increase" onClick={() => setQty(i.key, i.qty + 1)}><Icon d={I.plus} size={14} /></button>
                  </div>
                  <span className="text-burgundy">{fmt(i.price * i.qty)}</span>
                </div>
                <button className="text-xs text-taupe underline mt-2" onClick={() => setQty(i.key, 0)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-champagne glass" style={{ borderRadius: 0 }}>
            <div className="flex justify-between text-lg"><span>Subtotal</span><span className="font-normal">{fmt(subtotal)}</span></div>
            <p className="text-xs text-taupe mt-1 mb-4">
              {subtotal >= FREE_SHIP ? 'Free delivery applied.' : 'Add ' + fmt(FREE_SHIP - subtotal) + ' more for free delivery.'}
            </p>
            <button className="btn btn-primary w-full" onClick={() => { close(); navigate('/checkout') }}>Go to checkout</button>
          </div>
        )}
      </aside>
    </div>
  )
}
