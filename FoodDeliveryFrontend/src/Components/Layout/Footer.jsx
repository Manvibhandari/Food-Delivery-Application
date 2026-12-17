
import { Link } from 'react-router-dom'
import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiMail,
  FiMapPin,
} from 'react-icons/fi'

function Footer() {
  return (
    <footer className="w-full overflow-hidden bg-gray-950 text-white">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-9 px-5 py-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 sm:px-6 sm:py-12 lg:grid-cols-4 lg:gap-8 lg:px-8 lg:py-14">

        {/* Brand Section */}
        <div className="min-w-0">

          <Link
            to="/"
            className="inline-block text-2xl font-extrabold tracking-tight transition hover:opacity-90 sm:text-3xl"
          >
            Foodie<span className="text-orange-500">Go.</span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400 sm:mt-5 sm:leading-7">
            Bringing your favourite food closer to you. Discover great
            restaurants and enjoy delicious meals delivered to your door.
          </p>

          {/* Social Media Links */}
          <div className="mt-5 flex items-center gap-3 text-xl text-gray-400 sm:gap-4">

            <a
              href="#instagram"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-gray-800 hover:text-orange-500"
            >
              <FiInstagram />
            </a>

            <a
              href="#facebook"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-gray-800 hover:text-orange-500"
            >
              <FiFacebook />
            </a>

            <a
              href="#twitter"
              aria-label="Twitter"
              className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-gray-800 hover:text-orange-500"
            >
              <FiTwitter />
            </a>

          </div>
        </div>

        {/* Explore Section */}
        <div className="min-w-0">

          <h3 className="text-base font-bold sm:text-lg">
            Explore
          </h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400 sm:mt-5 sm:gap-4">

            <Link
              to="/"
              className="w-fit transition hover:text-orange-400"
            >
              Home
            </Link>

            <Link
              to="/#categories"
              className="w-fit transition hover:text-orange-400"
            >
              Food Categories
            </Link>

            <Link
              to="/#restaurants"
              className="w-fit transition hover:text-orange-400"
            >
              Restaurants
            </Link>

            <Link
              to="/orders"
              className="w-fit transition hover:text-orange-400"
            >
              My Orders
            </Link>

          </div>
        </div>

        {/* Account Section */}
        <div className="min-w-0">

          <h3 className="text-base font-bold sm:text-lg">
            Account
          </h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-gray-400 sm:mt-5 sm:gap-4">

            <Link
              to="/login"
              className="w-fit transition hover:text-orange-400"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="w-fit transition hover:text-orange-400"
            >
              Create Account
            </Link>

            <Link
              to="/cart"
              className="w-fit transition hover:text-orange-400"
            >
              My Cart
            </Link>

            <Link
              to="/orders"
              className="w-fit transition hover:text-orange-400"
            >
              Order History
            </Link>

          </div>
        </div>

        {/* Contact Section */}
        <div className="min-w-0">

          <h3 className="text-base font-bold sm:text-lg">
            Get in touch
          </h3>

          <div className="mt-4 flex flex-col gap-4 text-sm text-gray-400 sm:mt-5">

            <p className="flex items-start gap-3 leading-6">
              <FiMapPin className="mt-0.5 shrink-0 text-lg text-orange-500" />
              <span>Bengaluru, India</span>
            </p>

            <p className="flex items-start gap-3 leading-6">
              <FiMail className="mt-0.5 shrink-0 text-lg text-orange-500" />
              <a
                href="mailto:support@foodiego.com"
                className="break-all transition hover:text-orange-400"
              >
                support@foodiego.com
              </a>
            </p>

          </div>

          <p className="mt-5 max-w-xs text-xs leading-6 text-gray-500">
            Fresh food. Happy moments. Every day.
          </p>

        </div>

      </div>

      {/* Copyright Section */}
      <div className="border-t border-gray-800 px-4 py-5 text-center sm:px-6 sm:py-6">

        <p className="text-[11px] leading-5 text-gray-500 sm:text-xs">
          © 2026 FoodieGo. All rights reserved.
        </p>

      </div>

    </footer>
  )
}

export default Footer
