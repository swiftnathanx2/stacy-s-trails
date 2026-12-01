// The starting shape of the shop filters.
export const initialFilters = { category: [], texture: [], lace: [], length: [], density: [], sort: 'featured', q: '' }

// A reducer is a function: (current state, action) -> new state.
// Every filter change is described by an "action" object like { type: 'toggle', key: 'texture', value: 'Body Wave' }.
export function filtersReducer(state, action) {
  switch (action.type) {
    case 'toggle': { // add the value if missing, remove it if present
      const arr = state[action.key]
      return { ...state, [action.key]: arr.includes(action.value) ? arr.filter((v) => v !== action.value) : [...arr, action.value] }
    }
    case 'set':    // replace one field (sort order, search text)
      return { ...state, [action.key]: action.value }
    case 'clear':  // wipe the chips but keep the sort order and search text
      return { ...initialFilters, sort: state.sort, q: state.q }
    case 'preset': // start fresh, then apply a ready-made filter (used by the home page category cards)
      return { ...initialFilters, ...action.value }
    default:
      return state
  }
}
