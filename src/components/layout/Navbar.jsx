import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../../contexts/StoreContext'
import useDebounce from '../../hooks/useDebounce'
import { PRODUCTS } from '../../data/products'
import { fmt } from '../../utils/format'
import Icon, { I } from '../ui/Icon'
import Logo from '../ui/Logo'
import Pimg from '../ui/Pimg'

const LINKS = [['Home', '/'], ['Shop', '/shop'], ['About', '/about'], ['Contact', '/contact']]

export default function Navbar() {
  const { count, wish, dispatch, setUi } = useStore()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false) // is the search overlay open?
  const [q, setQ] = useState('')          // what is typed in the search box
  const dq = useDebounce(q, 250)          // the same text, but only after typing pauses

  // Up to 5 products whose name/texture/lace/category contains the search text.
  const results = useMemo(
    () => dq.trim()
      ? PRODUCTS.filter((p) => (p.name + p.texture + p.lace + p.category).toLowerCase().includes(dq.toLowerCase())).slice(0, 5)
      : [],
    [dq],
  )

  // Pressing Enter: save the text into the shop filters, close the overlay, go to /shop.
  const submit = (e) => {
    e.preventDefault()
    dispatch({ type: 'set', key: 'q', value: q })
    setOpen(false)
    navigate('/shop')
  }

  return (
    <header className="sticky top-0 z-40 glass" style={{ borderRadius: 0 }}>
      <div className="mx-auto max-w-7xl px-5 md:px-8 h-[72px] flex items-center justify-between gap-4">
        <button className="md:hidden" aria-label="Menu" onClick={() => setUi((u) => ({ ...u, menu: true }))}><Icon d={I.menu} size={24} /></button>
        <Logo h={48} />
        <nav className="hidden md:flex gap-9 text-[15px]">
          {LINKS.map(([label, to]) => <Link key={to} to={to} className="hover:text-burgundy transition">{label}</Link>)}
        </nav>
        <div className="flex items-center gap-4">
          <button aria-label="Search" onClick={() => setOpen(true)}><Icon d={I.search} /></button>
          <Link to="/shop" aria-label="Wishlist" className="relative hidden sm:block">
            <Icon d={I.heart} />
            {wish.length > 0 && <span className="absolute -top-2 -right-2 bg-burgundy text-ivory text-[10px] w-4 h-4 rounded-full grid place-items-center">{wish.length}</span>}
          </Link>
          <button aria-label="Open cart" className="relative" onClick={() => setUi((u) => ({ ...u, cart: true }))}>
            <Icon d={I.bag} />
            {count > 0 && <span className="absolute -top-2 -right-2 bg-burgundy text-ivory text-[10px] w-4 h-4 rounded-full grid place-items-center">{count}</span>}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-espresso/40" onClick={() => setOpen(false)}>
          <div className="glass rounded-b-3xl pt-8 pb-6 px-5" style={{ background: 'rgba(250,247,245,.92)' }} onClick={(e) => e.stopPropagation()}>
            <form onSubmit={submit} className="mx-auto max-w-2xl flex items-center gap-3 border-b border-taupe/40 pb-3">
              <Icon d={I.search} />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, texture, lace or mesh" className="flex-1 bg-transparent outline-none text-lg" />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close"><Icon d={I.x} /></button>
            </form>
            <div className="mx-auto max-w-2xl mt-4">
              {dq && results.length === 0 && <p className="text-taupe">No matches for “{dq}”. Try “wave” or “mesh”.</p>}
              {results.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} onClick={() => setOpen(false)} className="flex items-center gap-4 py-2 hover:bg-sand rounded-xl px-2">
                  <div className="w-12 h-14 rounded-lg overflow-hidden"><Pimg p={p} /></div>
                  <div>
                    <p className="font-serif text-lg leading-tight">{p.name}</p>
                    <p className="text-xs text-taupe">{p.lace} · from {fmt(p.basePrice)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
