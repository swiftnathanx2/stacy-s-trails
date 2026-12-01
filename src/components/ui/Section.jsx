// A centered content column with the site's standard side padding.
export default function Section({ children, className = '' }) {
  return <section className={'mx-auto max-w-7xl px-5 md:px-8 ' + className}>{children}</section>
}
