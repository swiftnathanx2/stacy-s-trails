import { Link } from 'react-router-dom'
import { useStore } from '../contexts/StoreContext'
import { PRODUCTS } from '../data/products'
import { IMG } from '../assets'
import Icon, { I } from '../components/ui/Icon'
import Section from '../components/ui/Section'
import Heading from '../components/ui/Heading'
import Pimg from '../components/ui/Pimg'
import ProductCard from '../components/ProductCard'
import PayStrip from '../components/PayStrip'
import ContactBlock from '../components/ContactBlock'

// [category to filter by, label on the card, image key, zoom, x focus, y focus]
const CATEGORY_CARDS = [
  ['Wigs', 'Wigs', 'k5', 100, 50, 30],
  ['Hair Extensions', 'Hair Extensions', 'k8', 100, 50, 50],
  ['Mesh', 'Breathable Mesh', 'k3', 100, 50, 30],
]

// [icon, title, text] for the three promises under the hero
const PROMISES = [
  [I.gem, 'Premium quality', 'Durable hair that holds its shine wash after wash.'],
  [I.globe, 'Direct from Germany', 'No middlemen. Traceable from source to you.'],
  [I.truck, 'Insured shipping', 'Free delivery over 150 000 FCFA, tracked to your door.'],
]

export default function Home() {
  const { dispatch } = useStore()
  const best = PRODUCTS.filter((p) => p.tag === 'Bestseller' || p.tag === 'Signature').slice(0, 4)

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-sand overflow-hidden">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 min-h-[640px]">
          <div className="relative z-10 flex flex-col justify-center px-5 md:px-8 py-16">
            <h1 className="font-serif font-medium text-5xl md:text-7xl text-burgundy">Hair worth the journey from Germany</h1>
            <p className="mt-6 text-base md:text-lg text-taupe max-w-md">Luxury wigs, extensions and breathable mesh, imported directly from German ateliers and made for African women who expect hair that lasts.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/shop" className="btn btn-primary">Shop the collection</Link>
              <Link to="/about" className="btn btn-ghost">Our German origin</Link>
            </div>
          </div>
          <div className="relative min-h-[420px] md:min-h-0">
            <div className="absolute inset-0" style={{ backgroundImage: `url(${IMG.hero})`, backgroundSize: 'cover', backgroundPosition: '50% 20%' }} role="img" aria-label="Model with bone straight hair" />
            <div className="glass absolute bottom-6 left-5 right-5 md:left-[-4rem] md:right-auto md:w-80 rounded-3xl p-6">
              <p className="font-serif text-2xl text-espresso">Imported, inspected, insured.</p>
              <p className="text-sm text-espresso/80 mt-2">Every unit is quality-checked in Germany before it ships to you.</p>
              <Link to="/shop" onClick={() => dispatch({ type: 'preset', value: { lace: ['Breathable German Mesh'] } })} className="inline-block mt-4 text-burgundy underline text-sm">Explore German mesh</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Three promises */}
      <Section className="py-12">
        <div className="grid sm:grid-cols-3 gap-6 text-center sm:text-left">
          {PROMISES.map(([icon, title, text]) => (
            <div key={title} className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <span className="text-burgundy"><Icon d={icon} size={30} /></span>
              <div>
                <p className="font-serif text-2xl">{title}</p>
                <p className="text-sm text-taupe">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Shop by category */}
      <Section className="pt-8">
        <Heading title="Shop by category" sub="Three ways into the collection." />
        <div className="grid md:grid-cols-3 gap-5">
          {CATEGORY_CARDS.map(([category, label, img, z, x, y]) => (
            <Link key={category} to="/shop" onClick={() => dispatch({ type: 'preset', value: { category: [category] } })} className="card relative block aspect-[4/5] rounded-3xl overflow-hidden">
              <Pimg p={{ img, z, x, y, name: label }} />
              <div className="absolute inset-x-4 bottom-4 glass rounded-2xl px-5 py-4 flex justify-between items-center">
                <span className="font-serif text-2xl">{label}</span>
                <span className="text-burgundy text-sm">Shop</span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Bestsellers */}
      <Section className="pt-24">
        <Heading title="Bestsellers" sub="The pieces our customers reorder." />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {best.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        <div className="text-center mt-10"><Link to="/shop" className="btn btn-ghost">View all products</Link></div>
      </Section>

      {/* Mesh banner */}
      <Section className="pt-24">
        <div className="rounded-3xl bg-burgundy text-ivory p-8 md:p-14 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl">Breathable German mesh, made for warm climates.</h2>
            <p className="mt-4 text-ivory/75 max-w-md">Lightweight, ventilated and soft on the scalp, so you can wear it all day without the heat.</p>
            <Link to="/shop" onClick={() => dispatch({ type: 'preset', value: { category: ['Mesh'] } })} className="btn mt-7 bg-ivory text-burgundy hover:bg-champagne">Shop mesh</Link>
          </div>
          <div className="aspect-[16/10] rounded-2xl overflow-hidden">
            <Pimg p={{ img: 'wig', z: 130, x: 50, y: 25, name: 'Chestnut wavy wig' }} />
          </div>
        </div>
      </Section>

      <PayStrip />
      <ContactBlock />
    </main>
  )
}
