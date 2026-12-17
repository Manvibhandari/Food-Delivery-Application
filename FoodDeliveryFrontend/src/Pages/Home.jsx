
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

import Navbar from '../Components/layout/Navbar'
import RestaurantCard from '../Components/food/RestaurantCard'
import Footer from '../Components/layout/Footer'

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

  // Automatically change hero slider image
  useEffect(() => {
    const slider = setInterval(() => {
      setCurrentImage((previous) => (previous + 1) % sliderImages.length)
    }, 4000)

    return () => clearInterval(slider)
  }, [])

  // Read search query from URL
  useEffect(() => {
    const search = searchParams.get('search')
    if (search) setSearchTerm(search)
  }, [searchParams])

  // Filter restaurants by category and search
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesCategory =
      selectedCategory === 'All' || restaurant.category === selectedCategory

    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      restaurant.name.toLowerCase().includes(search) ||
      restaurant.cuisine.toLowerCase().includes(search) ||
      restaurant.category.toLowerCase().includes(search)

    return matchesCategory && matchesSearch
  })

  // Scroll to a section heading while keeping it visible below the sticky navbar.
  const scrollToElement = (elementId) => {
    const target = document.getElementById(elementId)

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

  const scrollToRestaurants = () => {
    scrollToElement('restaurants')
  }

  // Support direct homepage links such as /#categories and /#restaurants.
  useEffect(() => {
    const sectionId = window.location.hash.substring(1)

    if (!sectionId) return

    const timeout = window.setTimeout(() => {
      scrollToElement(sectionId)
    }, 250)

    return () => window.clearTimeout(timeout)
  }, [])

  const benefits = [
    {
      icon: <FiTruck />,
      title: 'Fast Delivery',
      description: 'Your food, right on time.',
    },
    {
      icon: <FiShield />,
      title: 'Fresh & Safe',
      description: 'Quality meals from trusted kitchens.',
    },
    {
      icon: <FiClock />,
      title: 'Easy Ordering',
      description: 'A simple way to satisfy your cravings.',
    },
  ]

  const steps = [
    {
      number: '01',
      title: 'Choose your food',
      description: 'Browse restaurants and pick the dishes you love.',
    },
    {
      number: '02',
      title: 'Add to your cart',
      description: 'Select your favourite meals and review your order.',
    },
    {
      number: '03',
      title: 'Enjoy your meal',
      description: 'Place your order and get ready to enjoy.',
    },
  ]

  return (
    <>
      <Navbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <main className="w-full overflow-x-hidden">

        {/* Hero Section */}
        <section
          id="home"
          className="bg-orange-50 px-3 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6"
        >
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl sm:rounded-3xl">

            <div className="relative h-[300px] min-[480px]:h-[320px] sm:h-[350px] md:h-[380px] lg:h-[410px] xl:h-[430px]">

              {/* Slider Images */}
              {sliderImages.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt="Delicious food"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                    currentImage === index ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />

              {/* Hero Content */}
              <div className="absolute inset-0 flex items-center px-5 py-6 sm:px-9 md:px-12 lg:px-16 xl:px-20">

                <div className="w-full max-w-xl text-white">

                  <span className="inline-block rounded-full bg-white/20 px-3 py-2 text-[10px] font-semibold tracking-wider backdrop-blur-sm sm:px-4 sm:text-xs md:text-sm">
                    GOOD FOOD, GOOD MOOD
                  </span>

                  <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:mt-4 sm:text-4xl md:text-5xl lg:text-6xl">
                    Your cravings,
                    <br />
                    our <span className="text-orange-400">delivery.</span>
                  </h1>

                  <p className="mt-2 max-w-md text-xs leading-5 text-white/90 sm:mt-3 sm:text-sm sm:leading-6 md:text-base md:leading-7">
                    Discover the best food around you and get your favourites
                    delivered fresh to your doorstep.
                  </p>

                  <button
                    type="button"
                    onClick={scrollToRestaurants}
                    className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600 sm:mt-5 sm:gap-3 sm:px-6 sm:text-sm"
                  >
                    Explore restaurants
                    <FiArrowRight />
                  </button>

                </div>
              </div>

              {/* Slider Indicators */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2 sm:bottom-6 sm:right-7">
                {sliderImages.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setCurrentImage(index)}
                    aria-label={`Show banner ${index + 1}`}
                    aria-pressed={currentImage === index}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      currentImage === index
                        ? 'w-7 bg-orange-500'
                        : 'w-2.5 bg-white/70 hover:bg-white'
                    }`}
                  />
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-4 py-5 sm:grid-cols-2 sm:gap-4 sm:px-6 sm:py-6 lg:grid-cols-3 lg:gap-5 lg:px-8 lg:py-7">

          {benefits.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 transition hover:shadow-md sm:p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-500 sm:h-14 sm:w-14 sm:text-2xl">
                {item.icon}
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-bold text-gray-900 sm:text-base">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}

        </section>

        {/* Categories Section */}
        <section
          className="mx-auto max-w-7xl px-4 pt-7 pb-8 sm:px-6 sm:pt-9 sm:pb-10 lg:px-8 lg:pt-10 lg:pb-12"
        >

          <div className="mb-6 sm:mb-8">

            <p className="text-xs font-bold tracking-wide text-orange-500 sm:text-sm">
              WHAT ARE YOU CRAVING?
            </p>

            <h2 id="categories" className="mt-2 scroll-mt-28 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl">
              Explore categories
            </h2>

            <p className="mt-2 text-sm text-gray-500 sm:mt-3 sm:text-base">
              Find something delicious for every kind of mood.
            </p>

          </div>

          {/* Responsive Category Grid */}
          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-9 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">

            {categories.map((category) => (
              <button
                key={category.name}
                type="button"
                onClick={() => {
                  setSelectedCategory(category.name)
                  scrollToRestaurants()
                }}
                className="group min-w-0 text-center"
              >

                <div className="mx-auto aspect-square w-full max-w-[105px] overflow-hidden rounded-full bg-orange-50 ring-4 ring-transparent transition duration-300 group-hover:ring-orange-100 sm:max-w-[125px] md:max-w-[135px] lg:max-w-[120px] xl:max-w-[125px]">

                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                  />

                </div>

                <h3 className="mt-3 break-words text-xs font-bold text-gray-800 transition group-hover:text-orange-500 sm:mt-4 sm:text-sm">
                  {category.name}
                </h3>

              </button>
            ))}

          </div>
        </section>

        {/* Special Offers Section */}
        <section className="bg-orange-50 px-3 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">

          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 rounded-2xl bg-orange-500 px-5 py-6 text-white sm:gap-5 sm:rounded-3xl sm:px-8 sm:py-7 md:flex-row md:items-center md:px-10 lg:px-12 lg:py-8">

            <div className="min-w-0">

              <span className="flex items-center gap-2 text-xs font-bold tracking-wide text-orange-100 sm:text-sm">
                <FiPercent />
                SPECIAL OFFERS
              </span>

              <h2 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">
                Good food. Better deals.
              </h2>

              <p className="mt-2 text-xs leading-6 text-orange-50 sm:text-sm">
                Explore delicious choices and enjoy great value.
              </p>

            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All')
                scrollToRestaurants()
              }}
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-orange-600 transition hover:bg-orange-50 sm:w-auto"
            >
              Explore offers
              <FiArrowRight className="ml-2" />
            </button>

          </div>
        </section>

        {/* Restaurants Section */}
        <section
          className="bg-gray-50 py-8 sm:py-10 md:py-12 lg:py-14"
        >

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            {/* Restaurant Heading */}
            <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-7 sm:flex-row sm:items-end">

              <div>

                <p className="text-xs font-bold tracking-wide text-orange-500 sm:text-sm">
                  MADE FOR YOUR TASTE
                </p>

                <h2 id="restaurants" className="mt-2 scroll-mt-28 text-2xl font-extrabold text-gray-900 sm:text-3xl md:text-4xl">
                  Popular restaurants
                </h2>

                <p className="mt-2 text-sm text-gray-500 sm:mt-3 sm:text-base">
                  Explore local favourites and discover your next meal.
                </p>

              </div>

              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="inline-flex min-h-10 w-fit items-center text-xs font-bold text-orange-500 transition hover:text-orange-600 sm:text-sm"
              >
                View all restaurants
                <FiArrowRight className="ml-1" />
              </button>

            </div>

            {/* Category Filters */}
            <div className="mb-5 -mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mb-6 sm:overflow-visible sm:px-0">

              <div className="flex w-max min-w-full gap-2 sm:w-auto sm:min-w-0 sm:flex-wrap">

                {['All', ...categories.map((category) => category.name)].map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={selectedCategory === category}
                    className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition sm:px-5 sm:text-sm ${
                      selectedCategory === category
                        ? 'bg-orange-500 text-white shadow-sm'
                        : 'border border-gray-200 bg-white text-gray-600 hover:border-orange-300 hover:text-orange-500'
                    }`}
                  >
                    {category}
                  </button>
                ))}

              </div>
            </div>

            {/* Restaurant Search */}
            <div className="mb-6 flex w-full max-w-lg items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 transition focus-within:border-orange-400 sm:mb-7">

              <FiSearch className="shrink-0 text-gray-400" />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search restaurants or cuisines..."
                aria-label="Search restaurants or cuisines"
                className="min-w-0 w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
              />

            </div>

            {/* Restaurant Cards */}
            {filteredRestaurants.length > 0 ? (

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">

                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    {...restaurant}
                  />
                ))}

              </div>

            ) : (

              /* No Results */
              <div className="rounded-2xl bg-white px-4 py-12 text-center sm:px-6 sm:py-16">

                <h3 className="text-lg font-bold text-gray-800 sm:text-xl">
                  No restaurants found
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Try another search or choose a different category.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedCategory('All')
                  }}
                  className="mt-5 min-h-11 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
                >
                  Clear filters
                </button>

              </div>

            )}

          </div>
        </section>

        {/* How It Works Section */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:px-8">

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-xs font-bold tracking-wide text-orange-500 sm:text-sm">
              HOW IT WORKS
            </p>

            <h2 className="mt-2 text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl md:text-4xl">
              Delicious food in three simple steps
            </h2>

          </div>

          <div className="mt-9 grid grid-cols-1 gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">

            {steps.map((step) => (
              <div
                key={step.number}
                className="text-center"
              >

                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-lg font-extrabold text-orange-500 sm:h-16 sm:w-16 sm:text-xl">
                  {step.number}
                </span>

                <h3 className="mt-4 text-base font-bold text-gray-900 sm:mt-5 sm:text-lg">
                  {step.title}
                </h3>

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
