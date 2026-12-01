import { EMAIL, WA_DISPLAY } from '../data/siteConfig'
import { waLink } from '../utils/whatsapp'
import Icon, { I } from './ui/Icon'
import Section from './ui/Section'
import Heading from './ui/Heading'

// Three ways to reach the shop. Used on the home page and on the Contact page.
// (Rebuilt: the original file used it but never defined it.)
export default function ContactBlock({ className = 'pt-24' }) {
  const rows = [
    { icon: I.chat, title: 'WhatsApp', text: WA_DISPLAY, href: waLink('Hello Stacy’s Trails, I have a question.'), external: true },
    { icon: I.mail, title: 'Email', text: EMAIL, href: 'mailto:' + EMAIL },
    { icon: I.pin, title: 'Visit us', text: 'Bamenda, North West Region, Cameroon' },
  ]
  return (
    <Section className={className}>
      <Heading title="Talk to us" sub="Questions about a unit, a size or a delivery? We reply fastest on WhatsApp." />
      <div className="grid md:grid-cols-3 gap-5">
        {rows.map((r) => {
          const body = (
            <>
              <span className="text-burgundy"><Icon d={r.icon} size={28} /></span>
              <p className="font-serif text-2xl mt-4">{r.title}</p>
              <p className="text-taupe mt-1 break-words">{r.text}</p>
            </>
          )
          return r.href ? (
            <a key={r.title} href={r.href} target={r.external ? '_blank' : undefined} rel={r.external ? 'noopener' : undefined} className="glass rounded-3xl p-7 block hover:bg-white/70 transition">{body}</a>
          ) : (
            <div key={r.title} className="glass rounded-3xl p-7">{body}</div>
          )
        })}
      </div>
    </Section>
  )
}
