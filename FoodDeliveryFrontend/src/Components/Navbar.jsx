
import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  FiSearch,
  FiUser,
  FiMenu,
  FiX,
  FiShoppingBag,
  FiMapPin,
  FiChevronDown,
  FiPackage,
} from 'react-icons/fi'

function Navbar({ searchTerm = '', onSearchChange }) {
  const [loggedInUser, setLoggedInUser] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [locationText, setLocationText] = useState('Bengaluru')
  const [showLocation, setShowLocation] = useState(false)

  const currentLocation = useLocation()
  const navigate = useNavigate()

  const isHome = currentLocation.pathname === '/'

  // Check whether a user is logged in
  const checkLoginStatus = useCallback(async () => {
    try {
      const response = await fetch(
        'http://localhost:8080/FoodDelivery/profile',
        {
          method: 'GET',
          credentials: 'include',
        }
      )

      if (response.ok) {
        const user = await response.json()
        setLoggedInUser(user)
      } else {
        setLoggedInUser(null)
      }
    } catch (error) {
      console.error('Unable to check login status:', error)
      setLoggedInUser(null)
    }
  }, [])

  // Check login status on page load and after login/logout
  useEffect(() => {
    checkLoginStatus()

    window.addEventListener('auth-change', checkLoginStatus)

    return () => {
      window.removeEventListener('auth-change', checkLoginStatus)
    }
  }, [checkLoginStatus])

  // Scroll to homepage sections
  const scrollToSection = (sectionId) => {
    setMenuOpen(false)

    if (isHome) {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    } else {
      navigate(`/#${sectionId}`)
    }
  }

  // Handle food search
  const handleSearch = (event) => {
    if (onSearchChange) {
      onSearchChange(event.target.value)
    } else if (event.target.value.trim()) {
      navigate(`/?search=${encodeURIComponent(event.target.value)}`)
    }
  }

  const navigationLinks = [
    { label: 'Home', action: () => scrollToSection('home') },
    { label: 'Categories', action: () => scrollToSection('categories') },
    { label: 'Restaurants', action: () => scrollToSection('restaurants') },
  ]

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">

      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 text-2xl font-extrabold tracking-tight"
        >
          <span className="text-orange-500">Foodie</span>
          <span className="text-gray-900">Go.</span>
        </Link>

        {/* Delivery Location - Desktop */}
        <div className="relative hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => setShowLocation(!showLocation)}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-orange-50"
          >
            <FiMapPin className="text-xl text-orange-500" />

            <span>
              <span className="block text-xs text-gray-400">
                Delivering to
              </span>

              <span className="flex items-center gap-1 text-sm font-bold text-gray-800">
                {locationText}
                <FiChevronDown className="text-gray-400" />
              </span>
            </span>
          </button>

          {showLocation && (
            <div className="absolute left-0 top-16 z-50 w-72 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Enter your delivery location
              </label>

              <input
                value={locationText}
                onChange={(event) => setLocationText(event.target.value)}
                placeholder="Enter city or area"
                className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-orange-400"
              />

              <button
                type="button"
                onClick={() => setShowLocation(false)}
                className="mt-3 w-full rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Confirm location
              </button>
            </div>
          )}
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {navigationLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="text-sm font-semibold text-gray-600 transition hover:text-orange-500"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">

          {/* Search */}
          <div className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2.5 focus-within:border-orange-400">
            <FiSearch className="text-gray-400" />

            <input
              type="search"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search food..."
              className="w-32 bg-transparent text-sm outline-none placeholder:text-gray-400 xl:w-40"
            />
          </div>

          {/* Orders */}
          <Link
            to="/orders"
            className="rounded-full p-3 text-gray-600 transition hover:bg-orange-50 hover:text-orange-500"
            title="My orders"
          >
            <FiPackage className="text-xl" />
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="rounded-full p-3 text-gray-600 transition hover:bg-orange-50 hover:text-orange-500"
            title="Shopping cart"
          >
            <FiShoppingBag className="text-xl" />
          </Link>

          {/* Profile / Login */}
          {loggedInUser ? (
            <Link
              to="/profile"
              title="My Profile"
              aria-label="My Profile"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-orange-500 transition hover:bg-orange-200"
            >
              <FiUser className="text-xl" />
            </Link>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              <FiUser />
              Login
            </Link>
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-2xl text-gray-800 hover:bg-orange-50 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-5 shadow-lg lg:hidden">

          {/* Mobile Location */}
          <div className="mb-5 flex items-center gap-2 rounded-xl bg-orange-50 p-3">
            <FiMapPin className="shrink-0 text-orange-500" />

            <input
              value={locationText}
              onChange={(event) => setLocationText(event.target.value)}
              placeholder="Enter your location"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="flex flex-col gap-5">

            {/* Navigation Links */}
            {navigationLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="text-left text-sm font-semibold text-gray-700 transition hover:text-orange-500"
              >
                {item.label}
              </button>
            ))}

            <Link
              to="/orders"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold text-gray-700"
            >
              My Orders
            </Link>

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold text-gray-700"
            >
              My Cart
            </Link>

            {/* Mobile Search */}
            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2">
              <FiSearch className="text-gray-400" />

              <input
                type="search"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search food or restaurants..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            {/* Mobile Profile / Login */}
            {loggedInUser ? (
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-orange-100 px-5 py-3 font-bold text-orange-600 transition hover:bg-orange-200"
              >
                <FiUser />
                My Profile
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-orange-500 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Login / Sign Up
              </Link>
            )}

          </div>
        </div>
      )}

    </nav>
  )
}

export default Navbar
