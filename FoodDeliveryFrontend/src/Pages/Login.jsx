
import { Link } from 'react-router-dom'
import { FiMail, FiLock } from 'react-icons/fi'

function Login() {
  const handleLogin = (event) => {
    event.preventDefault()
    alert('Login form is ready. Backend connection will be added next.')
  }

  return (
    <div className="h-[680px] max-h-[calc(100dvh-2rem)] w-full overflow-hidden rounded-3xl border border-white/70 bg-white/95 shadow-2xl backdrop-blur-md">

      <div className="auth-scroll h-full overflow-y-auto p-7 sm:p-10">

        <Link to="/" className="text-2xl font-extrabold">
          <span className="text-orange-500">Foodie</span>
          <span className="text-gray-900">Go.</span>
        </Link>

        <div className="mt-8">
          <p className="text-sm font-bold text-orange-500">
            WELCOME BACK
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
            Login to your account
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Sign in to continue ordering your favourite food.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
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
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
              <FiLock className="shrink-0 text-gray-400" />

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="w-full py-3.5 text-sm outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-orange-500 py-3.5 font-bold text-white shadow-md transition duration-300 hover:bg-orange-600 hover:shadow-lg"
          >
            Login
          </button>

        </form>

        <p className="mt-7 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link
            to="/signup"
            className="font-bold text-orange-500 hover:text-orange-600"
          >
            Sign Up
          </Link>
        </p>

        <Link
          to="/"
          className="mt-6 block text-center text-sm text-gray-500 transition hover:text-orange-500"
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Login
