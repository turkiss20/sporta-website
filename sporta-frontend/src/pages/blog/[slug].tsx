import { GetStaticProps, GetStaticPaths } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import Link from 'next/link'
import Layout from '../../components/Layout'
import { CalendarIcon, UserIcon } from '@heroicons/react/24/outline'

const BlogPost = () => {
  const { t } = useTranslation('common')

  // Mock blog post data - in a real implementation, this would come from a CMS
  const blogPost = {
    title: {
      en: '5 Tips for Effective Home Workouts',
      ar: '5 نصائح لتمارين فعالة في المنزل'
    },
    content: {
      en: `
        <p>With busy schedules and limited access to gyms, home workouts have become increasingly popular. However, without the proper guidance and equipment, it can be challenging to achieve effective results. Here are five tips to help you maximize your home workout routine.</p>
        
        <h3>1. Create a Dedicated Space</h3>
        <p>Having a designated area for your workouts can significantly improve your focus and motivation. It doesn't need to be large – just a corner of a room with enough space for a yoga mat and some basic equipment. Make sure this space is free from distractions and clutter.</p>
        
        <h3>2. Invest in Basic Equipment</h3>
        <p>While bodyweight exercises are effective, having some basic equipment can expand your workout options. Consider investing in resistance bands, dumbbells, a stability ball, and a yoga mat. These items are relatively inexpensive and versatile.</p>
        
        <h3>3. Follow a Structured Program</h3>
        <p>Random workouts rarely yield consistent results. Follow a structured program that includes a balance of cardio, strength training, and flexibility exercises. Many fitness apps and online platforms offer home workout programs tailored to different fitness levels and goals.</p>
        
        <h3>4. Focus on Form Over Intensity</h3>
        <p>Proper form is crucial for preventing injuries and ensuring you're targeting the right muscles. Start with lighter weights or simpler exercises and focus on mastering the form before increasing intensity. Consider working with a virtual trainer or watching instructional videos to ensure you're performing exercises correctly.</p>
        
        <h3>5. Stay Consistent</h3>
        <p>Consistency is key to seeing results from your home workouts. Schedule your workouts like any other appointment and stick to them. Even short, 20-minute sessions can be effective if done regularly. Set realistic goals and track your progress to stay motivated.</p>
        
        <p>By implementing these tips, you can create an effective home workout routine that helps you achieve your fitness goals without needing a gym membership or expensive equipment.</p>
      `,
      ar: `
        <p>مع الجداول المزدحمة والوصول المحدود إلى الصالات الرياضية، أصبحت التمارين المنزلية شائعة بشكل متزايد. ومع ذلك، بدون التوجيه والمعدات المناسبة، يمكن أن يكون من الصعب تحقيق نتائج فعالة. إليك خمس نصائح لمساعدتك على تحقيق أقصى استفادة من روتين التمرين في المنزل.</p>
        
        <h3>1. أنشئ مساحة مخصصة</h3>
        <p>وجود منطقة مخصصة لتمارينك يمكن أن يحسن بشكل كبير من تركيزك ودافعك. لا تحتاج إلى أن تكون كبيرة - مجرد زاوية من غرفة بها مساحة كافية لسجادة يوجا وبعض المعدات الأساسية. تأكد من أن هذه المساحة خالية من المشتتات والفوضى.</p>
        
        <h3>2. استثمر في المعدات الأساسية</h3>
        <p>بينما تكون تمارين وزن الجسم فعالة، فإن وجود بعض المعدات الأساسية يمكن أن يوسع خيارات التمرين الخاصة بك. فكر في الاستثمار في أحزمة المقاومة والأثقال وكرة الاستقرار وسجادة اليوغا. هذه العناصر غير مكلفة نسبيًا ومتعددة الاستخدامات.</p>
        
        <h3>3. اتبع برنامجًا منظمًا</h3>
        <p>نادرًا ما تؤدي التمارين العشوائية إلى نتائج متسقة. اتبع برنامجًا منظمًا يتضمن توازنًا بين تمارين القلب وتمارين القوة وتمارين المرونة. تقدم العديد من تطبيقات اللياقة والمنصات عبر الإنترنت برامج تمارين منزلية مصممة لمستويات وأهداف لياقة بدنية مختلفة.</p>
        
        <h3>4. ركز على الشكل بدلاً من الشدة</h3>
        <p>الشكل الصحيح أمر بالغ الأهمية لمنع الإصابات والتأكد من أنك تستهدف العضلات الصحيحة. ابدأ بأوزان أخف أو تمارين أبسط وركز على إتقان الشكل قبل زيادة الشدة. فكر في العمل مع مدرب افتراضي أو مشاهدة مقاطع فيديو تعليمية للتأكد من أنك تؤدي التمارين بشكل صحيح.</p>
        
        <h3>5. كن متسقًا</h3>
        <p>الاتساق هو مفتاح رؤية النتائج من تمارينك المنزلية. جدول تمارينك مثل أي موعد آخر والالتزام بها. حتى الجلسات القصيرة التي تستغرق 20 دقيقة يمكن أن تكون فعالة إذا تمت بانتظام. ضع أهدافًا واقعية وتتبع تقدمك للحفاظ على الدافع.</p>
        
        <p>من خلال تطبيق هذه النصائح، يمكنك إنشاء روتين تمرين منزلي فعال يساعدك على تحقيق أهدافك في اللياقة البدنية دون الحاجة إلى عضوة في صالة رياضية أو معدات باهظة الثمن.</p>
      `
    },
    date: '2023-05-15',
    author: {
      en: 'Sarah Johnson',
      ar: 'سارة جونسون'
    },
    image: '/images/blog/home-workouts.jpg'
  }

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString('en-US', options)
  }

  const relatedPosts = [
    {
      id: 2,
      title: {
        en: 'Nutrition Strategies for Muscle Building',
        ar: 'استراتيجيات التغذية لبناء العضلات'
      },
      slug: 'nutrition-strategies-for-muscle-building'
    },
    {
      id: 3,
      title: {
        en: 'The Importance of Rest and Recovery',
        ar: 'أهمية الراحة والتعافي'
      },
      slug: 'the-importance-of-rest-and-recovery'
    },
    {
      id: 4,
      title: {
        en: 'Yoga for Beginners: Getting Started',
        ar: 'اليوغا للمبتدئين: كيفية البدء'
      },
      slug: 'yoga-for-beginners-getting-started'
    }
  ]

  return (
    <Layout>
      <div className="py-12 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {blogPost.title.en}
            </h1>
            <div className="mt-4 flex items-center justify-center text-sm text-gray-500">
              <div className="flex items-center">
                <CalendarIcon className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
                <span>{formatDate(blogPost.date)}</span>
              </div>
              <div className="ml-4 flex items-center">
                <UserIcon className="mr-1.5 h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
                <span>{blogPost.author.en}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 aspect-w-16 aspect-h-9">
            <div className="bg-gray-200 h-96 w-full flex items-center justify-center">
              <span className="text-gray-500">Featured Image</span>
            </div>
          </div>

          <div className="mt-8 prose prose-lg mx-auto text-gray-500">
            <div dangerouslySetInnerHTML={{ __html: blogPost.content.en }} />
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900">
              Related Posts
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedPosts.map((post) => (
                <div key={post.id} className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                  <div className="aspect-w-16 aspect-h-9">
                    <div className="bg-gray-200 h-40 w-full flex items-center justify-center">
                      <span className="text-gray-500">Image</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      <Link href={`/blog/${post.slug}`}>
                        <a className="hover:text-[#FF6600]">{post.title.en}</a>
                      </Link>
                    </h3>
                    <div className="mt-2">
                      <Link href={`/blog/${post.slug}`}>
                        <a className="text-sm font-medium text-[#1A237E] hover:text-[#0d1854]">
                          {t('blog.readMore')} <span aria-hidden="true">&rarr;</span>
                        </a>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  // In a real implementation, this would fetch all blog post slugs from the CMS
  const paths = [
    { params: { slug: '5-tips-for-effective-home-workouts' } },
    { params: { slug: 'nutrition-strategies-for-muscle-building' } },
    { params: { slug: 'the-importance-of-rest-and-recovery' } },
    { params: { slug: 'yoga-for-beginners-getting-started' } },
    { params: { slug: 'setting-realistic-fitness-goals' } },
    { params: { slug: 'the-benefits-of-swimming-for-full-body-fitness' } },
  ]
  return {
    paths,
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps = async ({ locale, params }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? 'en', ['common'])),
      slug: params?.slug,
    },
  }
}

export default BlogPost