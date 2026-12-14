
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'

import Home from './Pages/Home'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Menu from './Pages/Menu'
import Cart from './Pages/Cart'
import Orders from './Pages/Orders'

function AppContent() {
  const location = useLocation()

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/signup'

  if (isAuthPage) {
    return (
      <>
        {/* Actual homepage remains behind the popup */}
        <Home />

        {/* Background blur and overlay */}
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4 py-4 backdrop-blur-sm">

          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md"
          >
            {location.pathname === '/login'
              ? <Login />
              : <Signup />}
          </div>

        </div>
      </>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu/:restaurantId" element={<Menu />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
