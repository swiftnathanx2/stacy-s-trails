import { Outlet } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import MobileMenu from '../components/layout/MobileMenu'
import CartDrawer from '../components/layout/CartDrawer'
import WaFloat from '../components/WaFloat'
import ScrollToTop from '../components/ScrollToTop'

// The frame every page sits inside. <Outlet /> is the hole where the current page appears.
export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Outlet />
      <Footer />
      <MobileMenu />
      <CartDrawer />
      <WaFloat />
    </>
  )
}
