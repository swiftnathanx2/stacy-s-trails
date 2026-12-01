import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../contexts/StoreContext'
import { PAY, WA_DISPLAY } from '../data/siteConfig'
import { api } from '../services/api'
import { fmt, FREE_SHIP, SHIP_FEE } from '../utils/format'
import { waLink } from '../utils/whatsapp'
import { copyText } from '../utils/clipboard'
import PaymentDetails from '../components/PaymentDetails'
import Icon, { I } from '../components/ui/Icon'
import Section from '../components/ui/Section'
import Pimg from '../components/ui/Pimg'

const INPUT = 'w-full bg-transparent border border-champagne rounded-xl px-4 py-3 outline-none focus:border-burgundy'

export default function Checkout() {
  const { items, subtotal, setQty, clearCart, flash } = useStore()
  const [f, setF] = useState({ name: '', email: '', phone: '', address: '', city: 'Bamenda', region: 'North West' })
  const [pay, setPay] = useState('momo')        // id of the chosen payment method
  const [pickup, setPickup] = useState(false)   // collect in Bamenda instead of delivery
  const [state, setState] = useState('form')    // 'form' | 'busy' | 'done'
  const [order, setOrder] = useState(null)

  const ship = pickup || subtotal >= FREE_SHIP ? 0 : SHIP_FEE
  const total = subtotal + ship
  const pm = PAY.find((x) => x.id === pay)
  // set('name') returns a function that updates just that one field of the form.
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setState('busy')
    const o = await api.placeOrder({
      customer: f, payment: pay, pickup, total,
      items: items.map((i) => ({ id: i.id, len: i.len, den: i.den, cap: i.cap, qty: i.qty })),
    })
    // The message the customer will send to the shop on WhatsApp.
    o.msg =
      'Hello Stacy’s Trails, I just placed order ' + o.orderId + '.\n' +
      items.map((i) => '- ' + i.p.name + ' (' + i.len + '", ' + i.den + '%, cap ' + i.cap + ') x' + i.qty).join('\n') +
      '\nTotal: ' + fmt(total) +
      '\nPayment: ' + pm.name +
      '\nName: ' + f.name + '\n' +
      (pickup ? 'Pickup in Bamenda' : 'Deliver to: ' + f.address + ', ' + f.city + ', ' + f.region)
    setOrder(o)
    clearCart()
    setState('done')
  }

  if (state === 'done') {
    const paid = PAY.find((x) => x.id === order.payment)
    return (
      <Section className="py-20">
        <div className="mx-auto max-w-xl text-center">
          <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-burgundy text-ivory"><Icon d={I.check} size={28} /></span>
          <h1 className="font-serif text-5xl md:text-6xl text-burgundy mt-6">Order received</h1>
          <p className="text-taupe mt-3 leading-relaxed">
            Thank you, {order.customer.name.split(' ')[0] || 'dear'}. Your order number is <b>{order.orderId}</b>. Two quick steps and we ship.
          </p>
        </div>

        <div className="mx-auto max-w-xl mt-10 text-left space-y-6">
          <div className="glass rounded-3xl p-6 md:p-8">
            <h2 className="font-serif text-2xl">1. Pay with {paid.name}</h2>
            <PaymentDetails method={paid} amount={order.total} orderId={order.orderId} />
          </div>
          <div className="glass rounded-3xl p-6 md:p-8">
            <h2 className="font-serif text-2xl">2. Send your order on WhatsApp</h2>
            <p className="text-sm text-taupe mt-2">We confirm your payment there and arrange delivery.</p>
            <div className="mt-4 flex items-center gap-3 flex-wrap">
              <a href={waLink(order.msg)} target="_blank" rel="noopener" className="btn btn-primary">Send order on WhatsApp</a>
              <button type="button" className="text-sm underline text-taupe" onClick={async () => flash((await copyText(order.msg)) ? 'Order message copied' : 'Could not copy')}>Copy the message</button>
            </div>
            <p className="text-xs text-taupe mt-4">WhatsApp not opening? Paste the copied message to {WA_DISPLAY}.</p>
          </div>
          <div className="text-center"><Link to="/shop" className="text-sm underline text-taupe">Continue shopping</Link></div>
        </div>
      </Section>
    )
  }

  if (items.length === 0) {
    return (
      <Section className="py-28 text-center">
        <h1 className="font-serif text-5xl text-burgundy">Your bag is empty</h1>
        <p className="text-taupe mt-3 mb-8">Add a piece to start checkout.</p>
        <Link to="/shop" className="btn btn-primary">Shop the collection</Link>
      </Section>
    )
  }

  return (
    <main>
      <Section className="py-12">
        <h1 className="font-serif text-5xl md:text-6xl text-burgundy mb-10">Checkout</h1>
        <div className="grid lg:grid-cols-[1fr_420px] gap-10">
          <form id="co" onSubmit={submit} className="space-y-6">
            <div className="glass rounded-3xl p-6 md:p-8 grid sm:grid-cols-2 gap-4">
              <h2 className="font-serif text-2xl sm:col-span-2">Delivery details</h2>
              <input required className={INPUT + ' sm:col-span-2'} placeholder="Full name" value={f.name} onChange={set('name')} />
              <input required type="email" className={INPUT} placeholder="Email" value={f.email} onChange={set('email')} />
              <input required className={INPUT} placeholder="Phone (WhatsApp)" value={f.phone} onChange={set('phone')} />
              <label className="sm:col-span-2 flex items-center gap-3 text-sm">
                <input type="checkbox" checked={pickup} onChange={(e) => setPickup(e.target.checked)} />Pick up in Bamenda (free)
              </label>
              {!pickup && (
                <>
                  <input required className={INPUT + ' sm:col-span-2'} placeholder="Quarter, street or landmark" value={f.address} onChange={set('address')} />
                  <input required className={INPUT} placeholder="Town / city" value={f.city} onChange={set('city')} />
                  <input required className={INPUT} placeholder="Region" value={f.region} onChange={set('region')} />
                </>
              )}
            </div>

            <div className="glass rounded-3xl p-6 md:p-8">
              <h2 className="font-serif text-2xl mb-4">Payment method</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {PAY.map((m) => (
                  <button type="button" key={m.id} onClick={() => setPay(m.id)} aria-pressed={pay === m.id} className={'text-left rounded-2xl border px-4 py-3 flex items-center gap-3 ' + (pay === m.id ? 'border-burgundy bg-white/60' : 'border-champagne')}>
                    <span className="w-3 h-3 rounded-full" style={{ background: m.color }} />{m.name}
                  </button>
                ))}
              </div>
              <PaymentDetails method={pm} amount={total} />
              <p className="text-xs text-taupe mt-3">Your order ships once payment is confirmed.</p>
            </div>
          </form>

          <aside className="glass rounded-3xl p-6 md:p-8 self-start">
            <h2 className="font-serif text-2xl mb-5">Order summary</h2>
            <div className="space-y-4">
              {items.map((i) => (
                <div key={i.key} className="flex gap-3">
                  <div className="w-16 h-20 rounded-lg overflow-hidden shrink-0"><Pimg p={i.p} /></div>
                  <div className="flex-1 text-sm">
                    <p className="font-serif leading-tight">{i.p.name}</p>
                    <p className="text-taupe text-xs">{i.len}&quot; · {i.den}% · Cap {i.cap}</p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="inline-flex items-center gap-2">
                        <button aria-label="Decrease" onClick={() => setQty(i.key, i.qty - 1)}><Icon d={I.minus} size={14} /></button>
                        {i.qty}
                        <button aria-label="Increase" onClick={() => setQty(i.key, i.qty + 1)}><Icon d={I.plus} size={14} /></button>
                      </span>
                      <span>{fmt(i.price * i.qty)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-champagne mt-6 pt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
              <div className="flex justify-between"><span>{pickup ? 'Pickup' : 'Delivery'}</span><span>{ship ? fmt(ship) : 'Free'}</span></div>
              <div className="flex justify-between text-xl pt-2"><span>Total</span><span className="text-burgundy">{fmt(total)}</span></div>
            </div>
            <button form="co" disabled={state === 'busy'} className="btn btn-primary w-full mt-6">
              {state === 'busy' ? 'Placing order…' : 'Place order · ' + fmt(total)}
            </button>
          </aside>
        </div>
      </Section>
    </main>
  )
}
