import { Link } from 'react-router-dom'
import Section from '../components/ui/Section'
import Pimg from '../components/ui/Pimg'

const VALUES = [
  ['Authentic', 'Sourced from German makers, never relabelled.'],
  ['Durable', 'Built to be worn, washed and restyled for years.'],
  ['Considered', 'Breathable mesh and HD lace for our climate and our skin tones.'],
]

export default function About() {
  return (
    <main>
      <Section className="py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-serif font-medium text-5xl md:text-7xl text-burgundy">Beauty, confidence, you.</h1>
          <p className="mt-6 text-taupe leading-relaxed max-w-lg">Stacy’s Trails began with one frustration: African women paying luxury prices for hair that did not last. We import directly from German ateliers known for precision finishing and honest sourcing, and bring it to you without the markup of layers of resellers.</p>
          <div className="mt-8 grid gap-4">
            {VALUES.map(([title, text]) => (
              <div key={title} className="glass rounded-2xl p-5">
                <p className="font-serif text-2xl text-burgundy">{title}</p>
                <p className="text-taupe">{text}</p>
              </div>
            ))}
          </div>
          <Link to="/shop" className="btn btn-primary mt-8">Shop the collection</Link>
        </div>
        <div className="aspect-[4/5] rounded-3xl overflow-hidden">
          <Pimg p={{ img: 'hero', z: 130, x: 50, y: 20, name: 'Stacy’s Trails model' }} />
        </div>
      </Section>
    </main>
  )
}
