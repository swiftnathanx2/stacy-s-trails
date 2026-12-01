import ContactBlock from '../components/ContactBlock'

// The Contact page is the same contact block used on the home page, with less space above it.
// (This page was missing from the original file, so it was rebuilt.)
export default function Contact() {
  return (
    <main>
      <ContactBlock className="pt-12" />
    </main>
  )
}
