
import { useEffect, useRef, useState } from 'react'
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
  FiCheckCircle,
  FiCalendar,
  FiPlus,
  FiTrash2,
  FiHome,
  FiMap,
} from 'react-icons/fi'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const API_URL = 'http://localhost:8080/FoodDelivery'
const getProfileImageUrl = (imagePath) => {
  if (!imagePath) return ''

  if (imagePath.startsWith('http')) {
    return imagePath
  }

  return `${API_URL}${imagePath}`
}

const createAddress = (address = {}) => ({
  id: address.id || `address-${Date.now()}-${Math.random()}`,
  type: address.type || 'Home',
  fullAddress: address.fullAddress || address.address || '',
  landmark: address.landmark || '',
  city: address.city || '',
  state: address.state || '',
  pincode: address.pincode || '',
  isDefault: Boolean(address.isDefault),
})

function Profile() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const objectUrlRef = useRef(null)

  const [profile, setProfile] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    alternatePhone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    profileImage: '',
    addresses: [],
  })

  const [previewImage, setPreviewImage] = useState('')
  const [selectedImage, setSelectedImage] = useState(null)

  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const getProfileFormData = (user) => {
    const savedAddresses = Array.isArray(user.addresses)
      ? user.addresses.map(createAddress)
      : user.address
        ? [createAddress({
            type: 'Home',
            fullAddress: user.address,
            isDefault: true,
          })]
        : [createAddress({ isDefault: true })]

    return {
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      alternatePhone: user.alternatePhone || '',
      dateOfBirth: user.dateOfBirth || '',
      gender: user.gender || '',
      address: user.address || '',
      profileImage: user.profileImage || '',
      addresses: savedAddresses,
    }
  }

  useEffect(() => {
    let isMounted = true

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

        if (!isMounted) return

        setProfile(user)
        setFormData(getProfileFormData(user))
        setPreviewImage(getProfileImageUrl(user.profileImage))
      } catch (error) {
        if (isMounted) {
          toast.error(error.message || 'Something went wrong.')
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchProfile()

    return () => {
      isMounted = false
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current)
      }
    }
  }, [navigate])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleAddressChange = (id, field, value) => {
    setFormData((previous) => ({
      ...previous,
      addresses: previous.addresses.map((address) =>
        address.id === id
          ? { ...address, [field]: value }
          : address
      ),
    }))
  }

  const handleAddAddress = () => {
    setFormData((previous) => ({
      ...previous,
      addresses: [
        ...previous.addresses,
        createAddress(),
      ],
    }))
  }

  const handleRemoveAddress = (id) => {
    setFormData((previous) => ({
      ...previous,
      addresses: previous.addresses.filter(
        (address) => address.id !== id
      ),
    }))
  }

  const handleDefaultAddress = (id) => {
    setFormData((previous) => ({
      ...previous,
      addresses: previous.addresses.map((address) => ({
        ...address,
        isDefault: address.id === id,
      })),
    }))
  }

  const handleEdit = () => {
    setFormData(getProfileFormData(profile))
    setPreviewImage(getProfileImageUrl(profile.profileImage))
    setSelectedImage(null)
    setIsEditing(true)
  }

  const clearImagePreview = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
      objectUrlRef.current = null
    }
  }

  const handleImageSelect = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image.')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size must be less than 5 MB.')
      event.target.value = ''
      return
    }

    clearImagePreview()

    const imageUrl = URL.createObjectURL(file)

    objectUrlRef.current = imageUrl
    setSelectedImage(file)
    setPreviewImage(imageUrl)

  
  }

  const handleCancel = () => {
    setFormData(getProfileFormData(profile))
    setPreviewImage(getProfileImageUrl(profile.profileImage))
    setSelectedImage(null)
    clearImagePreview()
    setIsEditing(false)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  
const handleSave = async (event) => {
  event.preventDefault()

  if (!formData.name.trim()) {
    toast.error('Name cannot be empty.')
    return
  }

  if (formData.phone && !/^[0-9+\-\s]{7,15}$/.test(formData.phone)) {
    toast.error('Please enter a valid phone number.')
    return
  }

  if (
    formData.alternatePhone &&
    !/^[0-9+\-\s]{7,15}$/.test(formData.alternatePhone)
  ) {
    toast.error('Please enter a valid alternate phone number.')
    return
  }

  setSaving(true)

  try {
    // First, save profile information.
    const payload = {
      ...formData,
      name: formData.name.trim(),
      addresses: formData.addresses.map(({ id, ...address }) => address),
    }

    const response = await fetch(`${API_URL}/profile`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error('Unable to update profile information.')
    }

    let updatedProfile = await response.json()

    setProfile(updatedProfile)
    setFormData(getProfileFormData(updatedProfile))

    // Next, upload the selected image if one exists.
    if (selectedImage) {
      const imageFormData = new FormData()
      imageFormData.append('profileImage', selectedImage)

      const imageResponse = await fetch(`${API_URL}/profile`, {
        method: 'POST',
        credentials: 'include',
        body: imageFormData,
      })

      if (!imageResponse.ok) {
        const errorData = await imageResponse.json().catch(() => ({}))
        throw new Error(
          errorData.message || 'Unable to upload profile picture.'
        )
      }

      const imageResult = await imageResponse.json()

      updatedProfile = {
        ...updatedProfile,
        profileImage: imageResult.profileImage,
      }
    }

    // Update the profile with the final saved image path.
    setProfile(updatedProfile)
    setFormData(getProfileFormData(updatedProfile))
    setPreviewImage(getProfileImageUrl(updatedProfile.profileImage))

    setSelectedImage(null)
    clearImagePreview()
    setIsEditing(false)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }

    toast.success(
      selectedImage
        ? 'Profile and picture updated successfully!'
        : 'Profile updated successfully!'
    )

    window.dispatchEvent(new Event('auth-change'))

  } catch (error) {
    toast.error(error.message || 'Unable to update profile.')
  } finally {
    setSaving(false)
  }
}


