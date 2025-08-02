import { GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '../components/Layout'
import { CalendarIcon, ClockIcon } from '@heroicons/react/24/outline'
import emailjs from '@emailjs/browser'

const Booking = () => {
  const { t } = useTranslation('common')
  const router = useRouter()
  const { service: serviceId } = router.query

  const [selectedService, setSelectedService] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [availableSlots, setAvailableSlots] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const services = [
    { id: '1', name: { en: 'Personal Training', ar: 'التدريب الشخصي' } },
    { id: '2', name: { en: 'Group Fitness Classes', ar: 'فصول اللياقة الجماعية' } },
    { id: '3', name: { en: 'Nutrition Consultation', ar: 'استشارة التغذية' } },
    { id: '4', name: { en: 'Gym Access', ar: 'الوصول إلى الصالة الرياضية' } },
    { id: '5', name: { en: 'Swimming Lessons', ar: 'دروس السباحة' } },
    { id: '6', name: { en: 'Physical Therapy', ar: 'العلاج الطبيعي' } },
  ]

  // Mock available time slots
  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'
  ]

  useEffect(() => {
    if (serviceId) {
      setSelectedService(serviceId as string)
    }
  }, [serviceId])

  useEffect(() => {
    // Simulate fetching available slots from Google Calendar API
    if (selectedDate) {
      // In a real implementation, this would fetch from Google Calendar API
      // For now, we'll just return all slots except a few random ones
      const bookedSlots = ['10:00', '13:00', '15:00']
      const available = timeSlots.filter(slot => !bookedSlots.includes(slot))
      setAvailableSlots(available)
    }
  }, [selectedDate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // In a real implementation, this would save to Firebase Firestore
      // For now, we'll just simulate the booking

      // Send confirmation email using EmailJS
      const templateParams = {
        to_name: name,
        to_email: email,
        service_name: services.find(s => s.id === selectedService)?.name.en || '',
        date: selectedDate,
        time: selectedTime,
        language: 'en' // This would be dynamic based on user's language
      }

      await emailjs.send(
        'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
        'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
        templateParams,
        'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
      )

      // Show confirmation modal
      setShowConfirmation(true)
      // Reset form
      setSelectedService('')
      setSelectedDate('')
      setSelectedTime('')
      setName('')
      setEmail('')
      setPhone('')
    } catch (error) {
      console.error('Error booking:', error)
      alert('There was an error with your booking. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Layout>
      <div className="py-12 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t('booking.title')}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-500">
              Book your session with our expert trainers and facilities.
            </p>
          </div>

          <div className="mt-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-gray-700">
                  {t('booking.selectService')}
                </label>
                <select
                  id="service"
                  name="service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-[#FF6600] focus:outline-none focus:ring-[#FF6600] sm:text-sm"
                  required
                >
                  <option value="">Choose a service</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                  {t('booking.selectDate')}
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm focus:border-[#FF6600] focus:outline-none focus:ring-[#FF6600] sm:text-sm"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <CalendarIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {selectedDate && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    {t('booking.selectTime')}
                  </label>
                  <div className="mt-1 grid grid-cols-4 gap-2 sm:grid-cols-8">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        disabled={!availableSlots.includes(time)}
                        className={`py-2 px-3 text-sm font-medium rounded-md ${
                          selectedTime === time
                            ? 'bg-[#FF6600] text-white'
                            : availableSlots.includes(time)
                            ? 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-gray-500">
                    Available time slots are highlighted
                  </p>
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  {t('booking.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-[#FF6600] focus:outline-none focus:ring-[#FF6600] sm:text-sm"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  {t('booking.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-[#FF6600] focus:outline-none focus:ring-[#FF6600] sm:text-sm"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  {t('booking.phone')}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-[#FF6600] focus:outline-none focus:ring-[#FF6600] sm:text-sm"
                  required
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting || !selectedService || !selectedDate || !selectedTime}
                  className="flex w-full justify-center rounded-md border border-transparent bg-[#FF6600] py-3 px-4 text-sm font-medium text-white shadow-sm hover:bg-[#e55a00] focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2 disabled:opacity-50"
                >
                  {isSubmitting ? 'Processing...' : t('booking.book')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="fixed inset-0 bg-black opacity-50" onClick={() => setShowConfirmation(false)}></div>
            <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
              <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                    <h3 className="text-lg font-medium leading-6 text-gray-900">
                      {t('booking.confirmation')}
                    </h3>
                    <div className="mt-2">
                      <p className="text-sm text-gray-500">
                        {t('booking.confirmationMessage')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                <button
                  type="button"
                  className="inline-flex w-full justify-center rounded-md bg-[#FF6600] px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#e55a00] sm:ml-3 sm:w-auto"
                  onClick={() => setShowConfirmation(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'en', ['common'])),
  },
})

export default Booking