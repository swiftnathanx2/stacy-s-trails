import { Link } from 'react-router-dom'
import { useStore } from '../../contexts/StoreContext'
import Icon, { I } from '../ui/Icon'
import Logo from '../ui/Logo'

const LINKS = [['Home', '/'], ['Shop all', '/shop'], ['About', '/about'], ['Contact', '/contact'], ['Checkout', '/checkout']]

export default function MobileMenu() {
  const { ui, setUi } = useStore()
  if (!ui.menu) return null // closed: render nothing at all
  const close = () => setUi((u) => ({ ...u, menu: false }))
  return (
    <div className="fixed inset-0 z-50 bg-espresso/40" onClick={close}>
      <aside className="drawer h-full w-[80%] max-w-xs bg-ivory p-7 flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-10">
          <Logo h={44} />
          <button onClick={close} aria-label="Close"><Icon d={I.x} /></button>
        </div>
        {LINKS.map(([label, to]) => (
          <Link key={to} to={to} onClick={close} className="font-serif text-3xl py-3 border-b border-champagne">{label}</Link>
        ))}
        <p className="mt-auto text-sm text-taupe">Imported from Germany for the modern African woman.</p>
      </aside>
    </div>
  )
}
