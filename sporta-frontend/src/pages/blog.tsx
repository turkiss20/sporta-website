import { GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import Link from 'next/link'
import Layout from '../components/Layout'
import { CalendarIcon, UserIcon } from '@heroicons/react/24/outline'

const Blog = () => {
  const { t } = useTranslation('common')

  const blogPosts = [
    {
      id: 1,
      title: {
        en: '5 Tips for Effective Home Workouts',
        ar: '5 نصائح لتمارين فعالة في المنزل'
      },
      excerpt: {
        en: 'Learn how to maximize your home workout routine with these expert tips and techniques.',
        ar: 'تعلم كيفية تحقيق أقصى استفادة من روتين التمرين في المنزل مع هذه النصائح والتقنيات الخبيرة.'
      },
      date: '2023-05-15',
      author: {
        en: 'Sarah Johnson',
        ar: 'سارة جونسون'
      },
      image: '/images/blog/home-workouts.jpg',
      slug: '5-tips-for-effective-home-workouts'
    },
    {
      id: 2,
      title: {
        en: 'Nutrition Strategies for Muscle Building',
        ar: 'استراتيجيات التغذية لبناء العضلات'
      },
      excerpt: {
        en: 'Discover the best nutrition practices to support your muscle building goals and optimize recovery.',
        ar: 'اكتشف أفضل ممارسات التغذية لدعم أهدافك في بناء العضلات وتحسين التعافي.'
      },
      date: '2023-04-28',
      author: {
        en: 'Fatima Al-Saud',
        ar: 'فاطمة آل سعود'
      },
      image: '/images/blog/nutrition-muscle.jpg',
      slug: 'nutrition-strategies-for-muscle-building'
    },
    {
      id: 3,
      title: {
        en: 'The Importance of Rest and Recovery',
        ar: 'أهمية الراحة والتعافي'
      },
      excerpt: {
        en: 'Why rest days are crucial for your fitness progress and how to optimize your recovery.',
        ar: 'لماذا أيام الراحة ضرورية لتقدمك في اللياقة وكيفية تحسين تعافيك.'
      },
      date: '2023-04-10',
      author: {
        en: 'David Kim',
        ar: 'ديفيد كيم'
      },
      image: '/images/blog/rest-recovery.jpg',
      slug: 'the-importance-of-rest-and-recovery'
    },
    {
      id: 4,
      title: {
        en: 'Yoga for Beginners: Getting Started',
        ar: 'اليوغا للمبتدئين: كيفية البدء'
      },
      excerpt: {
        en: 'A comprehensive guide to starting your yoga practice, including basic poses and breathing techniques.',
        ar: 'دليل شامل لبدء ممارسة اليوغا، بما في ذلك الوضعيات الأساسية وتقنيات التنفس.'
      },
      date: '2023-03-22',
      author: {
        en: 'Maria Garcia',
        ar: 'ماريا غارسيا'
      },
      image: '/images/blog/yoga-beginners.jpg',
      slug: 'yoga-for-beginners-getting-started'
    },
    {
      id: 5,
      title: {
        en: 'Setting Realistic Fitness Goals',
        ar: 'وضع أهداف لياقة واقعية'
      },
      excerpt: {
        en: 'How to set achievable fitness goals that will keep you motivated and on track.',
        ar: 'كيفية وضع أهداف لياقة قابلة للتحقيق ستبقيك متحفزًا على المسار الصحيح.'
      },
      date: '2023-03-05',
      author: {
        en: 'Alex Johnson',
        ar: 'أليكس جونسون'
      },
      image: '/images/blog/fitness-goals.jpg',
      slug: 'setting-realistic-fitness-goals'
    },
    {
      id: 6,
      title: {
        en: 'The Benefits of Swimming for Full-Body Fitness',
        ar: 'فوائد السباحة للياقة البدنية الشاملة'
      },
      excerpt: {
        en: 'Discover why swimming is one of the most effective exercises for overall health and fitness.',
        ar: 'اكتشف لماذا تعتبر السباحة واحدة من أكثر التمارين فعالية للصحة واللياقة البدنية العامة.'
      },
      date: '2023-02-18',
      author: {
        en: 'Sophie Martin',
        ar: 'صوفي مارتن'
      },
      image: '/images/blog/swimming-benefits.jpg',
      slug: 'the-benefits-of-swimming-for-full-body-fitness'
    }
  ]

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString('en-US', options)
  }

  return (
    <Layout>
      <div className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t('blog.title')}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-500">
              Fitness tips, nutrition advice, and wellness insights from our experts
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <div key={post.id} className="overflow-hidden rounded-lg bg-white shadow-sm transition-all duration-300 hover:shadow-md">
                <div className="aspect-w-16 aspect-h-9 w-full">
                  <div className="bg-gray-200 h-48 w-full flex items-center justify-center">
                    <span className="text-gray-500">Image</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900">
                    <Link href={`/blog/${post.slug}`}>
                      <a className="hover:text-[#FF6600]">{post.title.en}</a>
                    </Link>
                  </h3>
                  <div className="mt-2 flex items-center text-sm text-gray-500">
                    <div className="flex items-center">
                      <CalendarIcon className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
                      <span>{formatDate(post.date)}</span>
                    </div>
                    <div className="ml-4 flex items-center">
                      <UserIcon className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
                      <span>{post.author.en}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-gray-500 line-clamp-3">
                    {post.excerpt.en}
                  </p>
                  <div className="mt-4">
                    <Link href={`/blog/${post.slug}`}>
                      <a className="text-base font-medium text-[#1A237E] hover:text-[#0d1854]">
                        {t('blog.readMore')} <span aria-hidden="true">&rarr;</span>
                      </a>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <nav className="flex items-center justify-center space-x-2">
              <a
                href="#"
                className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Previous
              </a>
              <a
                href="#"
                className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                1
              </a>
              <a
                href="#"
                className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                2
              </a>
              <a
                href="#"
                className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                3
              </a>
              <a
                href="#"
                className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Next
              </a>
            </nav>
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

export default Blog