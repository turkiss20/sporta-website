import { GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import Link from 'next/link'
import Layout from '../components/Layout'

const Services = () => {
  const { t } = useTranslation('common')

  const services = [
    {
      id: 1,
      name: {
        en: 'Personal Training',
        ar: 'التدريب الشخصي'
      },
      description: {
        en: 'One-on-one sessions with our certified trainers tailored to your specific goals and fitness level.',
        ar: 'جلسات فردية مع مدربينا المعتمدين مصممة خصيصًا لأهدافك ومستوى لياقتك البدنية.'
      },
      price: {
        en: '$60/hour',
        ar: '60 دولارًا للساعة'
      },
      duration: {
        en: '60 minutes',
        ar: '60 دقيقة'
      }
    },
    {
      id: 2,
      name: {
        en: 'Group Fitness Classes',
        ar: 'فصول اللياقة الجماعية'
      },
      description: {
        en: 'Energetic group sessions including yoga, HIIT, spinning, and more led by expert instructors.',
        ar: 'جلسات جماعية نشطة تشمل اليوغا و HIIT وسبينغ والمزيد بقيادة مدربين خبراء.'
      },
      price: {
        en: '$25/class',
        ar: '25 دولارًا للفصل'
      },
      duration: {
        en: '45-60 minutes',
        ar: '45-60 دقيقة'
      }
    },
    {
      id: 3,
      name: {
        en: 'Nutrition Consultation',
        ar: 'استشارة التغذية'
      },
      description: {
        en: 'Personalized nutrition plans and dietary advice from our certified nutritionists.',
        ar: 'خطط تغذية شخصية ونصائح غذائية من أخصائيي التغذية المعتمدين لدينا.'
      },
      price: {
        en: '$80/session',
        ar: '80 دولارًا للجلسة'
      },
      duration: {
        en: '60 minutes',
        ar: '60 دقيقة'
      }
    },
    {
      id: 4,
      name: {
        en: 'Gym Access',
        ar: 'الوصول إلى الصالة الرياضية'
      },
      description: {
        en: 'Full access to our state-of-the-art gym facilities during operating hours.',
        ar: 'وصول كامل إلى مرافق الصالة الرياضية المتطورة لدينا خلال ساعات العمل.'
      },
      price: {
        en: '$20/day',
        ar: '20 دولارًا في اليوم'
      },
      duration: {
        en: 'Full day',
        ar: 'يوم كامل'
      }
    },
    {
      id: 5,
      name: {
        en: 'Swimming Lessons',
        ar: 'دروس السباحة'
      },
      description: {
        en: 'Professional swimming instruction for all ages and skill levels in our Olympic-sized pool.',
        ar: 'تعليم السباحة الاحترافي لجميع الأعمار ومستويات المهارة في حمام السباحة الأولمبي لدينا.'
      },
      price: {
        en: '$45/lesson',
        ar: '45 دولارًا للدرس'
      },
      duration: {
        en: '45 minutes',
        ar: '45 دقيقة'
      }
    },
    {
      id: 6,
      name: {
        en: 'Physical Therapy',
        ar: 'العلاج الطبيعي'
      },
      description: {
        en: 'Rehabilitation and injury prevention services with our licensed physical therapists.',
        ar: 'خدمات إعادة التأهيل والوقاية من الإصابات مع أخصائيي العلاج الطبيعي المرخصين لدينا.'
      },
      price: {
        en: '$90/session',
        ar: '90 دولارًا للجلسة'
      },
      duration: {
        en: '60 minutes',
        ar: '60 دقيقة'
      }
    }
  ]

  return (
    <Layout>
      <div className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t('services.title')}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-500">
              Explore our comprehensive range of fitness services designed to meet your needs.
            </p>
          </div>

          <div className="mt-12 overflow-hidden border border-gray-200 shadow-sm sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                  >
                    Service
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                  >
                    Description
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                  >
                    Duration
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                  >
                    Price
                  </th>
                  <th scope="col" className="relative px-6 py-3">
                    <span className="sr-only">Book</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {services.map((service) => (
                  <tr key={service.id} className="hover:bg-gray-50">
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{service.name.en}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-500">{service.description.en}</div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="text-sm text-gray-500">{service.duration.en}</div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="text-sm font-bold text-[#1A237E]">{service.price.en}</div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                      <Link href={`/booking?service=${service.id}`}>
                        <a className="text-[#FF6600] hover:text-[#e55a00]">
                          {t('services.bookNow')}
                        </a>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

export default Services