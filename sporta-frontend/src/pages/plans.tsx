import { GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import Link from 'next/link'
import Layout from '../components/Layout'
import { CheckIcon } from '@heroicons/react/24/outline'

const Plans = () => {
  const { t } = useTranslation('common')

  const plans = [
    {
      name: t('plans.hourly'),
      price: '$25',
      period: 'hour',
      description: 'Perfect for occasional workouts or trying our facilities',
      features: [
        'Access to gym equipment',
        'Locker room access',
        'Shower facilities',
        'Free parking',
      ],
      cta: t('plans.selectPlan'),
      mostPopular: false,
    },
    {
      name: t('plans.monthly'),
      price: '$120',
      period: 'month',
      description: 'Ideal for regular fitness enthusiasts',
      features: [
        'All Hourly features',
        'Unlimited gym access',
        '2 group fitness classes per month',
        '1 personal training session per month',
        'Nutrition consultation',
      ],
      cta: t('plans.selectPlan'),
      mostPopular: true,
    },
    {
      name: t('plans.threeMonth'),
      price: '$300',
      period: '3 months',
      description: 'Best value for committed athletes',
      features: [
        'All Monthly features',
        'Unlimited group fitness classes',
        '4 personal training sessions per month',
        'Advanced nutrition planning',
        'Guest passes (2 per month)',
        'Priority booking',
      ],
      cta: t('plans.selectPlan'),
      mostPopular: false,
    },
  ]

  return (
    <Layout>
      <div className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t('plans.title')}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-500">
              Choose the perfect plan for your fitness journey
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:gap-x-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm ${
                  plan.mostPopular ? 'ring-2 ring-[#FF6600]' : ''
                }`}
              >
                {plan.mostPopular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-[#FF6600] px-4 py-1 text-sm font-semibold text-white">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                <p className="mt-4 text-gray-500">{plan.description}</p>
                <p className="mt-6 flex items-baseline">
                  <span className="text-4xl font-bold tracking-tight text-gray-900">
                    {plan.price}
                  </span>
                  <span className="ml-1 text-lg font-semibold text-gray-500">
                    /{plan.period}
                  </span>
                </p>
                <ul
                  role="list"
                  className="mt-6 space-y-4"
                >
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex">
                      <CheckIcon
                        className="h-5 w-5 flex-shrink-0 text-green-500"
                        aria-hidden="true"
                      />
                      <span className="ml-3 text-gray-500">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/booking">
                  <a
                    className={`mt-8 block w-full rounded-md py-3 px-6 text-center text-sm font-semibold leading-6 ${
                      plan.mostPopular
                        ? 'bg-[#FF6600] text-white shadow-sm hover:bg-[#e55a00]'
                        : 'bg-[#1A237E] text-white shadow-sm hover:bg-[#0d1854]'
                    }`}
                  >
                    {plan.cta}
                  </a>
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 text-center">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-4">
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900">
                  Can I change my plan later?
                </h3>
                <p className="mt-2 text-gray-500">
                  Yes, you can upgrade or downgrade your plan at any time. Changes will take effect at the start of your next billing cycle.
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900">
                  Is there a cancellation fee?
                </h3>
                <p className="mt-2 text-gray-500">
                  No, you can cancel your membership at any time without penalty. We do not offer refunds for partial months.
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-medium text-gray-900">
                  Do you offer student discounts?
                </h3>
                <p className="mt-2 text-gray-500">
                  Yes, we offer a 15% discount for students with valid ID. Please contact our front desk to apply this discount to your membership.
                </p>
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

export default Plans