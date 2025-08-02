import { GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import Layout from '../components/Layout'

const Trainers = () => {
  const { t } = useTranslation('common')

  const trainers = [
    {
      id: 1,
      name: { en: 'Alex Johnson', ar: 'أليكس جونسون' },
      specialization: { en: 'Strength Training', ar: 'تدريب القوة' },
      bio: {
        en: 'With over 10 years of experience, Alex specializes in strength and conditioning for athletes of all levels.',
        ar: 'مع أكثر من 10 سنوات من الخبرة، يتخصص أليكس في القوة والتكييف للرياضيين من جميع المستويات.'
      },
      rating: 4.8,
      reviews: 124,
      image: '/images/trainers/alex.jpg'
    },
    {
      id: 2,
      name: { en: 'Maria Garcia', ar: 'ماريا غارسيا' },
      specialization: { en: 'Yoga & Pilates', ar: 'اليوغا وبيلاتس' },
      bio: {
        en: 'Maria is a certified yoga and Pilates instructor with a passion for helping clients improve flexibility and mindfulness.',
        ar: 'ماريا مدربة يوغا وبيلاتس معتمدة بشغف لمساعدة العملاء على تحسين المرونة والوعي الذهني.'
      },
      rating: 4.9,
      reviews: 98,
      image: '/images/trainers/maria.jpg'
    },
    {
      id: 3,
      name: { en: 'David Kim', ar: 'ديفيد كيم' },
      specialization: { en: 'HIIT & Cardio', ar: 'HIIT والقلب' },
      bio: {
        en: 'David brings high energy to his HIIT and cardio sessions, helping clients burn calories and improve endurance.',
        ar: 'يجلب ديفيد طاقة عالية إلى جلسات HIIT والقلب، مما يساعد العملاء على حرق السعرات الحرارية وتحسين التحمل.'
      },
      rating: 4.7,
      reviews: 87,
      image: '/images/trainers/david.jpg'
    },
    {
      id: 4,
      name: { en: 'Fatima Al-Saud', ar: 'فاطمة آل سعود' },
      specialization: { en: 'Nutrition & Wellness', ar: 'التغذية والعافية' },
      bio: {
        en: 'Fatima combines nutrition expertise with fitness training to provide holistic wellness solutions for her clients.',
        ar: 'تجمع فاطمة بين الخبرة في التغذية والتدريب الرياضي لتوفير حلول عافية شاملة لعملائها.'
      },
      rating: 5.0,
      reviews: 156,
      image: '/images/trainers/fatima.jpg'
    },
    {
      id: 5,
      name: { en: 'James Wilson', ar: 'جيمس ويلسون' },
      specialization: { en: 'Rehabilitation', ar: 'إعادة التأهيل' },
      bio: {
        en: 'James specializes in post-injury rehabilitation, helping clients safely return to their fitness routines.',
        ar: 'يتخصص جيمس في إعادة التأهيل بعد الإصابة، مما يساعد العملاء على العودة بأمان إلى روتين اللياقة البدنية.'
      },
      rating: 4.9,
      reviews: 112,
      image: '/images/trainers/james.jpg'
    },
    {
      id: 6,
      name: { en: 'Sophie Martin', ar: 'صوفي مارتن' },
      specialization: { en: 'Swimming', ar: 'السباحة' },
      bio: {
        en: 'A former competitive swimmer, Sophie now teaches all ages and skill levels, from beginners to advanced swimmers.',
        ar: 'سباحة تنافسية سابقة، تعلم صوفي الآن جميع الأعمار ومستويات المهارة، من المبتدئين إلى السباحين المتقدمين.'
      },
      rating: 4.8,
      reviews: 76,
      image: '/images/trainers/sophie.jpg'
    }
  ]

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)
    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <svg key={`full-${i}`} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        {hasHalfStar && (
          <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <svg key={`empty-${i}`} className="h-5 w-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="ml-2 text-sm text-gray-500">({rating})</span>
      </div>
    )
  }

  return (
    <Layout>
      <div className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t('trainers.title')}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-500">
              Meet our team of expert trainers dedicated to helping you achieve your fitness goals
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {trainers.map((trainer) => (
              <div key={trainer.id} className="overflow-hidden rounded-lg bg-white shadow-sm transition-all duration-300 hover:shadow-md">
                <div className="aspect-w-1 aspect-h-1 w-full">
                  <div className="bg-gray-200 h-64 w-full flex items-center justify-center">
                    <span className="text-gray-500">Photo</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">{trainer.name.en}</h3>
                    {renderStars(trainer.rating)}
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#FF6600]">
                    {t('trainers.specialization')}: {trainer.specialization.en}
                  </p>
                    <p className="mt-3 text-sm text-gray-500 line-clamp-3">
                    {trainer.bio.en}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {trainer.reviews} {t('trainers.reviews')}
                    </span>
                    <button className="text-sm font-medium text-[#1A237E] hover:text-[#0d1854]">
                      View Profile
                    </button>
                  </div>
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

export default Trainers