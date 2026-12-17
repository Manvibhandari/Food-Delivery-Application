import { Link } from 'react-router-dom'
import { FiArrowLeft, FiPackage, FiShoppingBag } from 'react-icons/fi'
import Navbar from '../Components/layout/Navbar'
import Footer from '../Components/layout/Footer'

function Orders() {
  let orders = []

  try {
    orders = JSON.parse(localStorage.getItem('foodieOrders')) || []
  } catch {
    orders = []
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-5 py-10 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-orange-500">
            <FiArrowLeft /> Back to home
          </Link>

          <div className="mb-9 mt-6">
            <p className="text-sm font-bold text-orange-500">YOUR FOOD JOURNEY</p>
            <h1 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              My Orders
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              View your previously placed orders.
            </p>
          </div>

          {orders.length === 0 ? (
            <div className="rounded-3xl bg-white px-5 py-16 text-center shadow-sm">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-3xl text-orange-500">
                <FiPackage />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-gray-900">No orders yet</h2>
              <p className="mt-2 text-sm text-gray-500">
                Your delicious food orders will appear here.
              </p>
              <Link to="/" className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3 font-bold text-white hover:bg-orange-600">
                <FiShoppingBag /> Start ordering
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => (
                <article key={order.id} className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-5">
                    <div>
                      <p className="text-xs font-semibold text-gray-400">ORDER ID</p>
                      <h2 className="mt-1 font-bold text-gray-900">{order.id}</h2>
                      <p className="mt-2 text-xs text-gray-500">{order.date}</p>
                    </div>
                    <span className="rounded-full bg-green-50 px-4 py-2 text-xs font-bold text-green-700">
                      {order.status}
                    </span>
                  </div>

                  <div className="space-y-4 py-5">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-14 w-14 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-bold text-gray-800">{item.name}</h3>
                          <p className="mt-1 text-xs text-gray-500">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-gray-800">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between border-t border-gray-100 pt-5">
                    <span className="text-sm font-semibold text-gray-600">Total paid</span>
                    <span className="text-lg font-extrabold text-gray-900">₹{order.total}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Orders