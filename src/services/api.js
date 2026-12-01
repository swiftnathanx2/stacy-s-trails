import { PRODUCTS } from '../data/products'

// Fake network delay so loading states are visible while there is no real backend.
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// When you build a real backend, only the bodies below change (use fetch/axios).
// The pages that call these functions will not need to be touched.
export const api = {
  async getProducts() { await wait(250); return PRODUCTS },                                  // GET /api/products
  async getProduct(id) { await wait(150); return PRODUCTS.find((p) => p.id === id) || null }, // GET /api/products/:id
  async placeOrder(order) {                                                                  // POST /api/orders
    await wait(700)
    return { orderId: 'ST-' + Math.floor(100000 + Math.random() * 899999), ...order }
  },
}
