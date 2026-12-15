
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiShield,
  FiEdit2,
  FiSave,
  FiX,
  FiLogOut,
  FiCamera,
  FiArrowLeft,
} from 'react-icons/fi'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const API_URL = 'http://localhost:8080/FoodDelivery'

function Profile() {
  const navigate = useNavigate()

  const [profile, setProfile] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    profileImage: '',
  })

  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Fetch logged-in user's profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(`${API_URL}/profile`, {
          method: 'GET',
          credentials: 'include',
        })

        if (response.status === 401) {
          toast.error('Please login to view your profile.')
          navigate('/login')
          return
        }

        if (!response.ok) {
          throw new Error('Unable to fetch profile.')
        }

        const user = await response.json()

        setProfile(user)
        setFormData({
          name: user.name || '',
          email: user.email || '',
          phone: user.phone || '',
          address: user.address || '',
          profileImage: user.profileImage || '',
        })
      } catch (error) {
        toast.error(error.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [navigate])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleCancel = () => {
    setFormData({
      name: profile.name || '',
      email: profile.email || '',
      phone: profile.phone || '',
      address: profile.address || '',
      profileImage: profile.profileImage || '',
    })

    setIsEditing(false)
  }

  // Save updated profile
  const handleSave = async (event) => {
    event.preventDefault()

    if (!formData.name.trim()) {
      toast.error('Name cannot be empty.')
      return
    }

    setSaving(true)

    try {
      const response = await fetch(`${API_URL}/profile`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Profile update is not available yet.')
      }

      const updatedProfile = await response.json()

      setProfile(updatedProfile)
      setFormData({
        name: updatedProfile.name || '',
        email: updatedProfile.email || '',
        phone: updatedProfile.phone || '',
        address: updatedProfile.address || '',
        profileImage: updatedProfile.profileImage || '',
      })

      setIsEditing(false)
      toast.success('Profile updated successfully!')
    } catch (error) {
      toast.error(error.message || 'Unable to update profile.')
    } finally {
      setSaving(false)
    }
  }

  // Logout
  const handleLogout = async () => {
    try {
      const response = await fetch(`${API_URL}/logout`, {
        method: 'POST',
        credentials: 'include',
      })

      if (!response.ok) {
        throw new Error('Logout endpoint is not available yet.')
      }

      toast.success('Logged out successfully!')
      navigate('/')
    } catch (error) {
      toast.error(error.message || 'Unable to logout.')
    }
  }

  const getInitials = (name) => {
    return name
      ? name
          .trim()
          .split(/\s+/)
          .map((part) => part[0])
          .join('')
          .slice(0, 2)
          .toUpperCase()
      : 'U'
  }

  // Loading screen
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fff8f1] px-4">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />
          <p className="mt-4 font-medium text-gray-600">
            Loading your profile...
          </p>
        </div>
      </div>
    )
  }

  // Profile unavailable
  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fff8f1] px-4">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <FiUser className="mx-auto text-4xl text-orange-500" />

          <h2 className="mt-4 text-xl font-bold text-gray-900">
            Profile unavailable
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Please login again to access your profile.
          </p>

          <Link
            to="/login"
            className="mt-5 inline-block rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#fff8f1] px-4 py-6 sm:px-6 lg:px-8">
      <ToastContainer position="top-right" autoClose={2500} />

      <div className="mx-auto max-w-7xl">

        {/* Page heading */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/"
              className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-orange-500"
            >
              <FiArrowLeft />
              Back to Home
            </Link>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Your FoodieGo Account
            </p>

            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              My Profile<span className="text-orange-500">.</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-500 shadow-sm transition hover:bg-red-50"
          >
            <FiLogOut />
            Sign Out
          </button>
        </div>

        {/* Profile overview - solid orange card */}
        <div className="mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 p-5 text-white shadow-md sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            {/* Profile image and information */}
            <div className="flex min-w-0 items-center gap-4 sm:gap-5">

              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white/90 bg-orange-100 text-2xl font-extrabold text-orange-600 shadow-md sm:h-24 sm:w-24">
                {profile.profileImage ? (
                  <img
                    src={profile.profileImage}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  getInitials(profile.name)
                )}
              </div>

              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                  <FiShield />
                  {profile.role || 'Customer'} Account
                </span>

                <h2 className="mt-2 truncate text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {profile.name}
                </h2>

                <p className="mt-1 text-sm text-orange-50">
                  Welcome to your FoodieGo profile.
                </p>
              </div>
            </div>

            {/* Edit profile button */}
            {!isEditing && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-white/50 bg-white px-4 py-2.5 text-sm font-semibold text-orange-600 shadow-sm transition hover:bg-orange-50 sm:self-center"
              >
                <FiEdit2 />
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Profile details */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Personal information */}
          <div className="rounded-2xl border border-orange-100 bg-white shadow-sm lg:col-span-2">

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-5 sm:px-7">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Personal Information
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Manage your personal and contact details.
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-500">
                <FiUser />
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <form onSubmit={handleSave}>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  {/* Full name */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Full Name
                    </label>

                    <div className="relative">
                      <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 disabled:bg-gray-50 disabled:text-gray-500"
                        placeholder="Your full name"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Email Address
                    </label>

                    <div className="relative">
                      <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        disabled
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-500"
                      />
                    </div>

                    <p className="mt-1.5 text-xs text-gray-400">
                      Registered email cannot be changed.
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Phone Number
                    </label>

                    <div className="relative">
                      <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 disabled:bg-gray-50 disabled:text-gray-500"
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Delivery Address
                    </label>

                    <div className="relative">
                      <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 disabled:bg-gray-50 disabled:text-gray-500"
                        placeholder="Enter your delivery address"
                      />
                    </div>
                  </div>

                  {/* Profile image URL */}
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Profile Photo URL
                    </label>

                    <div className="relative">
                      <FiCamera className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                      <input
                        type="url"
                        name="profileImage"
                        value={formData.profileImage}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 disabled:bg-gray-50 disabled:text-gray-500"
                        placeholder="Paste your image URL"
                      />
                    </div>

                    <p className="mt-1.5 text-xs text-gray-400">
                      Direct image upload will be connected in the next step.
                    </p>
                  </div>
                </div>

                {/* Edit actions */}
                {isEditing && (
                  <div className="mt-6 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={saving}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-60"
                    >
                      <FiX />
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <FiSave />
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Account information */}
          <div className="space-y-6">

            <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Account Overview
              </p>

              <h2 className="mt-2 text-xl font-bold text-gray-900">
                Account Details
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Your FoodieGo account information.
              </p>

              <div className="mt-6 space-y-5">

                {/* Account role */}
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-orange-500">
                    <FiShield />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Account Role</p>

                    <p className="mt-1 font-bold capitalize text-gray-800">
                      {profile.role || 'Customer'}
                    </p>
                  </div>
                </div>

                {/* Customer ID */}
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-orange-500">
                    <FiUser />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">
                      {profile.role?.toLowerCase() === 'customer'
                        ? 'Customer ID'
                        : 'User ID'}
                    </p>

                    <p className="mt-1 font-bold text-gray-800">
                      #{profile.id}
                    </p>
                  </div>
                </div>

                {/* Registered email */}
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-orange-500">
                    <FiMail />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">
                      Registered Email
                    </p>

                    <p className="mt-1 break-all font-bold text-gray-800">
                      {profile.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-orange-50 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-orange-700">
                  <FiShield />
                  Account Information
                </div>

                <p className="mt-2 text-sm leading-5 text-orange-700">
                  Your details are connected to your registered FoodieGo account.
                </p>
              </div>
            </div>

            {/* FoodieGo message card */}
            <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 p-5 text-white shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
                <FiShield className="text-xl" />
              </div>

              <h3 className="text-lg font-bold">
                Good food. Great experiences.
              </h3>

              <p className="mt-2 text-sm leading-6 text-orange-50">
                Keep your account information updated and enjoy a smoother, more personalised food ordering experience.
              </p>

              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-white">
                • Made for food lovers
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 border-t border-orange-100 pt-5 text-center text-sm text-gray-400">
          <p className="font-semibold text-gray-500">
            FoodieGo<span className="text-orange-500">.</span>
          </p>

          <p className="mt-1">
            Made with love for food lovers.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Profile
