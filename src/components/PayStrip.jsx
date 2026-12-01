import { PAY } from '../data/siteConfig'
import Section from './ui/Section'

// A thin strip on the home page listing the ways to pay.
// (This component was missing from the original file, so it was rebuilt in the same style.)
export default function PayStrip() {
  return (
    <Section className="pt-24">
      <div className="glass rounded-3xl px-6 py-8 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <p className="font-serif text-2xl">Pay the way you already do.</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
          {PAY.map((m) => (
            <li key={m.id} className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ background: m.color }} />
              {m.name}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
