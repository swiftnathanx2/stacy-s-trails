// One place that imports every picture. Vite turns each import into a real URL
// (and fingerprints the file name so browsers cache it correctly).
import k1 from './images/k1.jpg'
import k2 from './images/k2.jpg'
import k3 from './images/k3.jpg'
import k4 from './images/k4.jpg'
import k5 from './images/k5.jpg'
import k6 from './images/k6.jpg'
import k7 from './images/k7.jpg'
import k8 from './images/k8.jpg'
import k9 from './images/k9.jpg'
import k10 from './images/k10.jpg'
import k11 from './images/k11.jpg'
import hero from './images/hero.jpg'
import wig from './images/wig.jpg'
import logo from './images/logo.png'

// Same shape as the old IMG object, so IMG[p.img] keeps working everywhere.
export const IMG = { k1, k2, k3, k4, k5, k6, k7, k8, k9, k10, k11, hero, wig, logo }
