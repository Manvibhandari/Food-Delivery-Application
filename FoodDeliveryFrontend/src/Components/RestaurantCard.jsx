import { useNavigate } from 'react-router-dom'
import { FiStar, FiClock, FiArrowUpRight } from 'react-icons/fi'

function RestaurantCard({
  id,
  name,
  cuisine,
  rating,
  time,
  price,
  image,
  offer,
}) {
  const navigate = useNavigate()

  return (
    <article
      onClick={() => navigate(`/menu/${id}`)}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          loading="lazy"
        />

        <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-orange-600 shadow">
          {offer || 'Popular choice'}
        </span>

        <span className="absolute right-3 top-3 rounded-full bg-white p-2 text-gray-700 shadow transition group-hover:text-orange-500">
          <FiArrowUpRight />
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900">{name}</h3>

        <p className="mt-1 text-sm text-gray-500">{cuisine}</p>

        <div className="mt-5 flex items-center justify-between gap-2 text-sm">
          <span className="flex items-center gap-1 font-bold text-gray-800">
            <FiStar className="fill-yellow-400 text-yellow-400" />
            {rating}
          </span>

          <span className="flex items-center gap-1 text-gray-500">
            <FiClock />
            {time}
          </span>
        </div>

        <div className="mt-4 border-t border-gray-100 pt-4 text-sm font-semibold text-gray-700">
          {price}
        </div>
      </div>
    </article>
  )
}

export default RestaurantCard