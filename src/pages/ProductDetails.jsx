import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../contexts/StoreContext'
import { PRODUCTS } from '../data/products'
import { api } from '../services/api'
import { fmt, unitPrice } from '../utils/format'
import Icon, { I } from '../components/ui/Icon'
import Section from '../components/ui/Section'
import Heading from '../components/ui/Heading'
import Pimg from '../components/ui/Pimg'
import Stars from '../components/ui/Stars'
import ProductCard from '../components/ProductCard'
import OptionPicker from '../components/OptionPicker'

const TABS = {
  origin: ['German origin & quality guarantee', 'Every piece is sourced and finished in Germany, then inspected strand by strand before export. We guarantee density, lace integrity and colour consistency, and we replace any unit that arrives not as described within 14 days.'],
  care: ['Hair care guide', 'Detangle from the ends with a wide-tooth comb. Wash every 6 to 8 wears with sulphate-free shampoo in lukewarm water, air dry, and store on a stand. Avoid heat above 180°C without protectant.'],
  ship: ['Shipping info', 'Orders are prepared in Bamenda, North West Region. Delivery within Cameroon takes 2 to 5 business days by trusted courier, and pickup in Bamenda is free. Delivery is free over 150 000 FCFA.'],
}
const TAB_LABELS = [['origin', 'German origin'], ['care', 'Hair care'], ['ship', 'Shipping']]

export default function ProductDetails() {
  const { id } = useParams() // the :id part of /product/:id
  const { addToCart, wish, toggleWish } = useStore()

  // p: undefined = still loading, null = no product with this id, object = the product
  const [p, setP] = useState(undefined)
  const [len, setLen] = useState(16)
  const [den, setDen] = useState(150)
  const [cap, setCap] = useState('M')
  const [shot, setShot] = useState(0) // which of the 3 zoomed photos is selected
  const [tab, setTab] = useState('origin')

  // Load the product whenever the id in the URL changes.
  useEffect(() => {
    setP(undefined)
    setShot(0)
    api.getProduct(id).then(setP)
  }, [id])

  if (p === undefined) return <Section className="py-32 text-center text-taupe">Loading…</Section>
  if (p === null) {
    return (
      <Section className="py-28 text-center">
        <h1 className="font-serif text-5xl text-burgundy">Product not found</h1>
        <p className="text-taupe mt-3 mb-8">This piece may have been removed.</p>
        <Link to="/shop" className="btn btn-primary">Back to the shop</Link>
      </Section>
    )
  }

  const price = unitPrice(p, len, den)
  // Three crops of the same photo: normal, zoomed in, zoomed in lower down.
  const shots = [
    { z: p.z, x: p.x, y: p.y },
    { z: p.z + 80, x: Math.min(90, p.x + 15), y: p.y },
    { z: p.z + 160, x: p.x, y: Math.min(90, p.y + 20) },
  ]
  const saved = wish.includes(p.id)

  return (
    <main>
      <Section className="py-10">
        <Link to="/shop" className="text-sm text-taupe hover:text-burgundy">← Back to shop</Link>
        <div className="grid md:grid-cols-2 gap-10 mt-6">
          <div>
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-sand"><Pimg p={{ ...p, ...shots[shot] }} /></div>
            <div className="grid grid-cols-3 gap-3 mt-3">
              {shots.map((s, i) => (
                <button key={i} onClick={() => setShot(i)} aria-label={'View ' + (i + 1)} className={'aspect-square rounded-xl overflow-hidden border-2 ' + (shot === i ? 'border-burgundy' : 'border-transparent')}>
                  <Pimg p={{ ...p, ...s }} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-taupe">{p.category} · {p.lace}</p>
            <h1 className="font-serif text-4xl md:text-5xl mt-2 leading-tight">{p.name}</h1>
            <div className="flex items-center gap-3 mt-3"><Stars n={p.rating} /><span className="text-sm text-taupe">{p.reviews} reviews</span></div>
            <p className="font-serif text-4xl text-burgundy mt-5">{fmt(price)}</p>
            <p className="mt-4 text-taupe max-w-lg">{p.texture} texture on {p.lace}, imported from Germany. Pre-plucked hairline, natural density and a finish that keeps its movement.</p>

            <OptionPicker label="Length" values={p.lengths} current={len} onChange={setLen} suffix={'"'} />
            <OptionPicker label="Density" values={p.densities} current={den} onChange={setDen} suffix="%" />
            <OptionPicker label="Cap size" values={p.capSizes} current={cap} onChange={setCap} />

            <div className="flex gap-3 mt-8">
              <button className="btn btn-primary flex-1" onClick={() => addToCart(p, len, den, cap)}>Add to bag · {fmt(price)}</button>
              <button aria-label="Save" onClick={() => toggleWish(p.id)} className={'btn btn-ghost !px-4 ' + (saved ? '!bg-burgundy !text-ivory' : '')}>
                <Icon d={I.heart} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="mt-10 border-b border-champagne flex gap-6 overflow-x-auto">
              {TAB_LABELS.map(([k, label]) => (
                <button key={k} onClick={() => setTab(k)} className={'pb-3 whitespace-nowrap ' + (tab === k ? 'border-b-2 border-burgundy text-burgundy' : 'text-taupe')}>{label}</button>
              ))}
            </div>
            <div className="pt-5">
              <h3 className="font-serif text-2xl">{TABS[tab][0]}</h3>
              <p className="mt-2 text-taupe leading-relaxed">{TABS[tab][1]}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="pt-20">
        <Heading title="You may also love" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 4).map((x) => <ProductCard key={x.id} p={x} />)}
        </div>
      </Section>
    </main>
  )
}
