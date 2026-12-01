import { Link } from 'react-router-dom'
import Section from '../components/ui/Section'

// Shown for any address that does not match a route, e.g. /banana
export default function NotFound() {
  return (
    <main>
      <Section className="py-28 text-center">
        <h1 className="font-serif font-medium text-5xl md:text-7xl text-burgundy">Page not found</h1>
        <p className="text-taupe mt-3 mb-8">That address does not lead anywhere on our site.</p>
        <Link to="/" className="btn btn-primary">Back to home</Link>
      </Section>
    </main>
  )
}
