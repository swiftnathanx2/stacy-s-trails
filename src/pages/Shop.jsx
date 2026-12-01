import { useEffect, useMemo, useState } from 'react'
import { useStore } from '../contexts/StoreContext'
import useDebounce from '../hooks/useDebounce'
import { api } from '../services/api'
import Icon, { I } from '../components/ui/Icon'
import Section from '../components/ui/Section'
import Heading from '../components/ui/Heading'
import ProductCard from '../components/ProductCard'
import FilterPanel from '../components/FilterPanel'

export default function Shop() {
  const { filters, dispatch, ui, setUi } = useStore()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  // Runs once when the page opens: ask the "API" for the products.
  useEffect(() => {
    api.getProducts().then((d) => { setProducts(d); setLoading(false) })
  }, [])

  const dq = useDebounce(filters.q, 300)

  // The list that is actually shown. useMemo recalculates it only when products, filters or search text change.
  const list = useMemo(() => {
    const q = dq.trim().toLowerCase()
    let r = products.filter((p) =>
      (!filters.category.length || filters.category.includes(p.category)) &&
      (!filters.texture.length || filters.texture.includes(p.texture)) &&
      (!filters.lace.length || filters.lace.includes(p.lace)) &&
      (!filters.length.length || filters.length.some((l) => p.lengths.includes(l))) &&
      (!filters.density.length || filters.density.some((d) => p.densities.includes(d))) &&
      (!q || (p.name + ' ' + p.texture + ' ' + p.lace + ' ' + p.category + ' ' + p.lengths.join('" ')).toLowerCase().includes(q)))
    if (filters.sort === 'low') r = [...r].sort((a, b) => a.basePrice - b.basePrice)
    if (filters.sort === 'high') r = [...r].sort((a, b) => b.basePrice - a.basePrice)
    return r
  }, [products, filters, dq])

  // How many filter chips are switched on (shown on the mobile "Filters" button).
  const active = ['category', 'texture', 'lace', 'length', 'density'].reduce((n, k) => n + filters[k].length, 0)
  const closeFilters = () => setUi((u) => ({ ...u, filters: false }))

  return (
    <main>
      <Section className="pt-12">
        <Heading title={filters.category.length === 1 ? filters.category[0] : 'The collection'} sub="Filter by texture, lace type, length and density to find your exact match." />

        <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
          <button className="lg:hidden btn btn-ghost !py-2.5" onClick={() => setUi((u) => ({ ...u, filters: true }))}>
            <Icon d={I.filter} size={16} />Filters{active > 0 ? ' (' + active + ')' : ''}
          </button>
          <p className="text-taupe text-sm">
            {loading ? 'Loading…' : list.length + ' products'}
            {dq && (
              <> for “{dq}” <button className="underline text-burgundy ml-1" onClick={() => dispatch({ type: 'set', key: 'q', value: '' })}>clear</button></>
            )}
          </p>
          <label className="text-sm flex items-center gap-2">
            Sort
            <select value={filters.sort} onChange={(e) => dispatch({ type: 'set', key: 'sort', value: e.target.value })} className="bg-transparent border border-champagne rounded-full px-4 py-2">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-10">
          <aside className="hidden lg:block sticky top-28 self-start glass rounded-3xl p-6"><FilterPanel /></aside>
          <div>
            {!loading && list.length === 0 && (
              <div className="text-center py-24">
                <p className="font-serif text-3xl">Nothing matches those filters</p>
                <p className="text-taupe mt-2 mb-6">Remove a filter to see more hair.</p>
                <button className="btn btn-primary" onClick={() => dispatch({ type: 'clear' })}>Clear filters</button>
              </div>
            )}
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
              {loading
                ? [...Array(6)].map((_, i) => <div key={i} className="aspect-[4/5] rounded-2xl bg-sand animate-pulse" />)
                : list.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </div>
        </div>
      </Section>

      {/* Mobile filter sheet that slides up from the bottom */}
      {ui.filters && (
        <div className="fixed inset-0 z-50 bg-espresso/40 lg:hidden" onClick={closeFilters}>
          <div className="sheet absolute bottom-0 inset-x-0 max-h-[85vh] overflow-y-auto bg-ivory rounded-t-3xl p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-serif text-4xl">Filters</h2>
              <button aria-label="Close" onClick={closeFilters}><Icon d={I.x} /></button>
            </div>
            <FilterPanel />
            <button className="btn btn-primary w-full mt-8" onClick={closeFilters}>Show {list.length} results</button>
          </div>
        </div>
      )}
    </main>
  )
}
