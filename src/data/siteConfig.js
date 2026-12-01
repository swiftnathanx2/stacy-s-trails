// Business details you will edit most often. Nothing else in the code needs to change.
export const WA = '237675551479'            // WhatsApp number, digits only, with country code
export const WA_DISPLAY = '+237 675 551 479'
export const EMAIL = 'hello@stacystrails.com' // CHANGE THIS to your real email address

// Payment methods shown at checkout and in the payment strip.
//  account      = the number or account customers pay TO. Leave '' until you fill it in:
//                 while it is empty, the site offers "get the details on WhatsApp" instead.
//  accountLabel = what that value is called on screen.
//  ussd         = the code that opens the phone's mobile-money menu (null = none).
export const PAY = [
  { id: 'momo', name: 'MTN MoMo', color: '#FFCC00', ussd: '*126#', accountLabel: 'MTN MoMo number', account: '' /* e.g. '6XX XXX XXX' */,
    note: 'Pay with MTN Mobile Money from your phone.' },
  { id: 'om', name: 'Orange Money', color: '#FF7900', ussd: '#150#', accountLabel: 'Orange Money number', account: '' /* e.g. '6XX XXX XXX' */,
    note: 'Pay with Orange Money from your phone.' },
  { id: 'bank', name: 'Bank transfer', color: '#3A2620', ussd: null, accountLabel: 'Bank account', account: '' /* e.g. 'Bank name, account number, account name' */,
    note: 'Pay by bank transfer.' },
  { id: 'payoneer', name: 'Payoneer', color: '#FF4800', ussd: null, accountLabel: 'Payoneer email', account: '' /* e.g. 'you@email.com' */,
    note: 'Pay from abroad with Payoneer.' },
]
