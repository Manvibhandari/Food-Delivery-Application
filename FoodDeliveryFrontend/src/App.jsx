
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate
} from 'react-router-dom'

import Home from './Pages/Home'
import Login from './Pages/Login'
import Signup from './Pages/Signup'
import Menu from './Pages/Menu'
import Cart from './Pages/Cart'
import Orders from './Pages/Orders'
import Profile from './Pages/Profile'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function AppContent() {
  const location = useLocation()
  const navigate = useNavigate()

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/signup'

  if (isAuthPage) {
    return (
      <>
        {/* Homepage remains visible behind the authentication popup */}
        <Home />

        {/* Background overlay */}
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 px-3 py-4 backdrop-blur-sm sm:px-6"
          onClick={() => navigate('/')}
        >

          {/* Authentication popup */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label={location.pathname === '/login' ? 'Login' : 'Sign up'}
            className="my-auto w-full max-w-md"
            onClick={(event) => event.stopPropagation()}
          >
            {location.pathname === '/login' ? (
              <Login />
            ) : (
              <Signup />
            )}

          </div>
        </div>
      </>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/menu/:restaurantId"
        element={<Menu />}
      />

      <Route
        path="/cart"
        element={<Cart />}
      />

      <Route
        path="/orders"
        element={<Orders />}
      />

      <Route
        path="/profile"
        element={<Profile />}
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />

      {/* Global Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        theme="light"
        newestOnTop
        closeOnClick
        pauseOnHover
      />
    </BrowserRouter>
  )
}

export default App
