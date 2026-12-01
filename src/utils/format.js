// Pure helper functions: same input always gives the same output, no React inside.

export const FREE_SHIP = 150000 // free delivery above this subtotal (FCFA)
export const SHIP_FEE = 5000    // delivery fee below that

// 220000 -> "220 000 FCFA"
export const fmt = (n) => Math.round(n).toLocaleString('fr-FR') + ' FCFA'

// Extra cost added for a longer wig, or a denser one
export const LEN_ADD = { 12: 0, 16: 20000, 20: 45000, 24: 75000, 28: 110000, 30: 140000 }
export const DEN_ADD = { 150: 0, 180: 35000, 250: 80000 }

// Price of one unit = base price + length surcharge + density surcharge
export const unitPrice = (p, len, den) => p.basePrice + LEN_ADD[len] + DEN_ADD[den]
