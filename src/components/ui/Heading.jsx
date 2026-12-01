// The big script-font heading with an optional line of text under it.
export default function Heading({ title, sub, center }) {
  return (
    <div className={'mb-10 ' + (center ? 'text-center' : '')}>
      <h2 className="font-serif text-4xl md:text-5xl text-burgundy">{title}</h2>
      {sub && <p className={'mt-3 text-taupe max-w-xl ' + (center ? 'mx-auto' : '')}>{sub}</p>}
    </div>
  )
}
