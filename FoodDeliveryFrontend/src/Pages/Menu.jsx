import { useParams, Link } from 'react-router-dom'
import { FiArrowLeft, FiClock, FiStar, FiShoppingBag } from 'react-icons/fi'
import { useState } from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import FoodCard from '../Components/FoodCard'

const restaurantData = {
  '1': {
    name: 'The Burger House',
    cuisine: 'Burgers, Fast Food',
    rating: '4.5',
    time: '25-30 min',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=900',
    description: 'Delicious burgers made fresh with quality ingredients.',
  },
  '2': {
    name: 'Pizza Paradise',
    cuisine: 'Pizza, Italian',
    rating: '4.3',
    time: '30-35 min',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900',
    description: 'Freshly baked pizzas with delicious toppings.',
  },
  '3': {
    name: 'Biryani House',
    cuisine: 'Biryani, North Indian',
    rating: '4.6',
    time: '25-35 min',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=900',
    description: 'Aromatic biryani and authentic Indian flavours.',
  },
  '4': {
    name: 'Sweet Treats',
    cuisine: 'Desserts, Ice Cream',
    rating: '4.4',
    time: '20-25 min',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900',
    description: 'Sweet treats to make your day a little better.',
  },
  '5': {
    name: 'Wok & Roll',
    cuisine: 'Chinese, Asian',
    rating: '4.2',
    time: '25-30 min',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=900',
    description: 'Delicious Asian favourites prepared fresh.',
  },
  '6': {
    name: 'Fresh Bites',
    cuisine: 'Healthy Food, Salads',
    rating: '4.7',
    time: '20-25 min',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900',
    description: 'Fresh, colourful and wholesome meals.',
  },
  '7': {
    name: 'South Spice',
    cuisine: 'South Indian, Dosa',
    rating: '4.5',
    time: '20-30 min',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=900',
    description: 'Traditional South Indian favourites.',
  },
  '8': {
    name: 'Sandwich Corner',
    cuisine: 'Sandwiches, Snacks',
    rating: '4.1',
    time: '15-25 min',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900',
    description: 'Quick bites, sandwiches and tasty snacks.',
  },
}

