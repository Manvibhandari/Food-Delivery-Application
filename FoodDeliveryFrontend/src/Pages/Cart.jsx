import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiMinus, FiPlus, FiShoppingBag, FiTrash2 } from 'react-icons/fi'
import Navbar from '../Components/layout/Navbar'
import Footer from '../Components/layout/Footer'

function readCart() {
  try {
    return JSON.parse(localStorage.getItem('foodieCart')) || []
  } catch {
    return []
  }
}

function Cart() {
  const [cart, setCart] = useState(readCart)
  const navigate = useNavigate()

  const updateCart = (updatedCart) => {
    setCart(updatedCart)
    localStorage.setItem('foodieCart', JSON.stringify(updatedCart))
  }

  const increaseQuantity = (id) => {
    updateCart(cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
    ))
  }

  const decreaseQuantity = (id) => {
    updateCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const removeItem = (id) => {
    updateCart(cart.filter((item) => item.id !== id))
  }

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const deliveryFee = cart.length > 0 ? 30 : 0
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + deliveryFee + tax

  const placeOrder = () => {
    if (cart.length === 0) return

    const previousOrders = JSON.parse(localStorage.getItem('foodieOrders') || '[]')

    const newOrder = {
      id: `FG${Date.now()}`,
      date: new Date().toLocaleString('en-IN'),
      items: cart,
      subtotal,
      deliveryFee,
      tax,
      total,
      status: 'Order Placed',
    }

    localStorage.setItem('foodieOrders', JSON.stringify([newOrder, ...previousOrders]))
    localStorage.removeItem('foodieCart')

    alert('Demo order placed successfully! Backend order processing will be connected later.')
    navigate('/orders')
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-5 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-orange-500">
            <FiArrowLeft /> Continue shopping
          </Link>

          <div className="mb-9 mt-6">
            <p className="text-sm font-bold text-orange-500">YOUR SELECTION</p>
            <h1 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Your Cart
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Review your items before placing your order.
            </p>
          </div>

          {cart.length === 0 ? (
            <div className="rounded-3xl bg-white px-5 py-16 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-3xl text-orange-500">
                <FiShoppingBag />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-gray-900">Your cart is empty</h2>
              <p className="mt-2 text-sm text-gray-500">
                Looks like you haven't added anything delicious yet.
              </p>
              <Link to="/" className="mt-7 inline-flex rounded-full bg-orange-500 px-7 py-3 font-bold text-white hover:bg-orange-600">
                Explore restaurants
              </Link>
            </div>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[1fr_370px]">
              <div className="space-y-4">
                {cart.map((item) => (
                  <article key={item.id} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm sm:p-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-24 rounded-xl object-cover sm:h-28 sm:w-28"
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-gray-900">{item.name}</h3>
                      <p className="mt-1 text-xs text-gray-500">{item.restaurantName}</p>
                      <p className="mt-3 font-bold text-gray-800">₹{item.price}</p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-4 rounded-lg border border-orange-200 px-3 py-2 text-sm font-bold text-orange-600">
                          <button onClick={() => decreaseQuantity(item.id)} aria-label="Decrease quantity">
                            <FiMinus />
                          </button>
                          {item.quantity}
                          <button onClick={() => increaseQuantity(item.id)} aria-label="Increase quantity">
                            <FiPlus />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700"
                        >
                          <FiTrash2 /> Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-28">
                <h2 className="text-xl font-extrabold text-gray-900">Bill details</h2>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>Item total</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Delivery fee</span>
                    <span>₹{deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Taxes (5%)</span>
                    <span>₹{tax}</span>
                  </div>

                  <div className="border-t border-dashed border-gray-200 pt-4">
                    <div className="flex justify-between text-base font-extrabold text-gray-900">
                      <span>To Pay</span>
                      <span>₹{total}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={placeOrder}
                  className="mt-7 w-full rounded-xl bg-orange-500 py-3.5 font-bold text-white transition hover:bg-orange-600"
                >
                  Place Order · ₹{total}
                </button>

                <p className="mt-4 text-center text-xs leading-5 text-gray-400">
                  Demo checkout only. Payment gateway and backend order processing will be added later.
                </p>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Cart