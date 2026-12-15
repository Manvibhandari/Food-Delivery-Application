
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiUser,
  FiMail,
  FiLock,
  FiPhone,
  FiEye,
  FiEyeOff,
} from 'react-icons/fi'

function Signup() {
  const [showPassword, setShowPassword] = useState(false)

  const handleSignup = async (event) => {
    event.preventDefault()

    const formData = new FormData(event.target)
    const userData = new URLSearchParams()

    userData.append('name', formData.get('name'))
    userData.append('email', formData.get('email'))
    userData.append('phone', formData.get('phone'))
    userData.append('password', formData.get('password'))

    try {
      const response = await fetch(
        'http://localhost:8080/FoodDelivery/signup',
        {
          method: 'POST',
          body: userData,
          credentials: 'include',
        }
      )

      const message = await response.text()

      if (response.ok) {
        alert(message)
        event.target.reset()
      } else {
        alert(message)
      }
    } catch (error) {
      console.error('Signup error:', error)
      alert('Unable to connect to the backend server.')
    }
  }

  return (
    <div className="max-h-[calc(100dvh-2rem)] w-full overflow-hidden rounded-3xl border border-white/70 bg-white/95 shadow-2xl backdrop-blur-md">

      <div className="auth-scroll max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-9">

        <Link to="/" className="text-2xl font-extrabold">
          <span className="text-orange-500">Foodie</span>
          <span className="text-gray-900">Go.</span>
        </Link>

        <div className="mt-6">
          <p className="text-sm font-bold text-orange-500">
            JOIN FOODIEGO
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
            Create Account
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Sign up and get your favourite food delivered to your doorstep.
          </p>
        </div>

        <form onSubmit={handleSignup} className="mt-6 space-y-4">

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
              <FiUser className="shrink-0 text-gray-400" />

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                autoComplete="name"
                required
                className="w-full py-3.5 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
              <FiMail className="shrink-0 text-gray-400" />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="w-full py-3.5 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Phone Number
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
              <FiPhone className="shrink-0 text-gray-400" />

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                autoComplete="tel"
                pattern="[0-9]{10}"
                title="Please enter a 10-digit phone number"
                required
                className="w-full py-3.5 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
              <FiLock className="shrink-0 text-gray-400" />

              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Create a password"
                autoComplete="new-password"
                minLength={6}
                required
                className="w-full py-3.5 text-sm outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="shrink-0 text-gray-400 transition hover:text-orange-500"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <FiEyeOff size={19} /> : <FiEye size={19} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-orange-500 py-3.5 font-bold text-white shadow-md transition hover:bg-orange-600 hover:shadow-lg"
          >
            Create Account
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-bold text-orange-500 hover:text-orange-600"
          >
            Login
          </Link>
        </p>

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

export default Signup
