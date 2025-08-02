import { GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import { useState } from 'react'
import Layout from '../components/Layout'
import { MapPinIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline'

const Contact = () => {
  const { t } = useTranslation('common')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const contactInfo = {
    address: {
      en: '123 Fitness Street, Dubai, UAE',
      ar: '123 شارع اللياقة، دبي، الإمارات العربية المتحدة'
    },
    phone: {
      en: '+971 4 123 4567',
      ar: '+971 4 123 4567'
    },
    email: {
      en: 'info@sporta.com',
      ar: 'info@sporta.com'
    },
    hours: {
      en: 'Sunday - Thursday: 6:00 AM - 10:00 PM',
      ar: 'الأحد - الخميس: 6:00 صباحًا - 10:00 مساءً'
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')
    try {
      // In a real implementation, this would send the form data to a backend API
      // For now, we'll just simulate the submission
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSubmitSuccess(true)
      setName('')
      setEmail('')
      setMessage('')
    } catch (error) {
      setSubmitError('There was an error sending your message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Layout>
      <div className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t('contact.title')}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-500">
              Get in touch with our team for any questions or inquiries
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <div>
              <div className="rounded-lg bg-gray-50 p-8">
                <h2 className="text-2xl font-bold text-gray-900">
                  Send us a message
                </h2>
                {submitSuccess ? (
                  <div className="mt-6 rounded-md bg-green-50 p-4">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-green-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-green-800">
                          Your message has been sent successfully!
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                    {submitError && (
                      <div className="rounded-md bg-red-50 p-4">
                        <div className="flex">
                          <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-red-800">
                              {submitError}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        {t('contact.name')}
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
                        {t('contact.email')}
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
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                        {t('contact.message')}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="mt-1 block w-full rounded-md border border-gray-300 bg-white py-2 px-3 shadow-sm focus:border-[#FF6600] focus:outline-none focus:ring-[#FF6600] sm:text-sm"
                        required
                      />
                    </div>
                    <div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex w-full justify-center rounded-md border border-transparent bg-[#FF6600] py-3 px-4 text-sm font-medium text-white shadow-sm hover:bg-[#e55a00] focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2 disabled:opacity-50"
                      >
                        {isSubmitting ? 'Sending...' : t('contact.send')}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Contact Information
                </h2>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="sr-only">{t('contact.address')}</dt>
                    <dd className="flex items-start">
                      <MapPinIcon className="h-6 w-6 flex-shrink-0 text-[#1A237E]" aria-hidden="true" />
                      <span className="ml-3 text-base text-gray-500">{contactInfo.address.en}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="sr-only">{t('contact.phone')}</dt>
                    <dd className="flex items-start">
                      <PhoneIcon className="h-6 w-6 flex-shrink-0 text-[#1A237E]" aria-hidden="true" />
                      <span className="ml-3 text-base text-gray-500">{contactInfo.phone.en}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="sr-only">{t('contact.email')}</dt>
                    <dd className="flex items-start">
                      <EnvelopeIcon className="h-6 w-6 flex-shrink-0 text-[#1A237E]" aria-hidden="true" />
                      <span className="ml-3 text-base text-gray-500">{contactInfo.email.en}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="sr-only">Hours</dt>
                    <dd className="flex items-start">
                      <svg className="h-6 w-6 flex-shrink-0 text-[#1A237E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="ml-3 text-base text-gray-500">{contactInfo.hours.en}</span>
                    </dd>
                  </div>
                </dl>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Find Us
                </h2>
                <div className="mt-6 aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                  <div className="bg-gray-200 h-80 w-full flex items-center justify-center">
                    <span className="text-gray-500">Google Map</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? 'en', ['common'])),
  },
})

export default Contact