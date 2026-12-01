// A row of chips for choosing one value (length, density, cap size).
// It lives in its own file (not inside ProductDetails) so React does not recreate it on every render.
export default function OptionPicker({ label, values, current, onChange, suffix = '' }) {
  return (
    <div className="mt-6">
      <p className="mb-2 text-sm">
        {label}: <span className="text-burgundy">{current}{suffix}</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {values.map((v) => (
          <button key={v} className={'chip ' + (current === v ? 'on' : '')} onClick={() => onChange(v)}>
            {v}{suffix}
          </button>
        ))}
      </div>
    </div>
  )
}