const handleLogout = async () => {
  if (loggingOut) return

  setLoggingOut(true)

  try {
    const response = await fetch(`${API_URL}/logout`, {
      method: 'POST',
      credentials: 'include',
    })

    if (!response.ok) {
      throw new Error('Unable to sign out. Please try again.')
    }

    window.dispatchEvent(new Event('auth-change'))

toast.success('Signed out successfully!')

navigate('/', { replace: true })

  } catch (error) {
    toast.error(error.message || 'Unable to sign out.')
    setLoggingOut(false)
  }
}


  const getInitials = (name) => {
    if (!name?.trim()) return 'U'

    return name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
  }

  const role = profile?.role || 'Customer'
  const defaultAddress =
    formData.addresses.find((address) => address.isDefault) || formData.addresses[0]

  const inputClass =
    'w-full min-w-0 rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#fc8019] focus:ring-4 focus:ring-orange-100 disabled:bg-gray-50 disabled:text-gray-500'

  const labelClass =
    'mb-2 block text-sm font-semibold text-gray-700'

  const iconClass =
    'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400'

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fff8f1] px-4">
        <div className="text-center">
          <div className="mx-auto h-11 w-11 animate-spin rounded-full border-4 border-orange-100 border-t-[#fc8019]" />
          <p className="mt-4 text-sm font-medium text-gray-600">
            Loading your profile...
          </p>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fff8f1] px-4 py-10">
        

        <div className="w-full max-w-md rounded-3xl border border-orange-100 bg-white p-7 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-3xl text-[#fc8019]">
            <FiUser />
          </div>

          <h2 className="mt-5 text-xl font-bold text-gray-900">
            Profile unavailable
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Please login again to access your FoodieGo account.
          </p>

          <Link
            to="/login"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#fc8019] px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#fff8f1] px-3 py-5 sm:px-5 sm:py-7 lg:px-8">
      

      <main className="mx-auto w-full max-w-7xl">

        {/* Page heading */}
        <header className="mb-6 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <Link
              to="/"
              className="mb-3 inline-flex items-center gap-2 text-xs font-medium text-gray-500 transition hover:text-[#fc8019] sm:text-sm"
            >
              <FiArrowLeft />
              Back to Home
            </Link>

            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#fc8019] sm:text-xs">
              Your FoodieGo Account
            </p>

            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
              My Profile<span className="text-[#fc8019]">.</span>
            </h1>

            <p className="mt-1.5 max-w-xl text-xs leading-5 text-gray-500 sm:text-sm">
              View and manage your personal information and account details.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex w-fit items-center justify-center gap-2 self-start rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-500 shadow-sm transition hover:bg-red-50 disabled:opacity-60 sm:self-center"
          >
            <FiLogOut />
            {loggingOut ? 'Signing Out...' : 'Sign Out'}
          </button>
        </header>

        {/* Profile banner */}
        <section className="relative mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-[#FC8019] via-[#FC8019] to-[#FC8019] p-5 text-white shadow-md shadow-orange-200/40 sm:p-6 lg:p-7">
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border-[22px] border-white/10 sm:h-64 sm:w-64" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-40 w-40 rounded-full bg-white/5" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex min-w-0 items-center gap-4 sm:gap-5">

              {/* Circular profile picture */}
              <div className="relative h-[76px] w-[76px] shrink-0 sm:h-24 sm:w-24">
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-4 border-white/90 bg-white text-2xl font-bold text-[#fc8019] shadow-md sm:text-3xl">
                  {previewImage && (
                    <img
                      src={previewImage}
                      alt={`${profile.name || 'User'} profile`}
                      className="absolute inset-0 h-full w-full object-cover"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none'
                      }}
                    />
                  )}

                  {!previewImage && getInitials(formData.name)}
                </div>

                {isEditing && (
                  <>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageSelect}
                      className="hidden"
                    />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      aria-label="Upload profile picture"
                      className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gray-900 text-white shadow-md transition hover:bg-gray-700 sm:h-9 sm:w-9"
                    >
                      <FiCamera className="text-sm" />
                    </button>
                  </>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white sm:text-[11px]">
                  <FiShield className="shrink-0" />
                  <span className="truncate">{role} Account</span>
                </span>

                <h2 className="mt-2 break-words font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {formData.name || 'FoodieGo User'}
                </h2>

                <p className="mt-1 break-all text-xs text-orange-50 sm:text-sm">
                  {profile.email}
                </p>
              </div>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={handleEdit}
                className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl border border-white/50 bg-white px-4 py-2.5 text-sm font-semibold text-[#fc8019] shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-md"
              >
                <FiEdit2 />
                Edit Profile
              </button>
            )}
          </div>
        </section>

        {/* Main content: 70% / 30% */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(270px,3fr)] lg:gap-6">

          {/* Personal information */}
          <section className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-5 sm:px-7">
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                  Personal Information
                </h2>
                <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                  Keep your personal and delivery details up to date.
                </p>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-[#fc8019] sm:h-11 sm:w-11">
                <FiUser />
              </span>
            </div>

            <form onSubmit={handleSave} className="flex flex-1 flex-col p-5 sm:p-7">

              {isEditing && (
                <div className="mb-6 flex items-start gap-2 rounded-xl border border-orange-100 bg-orange-50 p-3 text-xs leading-5 text-orange-800 sm:text-sm">
                  <FiEdit2 className="mt-0.5 shrink-0" />
                  Update your details below. Your registered email address cannot be changed.
                </div>
              )}

              {/* Basic details */}
              <div>
                <h3 className="mb-4 text-sm font-bold text-gray-800">
                  Basic Details
                </h3>

                <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">

                  <div className="min-w-0">
                    <label htmlFor="profile-name" className={labelClass}>
                      Full Name
                    </label>
                    <div className="relative">
                      <FiUser className={iconClass} />
                      <input
                        id="profile-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={!isEditing}
                        autoComplete="name"
                        className={inputClass}
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="profile-email" className={labelClass}>
                      Email Address
                    </label>
                    <div className="relative">
                      <FiMail className={iconClass} />
                      <input
                        id="profile-email"
                        type="email"
                        value={formData.email}
                        disabled
                        autoComplete="email"
                        className={inputClass}
                      />
                    </div>
                    <p className="mt-1.5 text-xs text-gray-400">
                      Registered email is read-only.
                    </p>
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="profile-phone" className={labelClass}>
                      Phone Number
                    </label>
                    <div className="relative">
                      <FiPhone className={iconClass} />
                      <input
                        id="profile-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={!isEditing}
                        autoComplete="tel"
                        className={inputClass}
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="profile-alternate-phone" className={labelClass}>
                      Alternate Phone Number
                    </label>
                    <div className="relative">
                      <FiPhone className={iconClass} />
                      <input
                        id="profile-alternate-phone"
                        type="tel"
                        name="alternatePhone"
                        value={formData.alternatePhone}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={inputClass}
                        placeholder="Optional alternate number"
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="profile-dob" className={labelClass}>
                      Date of Birth
                    </label>
                    <div className="relative">
                      <FiCalendar className={iconClass} />
                      <input
                        id="profile-dob"
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="profile-gender" className={labelClass}>
                      Gender
                    </label>
                    <div className="relative">
                      <FiUser className={iconClass} />
                      <select
                        id="profile-gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={inputClass}
                      >
                        <option value="">Select gender</option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                        <option value="Prefer not to say">Prefer not to say</option>
                      </select>
                    </div>
                  </div>

                </div>
              </div>

              {/* Delivery addresses */}
              <div className="mt-8 border-t border-gray-100 pt-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-gray-800">
                      Saved Delivery Addresses
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Manage your home, work, and other delivery locations.
                    </p>
                  </div>

                  {isEditing && (
                    <button
                      type="button"
                      onClick={handleAddAddress}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-[#fc8019] transition hover:bg-orange-100"
                    >
                      <FiPlus />
                      Add Address
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  {formData.addresses.map((address, index) => (
                    <div
                      key={address.id}
                      className="rounded-2xl border border-gray-200 p-4 sm:p-5"
                    >
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-[#fc8019]">
                            {address.type === 'Work' ? <FiMap /> : <FiHome />}
                          </span>

                          <span className="text-sm font-bold text-gray-800">
                            Address {index + 1}
                          </span>

                          {address.isDefault && (
                            <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-700">
                              DEFAULT
                            </span>
                          )}
                        </div>

                        {isEditing && (
                          <button
                            type="button"
                            onClick={() => handleRemoveAddress(address.id)}
                            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-red-500 transition hover:bg-red-50"
                          >
                            <FiTrash2 />
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        <div>
                          <label className={labelClass}>
                            Address Type
                          </label>
                          <select
                            value={address.type}
                            onChange={(event) =>
                              handleAddressChange(address.id, 'type', event.target.value)
                            }
                            disabled={!isEditing}
                            className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-gray-800 outline-none focus:border-[#fc8019] disabled:bg-gray-50 disabled:text-gray-500"
                          >
                            <option value="Home">Home</option>
                            <option value="Work">Work</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div>
                          <label className={labelClass}>
                            Full Address
                          </label>
                          <div className="relative">
                            <FiMapPin className={iconClass} />
                            <input
                              type="text"
                              value={address.fullAddress}
                              onChange={(event) =>
                                handleAddressChange(address.id, 'fullAddress', event.target.value)
                              }
                              disabled={!isEditing}
                              className={inputClass}
                              placeholder="House no., street, area"
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>
                            Landmark
                          </label>
                          <input
                            type="text"
                            value={address.landmark}
                            onChange={(event) =>
                              handleAddressChange(address.id, 'landmark', event.target.value)
                            }
                            disabled={!isEditing}
                            className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-[#fc8019] disabled:bg-gray-50"
                            placeholder="Nearby landmark (optional)"
                          />
                        </div>

                        <div>
                          <label className={labelClass}>
                            City
                          </label>
                          <input
                            type="text"
                            value={address.city}
                            onChange={(event) =>
                              handleAddressChange(address.id, 'city', event.target.value)
                            }
                            disabled={!isEditing}
                            className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-[#fc8019] disabled:bg-gray-50"
                            placeholder="Enter city"
                          />
                        </div>

                        <div>
                          <label className={labelClass}>
                            State
                          </label>
                          <input
                            type="text"
                            value={address.state}
                            onChange={(event) =>
                              handleAddressChange(address.id, 'state', event.target.value)
                            }
                            disabled={!isEditing}
                            className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-[#fc8019] disabled:bg-gray-50"
                            placeholder="Enter state"
                          />
                        </div>

                        <div>
                          <label className={labelClass}>
                            PIN Code
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            value={address.pincode}
                            onChange={(event) =>
                              handleAddressChange(address.id, 'pincode', event.target.value)
                            }
                            disabled={!isEditing}
                            className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-[#fc8019] disabled:bg-gray-50"
                            placeholder="6-digit PIN code"
                          />
                        </div>
                      </div>

                      {isEditing && (
                        <label className="mt-4 flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-600">
                          <input
                            type="radio"
                            name="defaultAddress"
                            checked={address.isDefault}
                            onChange={() => handleDefaultAddress(address.id)}
                            className="accent-[#fc8019]"
                          />
                          Set as default delivery address
                        </label>
                      )}
                    </div>
                  ))}

                  {formData.addresses.length === 0 && (
                    <div className="rounded-xl border border-dashed border-gray-300 px-4 py-7 text-center">
                      <FiMapPin className="mx-auto text-2xl text-gray-400" />
                      <p className="mt-2 text-sm font-medium text-gray-600">
                        No delivery addresses added yet.
                      </p>
                      {isEditing && (
                        <button
                          type="button"
                          onClick={handleAddAddress}
                          className="mt-3 text-sm font-semibold text-[#fc8019]"
                        >
                          Add your first address
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Save / cancel */}
              {isEditing && (
                <div className="mt-7 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-60"
                  >
                    <FiX />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#fc8019] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <FiSave />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              )}

            </form>
          </section>

          {/* Right column */}
          <aside className="flex min-w-0 flex-col gap-5">

            {/* Account details */}
            <section className="flex-1 rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#fc8019] sm:text-[11px]">
                Account Overview
              </p>

              <h2 className="mt-2 text-lg font-bold text-gray-900 sm:text-xl">
                Account Details
              </h2>

              <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                Information associated with your FoodieGo account.
              </p>

              <div className="mt-6 space-y-5">

                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-[#fc8019]">
                    <FiShield />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Account Role</p>
                    <p className="mt-1 break-words text-sm font-bold capitalize text-gray-800">
                      {role}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-[#fc8019]">
                    <FiMail />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Registered Email</p>
                    <p className="mt-1 break-all text-sm font-bold text-gray-800">
                      {profile.email || 'Not provided'}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-[#fc8019]">
                    <FiPhone />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Phone Number</p>
                    <p className="mt-1 break-words text-sm font-bold text-gray-800">
                      {profile.phone || 'Not added yet'}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-[#fc8019]">
                    <FiCalendar />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Date of Birth</p>
                    <p className="mt-1 break-words text-sm font-bold text-gray-800">
                      {profile.dateOfBirth || 'Not added yet'}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-[#fc8019]">
                    <FiPhone />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Alternate Phone</p>
                    <p className="mt-1 break-words text-sm font-bold text-gray-800">
                      {profile.alternatePhone || 'Not added yet'}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-[#fc8019]">
                    <FiUser />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Gender</p>
                    <p className="mt-1 break-words text-sm font-bold text-gray-800">
                      {profile.gender || 'Not added yet'}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-[#fc8019]">
                    <FiMapPin />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Saved Addresses</p>
                    <p className="mt-1 break-words text-sm font-bold text-gray-800">
                      {formData.addresses.length} {formData.addresses.length === 1 ? 'address' : 'addresses'}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-lg text-[#fc8019]">
                    <FiMapPin />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Default Delivery Address</p>
                    <p className="mt-1 break-words text-sm font-bold text-gray-800">
                      {defaultAddress?.fullAddress || 'Not added yet'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-orange-100 bg-orange-50 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-orange-700">
                  <FiCheckCircle />
                  Account Information
                </div>
                <p className="mt-2 text-xs leading-5 text-orange-700 sm:text-sm">
                  Your account information helps us provide a smoother FoodieGo ordering experience.
                </p>
              </div>
            </section>

            {/* Brand card */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FC8019] to-[#FC8019] p-5 text-white shadow-sm sm:p-6">
              <div className="pointer-events-none absolute -bottom-12 -right-10 h-36 w-36 rounded-full border-[18px] border-white/10" />

              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                  <FiShield className="text-lg" />
                </div>

                <h3 className="mt-4 text-lg font-bold">
                  Good food. Great experiences.
                </h3>

                <p className="mt-2 text-sm leading-6 text-orange-50">
                  Keep your account information up to date and enjoy a smoother food ordering experience with FoodieGo.
                </p>

                <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-white">
                  Made for food lovers
                </p>
              </div>
            </section>

          </aside>
        </div>

        {/* Footer */}
        <footer className="mt-7 border-t border-orange-100 py-6 text-center">
          <p className="font-bold text-gray-600">
            FoodieGo<span className="text-[#fc8019]">.</span>
          </p>

          <p className="mt-1 text-xs text-gray-400 sm:text-sm">
            Made with love for food lovers.
          </p>
        </footer>

      </main>
    </div>
  )
}

export default Profile
