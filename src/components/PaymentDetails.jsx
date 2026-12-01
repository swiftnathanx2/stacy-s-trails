import { useStore } from '../contexts/StoreContext'
import { fmt } from '../utils/format'
import { waLink } from '../utils/whatsapp'
import { copyText } from '../utils/clipboard'
import { dialHref } from '../utils/dial'

// Shows how to pay with the chosen method.
// Props: method (an entry of PAY), amount (number), orderId (optional, known after the order is placed).
export default function PaymentDetails({ method, amount, orderId }) {
  const { flash } = useStore()

  // Copy something and tell the customer whether it worked (flash = the little toast message).
  const copy = async (text, what) => {
    const ok = await copyText(text)
    flash(ok ? what + ' copied' : 'Could not copy, please copy it by hand')
  }

  // A ready-typed WhatsApp message asking for this method's details.
  const askMsg =
    'Hello Stacy’s Trails, I would like to pay ' + fmt(amount) + ' by ' + method.name +
    (orderId ? ' for order ' + orderId : '') + '. Please send me the payment details.'

  return (
    <div className="mt-4 rounded-2xl border border-champagne bg-white/50 p-5">
      <p className="text-sm text-taupe leading-relaxed">{method.note}</p>

      {method.account ? (
        // The account is filled in: show it with a Copy button.
        <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
          <div>
            <p className="text-xs text-taupe">{method.accountLabel}</p>
            <p className="font-serif text-2xl break-all">{method.account}</p>
          </div>
          <button type="button" className="btn btn-ghost !py-2" onClick={() => copy(method.account, method.accountLabel)}>Copy</button>
        </div>
      ) : (
        // Not filled in yet: send the customer to WhatsApp to get the details.
        <a href={waLink(askMsg)} target="_blank" rel="noopener" className="btn btn-ghost mt-4 !py-2.5">Get {method.name} details on WhatsApp</a>
      )}

      <p className="mt-4 text-sm">Amount to pay: <b className="text-burgundy font-medium">{fmt(amount)}</b></p>

      {method.ussd && (
        <div className="mt-4 flex items-center gap-3 flex-wrap">
          {/* tel: opens the phone dialler, so this works on a phone and does nothing useful on a laptop. */}
          <a href={dialHref(method.ussd)} className="btn btn-primary !py-2.5">Open {method.name} menu</a>
          <button type="button" className="text-sm underline text-taupe" onClick={() => copy(method.ussd, 'Code')}>or dial {method.ussd}</button>
        </div>
      )}
    </div>
  )
}
