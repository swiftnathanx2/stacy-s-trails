import { Link } from 'react-router-dom'
import { IMG } from '../../assets'

// <Link> is react-router's version of <a>: it changes the page without a full reload.
export default function Logo({ h = 44 }) {
  return (
    <Link to="/" aria-label="Stacy’s Trails home" className="block">
      <img src={IMG.logo} alt="Stacy’s Trails" className="logo" style={{ height: h + 'px', width: 'auto' }} />
    </Link>
  )
}