const foodItems = [
  { id: 101, restaurantId: '1', name: 'Classic Veg Burger', price: 149, category: 'Burgers', rating: '4.4', description: 'Crispy vegetable patty, fresh lettuce and our special sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { id: 102, restaurantId: '1', name: 'Cheese Burger', price: 189, category: 'Burgers', rating: '4.6', description: 'A delicious burger loaded with melted cheese.', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=400' },
  { id: 103, restaurantId: '1', name: 'French Fries', price: 99, category: 'Sides', rating: '4.3', description: 'Golden, crispy and perfectly salted fries.', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400' },

  { id: 201, restaurantId: '2', name: 'Margherita Pizza', price: 249, category: 'Pizza', rating: '4.5', description: 'Classic pizza topped with mozzarella and fresh basil.', image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=400' },
  { id: 202, restaurantId: '2', name: 'Farmhouse Pizza', price: 329, category: 'Pizza', rating: '4.6', description: 'Loaded with fresh vegetables and cheese.', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400' },
  { id: 203, restaurantId: '2', name: 'Garlic Bread', price: 119, category: 'Sides', rating: '4.2', description: 'Toasted garlic bread with herbs and butter.', image: 'https://images.unsplash.com/photo-1619531040576-f9416740661b?w=400' },

  { id: 301, restaurantId: '3', name: 'Chicken Biryani', price: 269, category: 'Biryani', rating: '4.7', description: 'Fragrant basmati rice cooked with aromatic spices.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400' },
  { id: 302, restaurantId: '3', name: 'Veg Biryani', price: 199, category: 'Biryani', rating: '4.4', description: 'Flavourful rice with fresh vegetables and spices.', image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400' },

  { id: 401, restaurantId: '4', name: 'Chocolate Dessert', price: 159, category: 'Desserts', rating: '4.6', description: 'Rich chocolate dessert for your sweet cravings.', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400' },
  { id: 402, restaurantId: '4', name: 'Ice Cream Sundae', price: 129, category: 'Desserts', rating: '4.5', description: 'Creamy ice cream with chocolate sauce.', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },

  { id: 501, restaurantId: '5', name: 'Veg Hakka Noodles', price: 179, category: 'Chinese', rating: '4.3', description: 'Stir-fried noodles with fresh vegetables.', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400' },
  { id: 601, restaurantId: '6', name: 'Fresh Garden Salad', price: 189, category: 'Healthy Food', rating: '4.7', description: 'A fresh mix of greens, vegetables and dressing.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400' },
  { id: 701, restaurantId: '7', name: 'Masala Dosa', price: 119, category: 'South Indian', rating: '4.5', description: 'Crispy dosa filled with spiced potato masala.', image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400' },
  { id: 801, restaurantId: '8', name: 'Grilled Sandwich', price: 149, category: 'Sandwiches', rating: '4.2', description: 'Toasted sandwich with fresh vegetables and cheese.', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400' },
]

function getCart() {
  try {
    return JSON.parse(localStorage.getItem('foodieCart')) || []
  } catch {
    return []
  }
}

function Menu() {
  const { restaurantId } = useParams()
  const restaurant = restaurantData[restaurantId]
  const [cart, setCart] = useState(getCart)

  const items = foodItems.filter((food) => food.restaurantId === restaurantId)

  const updateCart = (updatedCart) => {
    setCart(updatedCart)
    localStorage.setItem('foodieCart', JSON.stringify(updatedCart))
  }

  const addToCart = (food) => {
    const existing = cart.find((item) => item.id === food.id)

    if (cart.length > 0 && cart.some((item) => item.restaurantId !== restaurantId)) {
      const confirmed = window.confirm(
        'Your cart contains items from another restaurant. Clear it and add this item?',
      )
      if (!confirmed) return
      updateCart([{ ...food, quantity: 1, restaurantName: restaurant.name }])
      return
    }

    if (existing) {
      updateCart(cart.map((item) =>
        item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item,
      ))
    } else {
      updateCart([...cart, { ...food, quantity: 1, restaurantName: restaurant.name }])
    }
  }

  const removeFromCart = (foodId) => {
    const updated = cart
      .map((item) =>
        item.id === foodId ? { ...item, quantity: item.quantity - 1 } : item,
      )
      .filter((item) => item.quantity > 0)

    updateCart(updated)
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  if (!restaurant) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <h1 className="text-2xl font-bold">Restaurant not found</h1>
        <Link to="/" className="mt-4 font-semibold text-orange-500">Back to home</Link>
      </div>
    )
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-orange-500">
            <FiArrowLeft /> Back to restaurants
          </Link>

          <div className="mt-6 overflow-hidden rounded-3xl bg-white shadow-sm">
            <div className="relative h-56 sm:h-72">
              <img src={restaurant.image} alt={restaurant.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white sm:left-9">
                <h1 className="text-3xl font-extrabold sm:text-4xl">{restaurant.name}</h1>
                <p className="mt-2 text-sm text-white/85">{restaurant.cuisine}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 p-5 sm:p-7">
              <span className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <FiStar className="fill-yellow-400 text-yellow-400" /> {restaurant.rating} Rating
              </span>
              <span className="flex items-center gap-2 text-sm text-gray-600">
                <FiClock /> {restaurant.time}
              </span>
              <p className="w-full text-sm text-gray-500 sm:w-auto">{restaurant.description}</p>
            </div>
          </div>

          <div className="mb-8 mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold text-orange-500">FRESHLY PREPARED</p>
              <h2 className="mt-2 text-3xl font-extrabold text-gray-900">Our Menu</h2>
              <p className="mt-2 text-sm text-gray-500">Choose your favourites and add them to your cart.</p>
            </div>

            <Link to="/cart" className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600">
              <FiShoppingBag /> View Cart ({cartCount})
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {items.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                quantity={cart.find((item) => item.id === food.id)?.quantity || 0}
                onAdd={addToCart}
                onRemove={removeFromCart}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Menu