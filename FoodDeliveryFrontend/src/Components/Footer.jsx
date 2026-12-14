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
    <footer className="bg-gray-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        <div>
          <Link to="/" className="text-2xl font-extrabold">
            Foodie<span className="text-orange-500">Go.</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            Bringing your favourite food closer to you. Discover great
            restaurants and enjoy delicious meals delivered to your door.
          </p>
          <div className="mt-5 flex gap-4 text-xl text-gray-400">
            <a href="#instagram" aria-label="Instagram" className="hover:text-orange-500"><FiInstagram /></a>
            <a href="#facebook" aria-label="Facebook" className="hover:text-orange-500"><FiFacebook /></a>
            <a href="#twitter" aria-label="Twitter" className="hover:text-orange-500"><FiTwitter /></a>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-5 flex flex-col gap-4 text-sm text-gray-400">
            <Link to="/" className="hover:text-orange-400">Home</Link>
            <Link to="/#categories" className="hover:text-orange-400">Food Categories</Link>
            <Link to="/#restaurants" className="hover:text-orange-400">Restaurants</Link>
            <Link to="/orders" className="hover:text-orange-400">My Orders</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Account</h3>
          <div className="mt-5 flex flex-col gap-4 text-sm text-gray-400">
            <Link to="/login" className="hover:text-orange-400">Login</Link>
            <Link to="/signup" className="hover:text-orange-400">Create Account</Link>
            <Link to="/cart" className="hover:text-orange-400">My Cart</Link>
            <Link to="/orders" className="hover:text-orange-400">Order History</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Get in touch</h3>
          <div className="mt-5 flex flex-col gap-4 text-sm text-gray-400">
            <p className="flex items-center gap-3">
              <FiMapPin className="shrink-0 text-orange-500" />
              Bengaluru, India
            </p>
            <p className="flex items-center gap-3">
              <FiMail className="shrink-0 text-orange-500" />
              support@foodiego.com
            </p>
          </div>
          <p className="mt-5 text-xs leading-6 text-gray-500">
            Fresh food. Happy moments. Every day.
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 px-5 py-5 text-center text-xs text-gray-500">
        © 2026 FoodieGo. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer