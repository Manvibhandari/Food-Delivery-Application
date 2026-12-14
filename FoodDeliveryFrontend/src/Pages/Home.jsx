import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  FiArrowRight,
  FiClock,
  FiPercent,
  FiShield,
  FiTruck,
  FiSearch,
} from 'react-icons/fi'

import Navbar from '../Components/Navbar'
import RestaurantCard from '../Components/RestaurantCard'
import Footer from '../Components/Footer'

const sliderImages = [
  'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1600',
  'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1600',
  'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1600',
]

const categories = [
  { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400' },
  { name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { name: 'Biryani', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400' },
  { name: 'Desserts', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400' },
  { name: 'Chinese', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400' },
  { name: 'Sandwiches', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400' },
  { name: 'South Indian', image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400' },
  { name: 'Healthy Food', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400' },
]

const restaurants = [
  {
    id: '1',
    name: 'The Burger House',
    cuisine: 'Burgers, Fast Food',
    rating: '4.5',
    time: '25-30 min',
    price: '₹250 for two',
    offer: '20% OFF',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600',
    category: 'Burgers',
  },
  {
    id: '2',
    name: 'Pizza Paradise',
    cuisine: 'Pizza, Italian',
    rating: '4.3',
    time: '30-35 min',
    price: '₹350 for two',
    offer: 'FREE DELIVERY',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
    category: 'Pizza',
  },
  {
    id: '3',
    name: 'Biryani House',
    cuisine: 'Biryani, North Indian',
    rating: '4.6',
    time: '25-35 min',
    price: '₹300 for two',
    offer: 'BESTSELLER',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600',
    category: 'Biryani',
  },
  {
    id: '4',
    name: 'Sweet Treats',
    cuisine: 'Desserts, Ice Cream',
    rating: '4.4',
    time: '20-25 min',
    price: '₹200 for two',
    offer: '15% OFF',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600',
    category: 'Desserts',
  },
  {
    id: '5',
    name: 'Wok & Roll',
    cuisine: 'Chinese, Asian',
    rating: '4.2',
    time: '25-30 min',
    price: '₹280 for two',
    offer: 'POPULAR',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600',
    category: 'Chinese',
  },
  {
    id: '6',
    name: 'Fresh Bites',
    cuisine: 'Healthy Food, Salads',
    rating: '4.7',
    time: '20-25 min',
    price: '₹320 for two',
    offer: 'HEALTHY PICKS',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
    category: 'Healthy Food',
  },
  {
    id: '7',
    name: 'South Spice',
    cuisine: 'South Indian, Dosa',
    rating: '4.5',
    time: '20-30 min',
    price: '₹180 for two',
    offer: 'VALUE MEALS',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=600',
    category: 'South Indian',
  },
  {
    id: '8',
    name: 'Sandwich Corner',
    cuisine: 'Sandwiches, Snacks',
    rating: '4.1',
    time: '15-25 min',
    price: '₹220 for two',
    offer: 'QUICK BITES',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600',
    category: 'Sandwiches',
  },
]

function Home() {
  const [currentImage, setCurrentImage] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % sliderImages.length)
    }, 4000)

    return () => clearInterval(slider)
  }, [])

  useEffect(() => {
    const search = searchParams.get('search')
    if (search) setSearchTerm(search)
  }, [searchParams])

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesCategory =
      selectedCategory === 'All' || restaurant.category === selectedCategory

    const search = searchTerm.toLowerCase()
    const matchesSearch =
      restaurant.name.toLowerCase().includes(search) ||
      restaurant.cuisine.toLowerCase().includes(search) ||
      restaurant.category.toLowerCase().includes(search)

    return matchesCategory && matchesSearch
  })

  const scrollToRestaurants = () => {
    document.getElementById('restaurants')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  useEffect(() => {
  if (window.location.hash) {
    const sectionId = window.location.hash.substring(1)

    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
      })
    }, 150)
  }
}, [])

  return (
    <>
      <Navbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <main>
        <section id="home" className="scroll-mt-24 bg-orange-50 px-4 py-6 sm:px-6 sm:py-9">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl">
            <div className="relative h-64 sm:h-80 lg:h-[440px]">
              {sliderImages.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt="Delicious food"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                    currentImage === index ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

              <div className="absolute inset-0 flex items-center px-6 sm:px-12 lg:px-16">
                <div className="max-w-xl text-white">
                  <span className="inline-block rounded-full bg-white/20 px-4 py-2 text-xs font-semibold backdrop-blur-sm sm:text-sm">
                    GOOD FOOD, GOOD MOOD
                  </span>

                  <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                    Your cravings,
                    <br />
                    our <span className="text-orange-400">delivery.</span>
                  </h1>

                  <p className="mt-4 max-w-md text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
                    Discover the best food around you and get your favourites
                    delivered fresh to your doorstep.
                  </p>

                  <button
                    onClick={scrollToRestaurants}
                    className="mt-7 inline-flex items-center gap-3 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600"
                  >
                    Explore restaurants <FiArrowRight />
                  </button>
                </div>
              </div>

              <div className="absolute bottom-5 right-6 flex gap-2">
                {sliderImages.map((image, index) => (
                  <button
                    key={image}
                    onClick={() => setCurrentImage(index)}
                    aria-label={`Show banner ${index + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      currentImage === index ? 'w-7 bg-orange-500' : 'w-2 bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-5 px-5 py-8 sm:grid-cols-3 sm:py-10 lg:px-8">
          {[
            { icon: <FiTruck />, title: 'Fast Delivery', description: 'Your food, right on time.' },
            { icon: <FiShield />, title: 'Fresh & Safe', description: 'Quality meals from trusted kitchens.' },
            { icon: <FiClock />, title: 'Easy Ordering', description: 'A simple way to satisfy your cravings.' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4 rounded-2xl border border-gray-100 p-5">
              <div className="rounded-xl bg-orange-50 p-3 text-2xl text-orange-500">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{item.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{item.description}</p>
              </div>
            </div>
          ))}
        </section>

        <section id="categories" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-14 sm:py-20 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-bold text-orange-500">WHAT ARE YOU CRAVING?</p>
            <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Explore categories
            </h2>
            <p className="mt-3 text-sm text-gray-500 sm:text-base">
              Find something delicious for every kind of mood.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-4 lg:grid-cols-8">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => {
                  setSelectedCategory(category.name)
                  scrollToRestaurants()
                }}
                className="group text-center"
              >
                <div className="mx-auto h-24 w-24 overflow-hidden rounded-full bg-orange-50 ring-4 ring-transparent transition group-hover:ring-orange-100 sm:h-28 sm:w-28">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="mt-4 text-sm font-bold text-gray-800 transition group-hover:text-orange-500">
                  {category.name}
                </h3>
              </button>
            ))}
          </div>
        </section>

        <section className="bg-orange-50 px-5 py-12 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-orange-500 px-7 py-9 text-white sm:flex-row sm:items-center sm:px-12 sm:py-12">
            <div>
              <span className="flex items-center gap-2 text-sm font-bold text-orange-100">
                <FiPercent /> SPECIAL OFFERS
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Good food. Better deals.
              </h2>
              <p className="mt-2 text-sm text-orange-50">
                Explore delicious choices and enjoy great value.
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedCategory('All')
                scrollToRestaurants()
              }}
              className="rounded-full bg-white px-6 py-3 font-bold text-orange-600 transition hover:bg-orange-50"
            >
              Explore offers <FiArrowRight className="ml-2 inline" />
            </button>
          </div>
        </section>

        <section id="restaurants" className="scroll-mt-24 bg-gray-50 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold text-orange-500">MADE FOR YOUR TASTE</p>
                <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Popular restaurants
                </h2>
                <p className="mt-3 text-sm text-gray-500 sm:text-base">
                  Explore local favourites and discover your next meal.
                </p>
              </div>

              <button
                onClick={() => setSelectedCategory('All')}
                className="w-fit text-sm font-bold text-orange-500 hover:text-orange-600"
              >
                View all restaurants <FiArrowRight className="ml-1 inline" />
              </button>
            </div>

            <div className="mb-8 flex flex-wrap gap-2">
              {['All', ...categories.map((category) => category.name)].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    selectedCategory === category
                      ? 'bg-orange-500 text-white'
                      : 'border border-gray-200 bg-white text-gray-600 hover:border-orange-300 hover:text-orange-500'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mb-8 flex max-w-md items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
              <FiSearch className="text-gray-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search restaurants or cuisines..."
                className="w-full text-sm outline-none"
              />
            </div>

            {filteredRestaurants.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} {...restaurant} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-white px-5 py-16 text-center">
                <h3 className="text-xl font-bold text-gray-800">No restaurants found</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Try another search or choose a different category.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedCategory('All')
                  }}
                  className="mt-5 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold text-orange-500">HOW IT WORKS</p>
            <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Delicious food in three simple steps
            </h2>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {[
              { number: '01', title: 'Choose your food', description: 'Browse restaurants and pick the dishes you love.' },
              { number: '02', title: 'Add to your cart', description: 'Select your favourite meals and review your order.' },
              { number: '03', title: 'Enjoy your meal', description: 'Place your order and get ready to enjoy.' },
            ].map((step) => (
              <div key={step.number} className="text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-xl font-extrabold text-orange-500">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-bold text-gray-900">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Home