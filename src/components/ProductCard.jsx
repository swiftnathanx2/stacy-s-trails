import { Link } from 'react-router-dom'
import { useStore } from '../contexts/StoreContext'
import { fmt } from '../utils/format'
import Icon, { I } from './ui/Icon'
import Pimg from './ui/Pimg'
import Stars from './ui/Stars'

export default function ProductCard({ p }) {
  const { wish, toggleWish, addToCart } = useStore()
  const on = wish.includes(p.id) // is this product in the wishlist?
  return (
    <article className="card group">
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-sand">
        <Link to={`/product/${p.id}`} className="block w-full h-full"><Pimg p={p} /></Link>
        {p.tag && <span className="absolute top-3 left-3 glass text-xs px-3 py-1 rounded-full text-burgundy">{p.tag}</span>}
        <button onClick={() => toggleWish(p.id)} aria-label="Save to wishlist" className={'absolute top-3 right-3 w-9 h-9 grid place-items-center rounded-full glass ' + (on ? 'text-burgundy' : 'text-espresso')}>
          <Icon d={I.heart} size={17} fill={on ? 'currentColor' : 'none'} />
        </button>
        <button onClick={() => addToCart(p, p.lengths[1], p.densities[0], 'M')} className="absolute bottom-3 inset-x-3 glass rounded-full py-2.5 text-sm text-espresso md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition">
          Quick add · 16&quot;, 150%
        </button>
      </div>
      <div className="pt-4 px-1">
        <p className="text-xs text-taupe">{p.lace} · {p.texture}</p>
        <h3 className="font-serif text-2xl mt-1 leading-snug"><Link to={`/product/${p.id}`}>{p.name}</Link></h3>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-burgundy font-normal">From {fmt(p.basePrice)}</span>
          <Stars n={p.rating} />
        </div>
      </div>
    </article>
  )
}
