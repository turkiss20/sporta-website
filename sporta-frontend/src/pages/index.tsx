import { GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import Link from 'next/link'
import Layout from '../components/Layout'

const Home = () => {
  const { t } = useTranslation('common')

  const services = [
    {
      title: t('home.hourly'),
      description: 'Perfect for trying out our facilities or occasional workouts',
      price: '$25/hour',
    },
    {
      title: t('home.monthly'),
      description: 'Ideal for regular fitness enthusiasts with full access',
      price: '$120/month',
    },
    {
      title: t('home.threeMonth'),
      description: 'Best value for committed athletes with premium benefits',
      price: '$300/3 months',
    },
  ]

  return (
    <Layout>
      {/* Hero section */}
      <div className="relative bg-gray-50">
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-[#1A237E] sm:text-5xl md:text-6xl">
              <span className="block">{t('home.heroTitle')}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-xl text-gray-500">
              {t('home.heroSubtitle')}
            </p>
            <div className="mt-10 flex justify-center">
              <Link href="/booking">
                <a className="rounded-md bg-[#FF6600] px-8 py-3 text-base font-medium text-white shadow-sm hover:bg-[#e55a00] focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2">
                  {t('home.bookNow')}
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Services section */}
      <div className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-500">
              Choose the perfect plan for your fitness journey
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex flex-col rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                <p className="mt-4 text-gray-500 flex-grow">{service.description}</p>
                <div className="mt-6">
                  <p className="text-2xl font-bold text-[#1A237E]">{service.price}</p>
                </div>
                <div className="mt-8">
                  <Link href="/booking">
                    <a className="w-full rounded-md bg-[#FF6600] px-4 py-2 text-center text-base font-medium text-white shadow-sm hover:bg-[#e55a00] focus:outline-none focus:ring-2 focus:ring-[#FF6600] focus:ring-offset-2">
                      {t('home.bookNow')}
                    </a>
                  </Link>
                </div>
              </div>
            ))}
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

export default Home