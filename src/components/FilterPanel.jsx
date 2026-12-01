import { useStore } from '../contexts/StoreContext'
import { FILTERS, FILTER_LABEL } from '../data/products'

export default function FilterPanel() {
  const { filters, dispatch } = useStore()
  return (
    <div className="space-y-7">
      {Object.keys(FILTERS).map((k) => (
        <fieldset key={k}>
          <legend className="font-serif text-2xl mb-3">{FILTER_LABEL[k]}</legend>
          <div className="flex flex-wrap gap-2">
            {FILTERS[k].map((v) => (
              <button
                key={v}
                className={'chip ' + (filters[k].includes(v) ? 'on' : '')}
                aria-pressed={filters[k].includes(v)}
                onClick={() => dispatch({ type: 'toggle', key: k, value: v })}
              >
                {k === 'length' ? v + '"' : k === 'density' ? v + '%' : v}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      <button className="text-sm underline text-burgundy" onClick={() => dispatch({ type: 'clear' })}>Clear all filters</button>
    </div>
  )
}
