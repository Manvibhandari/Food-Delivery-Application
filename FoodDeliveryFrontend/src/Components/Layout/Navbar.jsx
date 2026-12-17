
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

  // Close menu when switching to desktop screen
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Close mobile menu when pressing Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setShowLocation(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false)
    setShowLocation(false)
  }, [currentLocation.pathname])

  // Scroll to the requested homepage heading, accounting for the sticky navbar.
  const scrollToSection = (sectionId) => {
    setMenuOpen(false)

    const performScroll = () => {
      const target = document.getElementById(sectionId)

      if (!target) return

      const navbar = document.querySelector('nav')
      const navbarHeight = navbar?.getBoundingClientRect().height || 76
      const top =
        window.scrollY + target.getBoundingClientRect().top - navbarHeight - 14

      window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth',
      })
    }

    if (isHome) {
      // Allow the mobile menu to close before measuring the navbar height.
      window.setTimeout(performScroll, 120)
    } else {
      navigate(`/#${sectionId}`)
    }
  }

  // Handle food search
  const handleSearch = (event) => {
    const value = event.target.value

    if (onSearchChange) {
      onSearchChange(value)
    } else if (value.trim()) {
      navigate(`/?search=${encodeURIComponent(value)}`)
      setMenuOpen(false)
    }
  }

  const navigationLinks = [
    { label: 'Home', action: () => scrollToSection('home') },
    { label: 'Categories', action: () => scrollToSection('categories') },
    { label: 'Restaurants', action: () => scrollToSection('restaurants') },
  ]

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">

      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:min-h-[76px] sm:px-6 lg:gap-5 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="shrink-0 text-2xl font-extrabold tracking-tight"
        >
          <span className="text-orange-500">Foodie</span>
          <span className="text-gray-900">Go.</span>
        </Link>

        {/* Delivery Location - Desktop */}
        <div className="relative hidden shrink-0 items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => setShowLocation(!showLocation)}
            aria-expanded={showLocation}
            className="flex items-center gap-2 rounded-xl px-2 py-2 text-left transition hover:bg-orange-50 xl:px-3"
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
                className="mt-3 w-full rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Confirm location
              </button>
            </div>
          )}
        </div>

        {/* Desktop Navigation */}
        <div className="hidden shrink-0 items-center gap-5 xl:gap-7 lg:flex">
          {navigationLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="whitespace-nowrap text-sm font-semibold text-gray-600 transition hover:text-orange-500"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">

          {/* Search */}
          <div className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-2.5 transition focus-within:border-orange-400 xl:px-4">
            <FiSearch className="shrink-0 text-gray-400" />

            <input
              type="search"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search food..."
              className="w-24 bg-transparent text-sm outline-none placeholder:text-gray-400 xl:w-36"
            />
          </div>

          {/* Orders */}
          <Link
            to="/orders"
            className="rounded-full p-3 text-gray-600 transition hover:bg-orange-50 hover:text-orange-500"
            title="My orders"
            aria-label="My orders"
          >
            <FiPackage className="text-xl" />
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="rounded-full p-3 text-gray-600 transition hover:bg-orange-50 hover:text-orange-500"
            title="Shopping cart"
            aria-label="Shopping cart"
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
              className="flex items-center gap-2 whitespace-nowrap rounded-full bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600 xl:px-5"
            >
              <FiUser />
              Login
            </Link>
          )}
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-2xl text-gray-800 transition hover:bg-orange-50 lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>

      {/* Mobile and Tablet Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-gray-100 bg-white px-5 py-5 shadow-lg sm:px-6 lg:hidden"
        >

          {/* Mobile Location */}
          <div className="mb-5 rounded-xl bg-orange-50 p-3">
            <div className="mb-2 flex items-center gap-2">
              <FiMapPin className="shrink-0 text-orange-500" />

              <span className="text-xs font-semibold text-gray-500">
                Delivering to
              </span>
            </div>

            <div className="flex items-center gap-2">
              <input
                value={locationText}
                onChange={(event) => setLocationText(event.target.value)}
                placeholder="Enter your location"
                className="min-w-0 flex-1 rounded-lg border border-orange-100 bg-white px-3 py-2 text-sm outline-none focus:border-orange-400"
              />

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="shrink-0 rounded-lg bg-orange-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
              >
                Confirm
              </button>
            </div>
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
              className="text-sm font-semibold text-gray-700 transition hover:text-orange-500"
            >
              My Orders
            </Link>

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold text-gray-700 transition hover:text-orange-500"
            >
              My Cart
            </Link>

            {/* Mobile Search */}
            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5 focus-within:border-orange-400">
              <FiSearch className="shrink-0 text-gray-400" />

              <input
                type="search"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search food or restaurants..."
                className="w-full min-w-0 bg-transparent text-sm outline-none"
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
