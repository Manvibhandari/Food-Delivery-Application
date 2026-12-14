import { FiPlus, FiMinus, FiStar } from 'react-icons/fi'

function FoodCard({ food, quantity = 0, onAdd, onRemove }) {
  return (
    <article className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:gap-5 sm:p-5">
      <div className="min-w-0 flex-1">
        <span className="mb-2 inline-flex rounded-md border border-green-600 px-1.5 py-0.5 text-[10px] font-bold text-green-700">
          VEG
        </span>

        <h3 className="text-base font-bold text-gray-900 sm:text-lg">
          {food.name}
        </h3>

        <p className="mt-2 text-sm font-bold text-gray-800">
          ₹{food.price}
        </p>

        <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500 sm:text-sm">
          {food.description}
        </p>

        {food.rating && (
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gray-600">
            <FiStar className="fill-yellow-400 text-yellow-400" />
            {food.rating}
          </span>
        )}
      </div>

      <div className="relative flex w-28 shrink-0 flex-col items-center sm:w-36">
        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
          className="h-24 w-28 rounded-xl object-cover sm:h-28 sm:w-36"
        />

        {quantity === 0 ? (
          <button
            onClick={() => onAdd(food)}
            className="absolute -bottom-3 rounded-lg border border-orange-200 bg-white px-7 py-2 text-sm font-bold text-orange-600 shadow-sm transition hover:bg-orange-500 hover:text-white"
          >
            ADD <FiPlus className="ml-1 inline" />
          </button>
        ) : (
          <div className="absolute -bottom-3 flex items-center gap-4 rounded-lg border border-orange-200 bg-white px-3 py-2 text-sm font-bold text-orange-600 shadow-sm">
            <button onClick={() => onRemove(food.id)} aria-label="Decrease quantity">
              <FiMinus />
            </button>
            <span>{quantity}</span>
            <button onClick={() => onAdd(food)} aria-label="Increase quantity">
              <FiPlus />
            </button>
          </div>
        )}
      </div>
    </article>
  )
}

export default FoodCard