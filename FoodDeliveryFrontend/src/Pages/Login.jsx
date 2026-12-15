
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff
} from 'react-icons/fi'
import { toast } from 'react-toastify'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleLogin = async (event) => {
    event.preventDefault()

    const formData = new FormData(event.target)
    const userData = new URLSearchParams()

    userData.append('email', formData.get('email'))
    userData.append('password', formData.get('password'))

    try {
      setLoading(true)

      const response = await fetch(
        'http://localhost:8080/FoodDelivery/login',
        {
          method: 'POST',
          credentials: 'include',
          body: userData
        }
      )

      const message = await response.text()

      if (response.ok) {
        toast.success(message || 'Login successful!')

        // Notify Navbar to refresh the login status.
        window.dispatchEvent(new Event('auth-change'))

        navigate('/')
      } else {
        toast.error(message || 'Login failed. Please try again.')
      }

    } catch (error) {
      console.error('Login error:', error)
      toast.error('Unable to connect to the backend server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/95 shadow-2xl backdrop-blur-md">

      <div className="auth-scroll overflow-y-auto p-6 sm:p-8 md:p-10">

        {/* Logo */}
        <Link
          to="/"
          className="inline-block text-2xl font-extrabold"
        >
          <span className="text-orange-500">Foodie</span>
          <span className="text-gray-900">Go.</span>
        </Link>

        {/* Heading */}
        <div className="mt-7 sm:mt-8">
          <p className="text-xs font-bold tracking-widest text-orange-500 sm:text-sm">
            WELCOME BACK
          </p>

          <h1 className="mt-2 text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">
            Login to your account
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Sign in to continue ordering your favourite food.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="mt-7 space-y-5 sm:mt-8">

          {/* Email */}
          <div>
            <label
              htmlFor="login-email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
              <FiMail className="shrink-0 text-gray-400" />

              <input
                id="login-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="min-w-0 w-full bg-transparent py-3.5 text-sm outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="login-password"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
              <FiLock className="shrink-0 text-gray-400" />

              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="min-w-0 w-full bg-transparent py-3.5 text-sm outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(previous => !previous)}
                className="shrink-0 text-gray-400 transition hover:text-orange-500"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword
                  ? <FiEyeOff size={20} />
                  : <FiEye size={20} />
                }
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-orange-500 py-3.5 font-bold text-white shadow-md transition duration-300 hover:bg-orange-600 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        {/* Signup Link */}
        <p className="mt-7 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link
            to="/signup"
            className="font-bold text-orange-500 transition hover:text-orange-600"
          >
            Sign Up
          </Link>
        </p>

        {/* Home Link */}
        <Link
          to="/"
          className="mt-5 block text-center text-sm text-gray-500 transition hover:text-orange-500"
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Login
