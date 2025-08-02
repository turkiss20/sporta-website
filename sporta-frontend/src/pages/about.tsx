import { GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import Layout from '../components/Layout'

const About = () => {
  const { t } = useTranslation('common')

  const teamMembers = [
    {
      name: { en: 'John Smith', ar: 'جون سميث' },
      position: { en: 'CEO & Founder', ar: 'الرئيس التنفيذي والمؤسس' },
      bio: {
        en: 'With over 15 years in the fitness industry, John founded SPORTA with a vision to create inclusive, high-quality fitness experiences for everyone.',
        ar: 'مع أكثر من 15 عامًا في صناعة اللياقة البدنية، أسس جون سبورتا برؤية لخلق تجارب لياقة شاملة وعالية الجودة للجميع.'
      },
      image: '/images/team/john.jpg'
    },
    {
      name: { en: 'Sarah Johnson', ar: 'سارة جونسون' },
      position: { en: 'Head Trainer', ar: 'رئيس المدربين' },
      bio: {
        en: 'Sarah is a certified fitness expert with specialties in strength training and nutrition. She leads our team of professional trainers.',
        ar: 'سارة خبيرة لياقة بدنية معتمدة مع تخصصات في تدريب القوة والتغذية. وهي تقود فريقنا من المدربين المحترفين.'
      },
      image: '/images/team/sarah.jpg'
    },
    {
      name: { en: 'Ahmed Hassan', ar: 'أحمد حسن' },
      position: { en: 'Operations Manager', ar: 'مدير العمليات' },
      bio: {
        en: 'Ahmed ensures that our facilities run smoothly and efficiently, creating the best possible environment for our members.',
        ar: 'يضمن أحمد أن مرافقنا تعمل بسلاسة وكفاءة، مما يخلق أفضل بيئة ممكنة لأعضائنا.'
      },
      image: '/images/team/ahmed.jpg'
    }
  ]

  const values = [
    {
      title: { en: 'Excellence', ar: 'التميز' },
      description: {
        en: 'We strive for excellence in everything we do, from our facilities to our training programs.',
        ar: 'نسعى للتميز في كل ما نقوم به، من مرافقنا إلى برامجنا التدريبية.'
      }
    },
    {
      title: { en: 'Inclusivity', ar: 'الشمولية' },
      description: {
        en: 'Fitness is for everyone. We welcome people of all backgrounds, fitness levels, and goals.',
        ar: 'اللياقة البدنية للجميع. نرحب بالأشخاص من جميع الخلفيات ومستويات اللياقة والأهداف.'
      }
    },
    {
      title: { en: 'Community', ar: 'المجتمع' },
      description: {
        en: 'We build a supportive community where members motivate and inspire each other.',
        ar: 'نبني مجتمعًا داعمًا حيث يحفز الأعضاء ويلهمون بعضهم البعض.'
      }
    },
    {
      title: { en: 'Innovation', ar: 'الابتكار' },
      description: {
        en: 'We continuously evolve our approach to fitness, incorporating the latest research and techniques.',
        ar: 'نطور باستمرار نهجنا في اللياقة البدنية، وندمج أحدث الأبحاث والتقنيات.'
      }
    }
  ]

  return (
    <Layout>
      <div className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t('about.title')}
            </h1>
          </div>
          {/* Company Introduction */}
          <div className="mt-16">
            <div className="prose prose-lg mx-auto text-gray-500">
              <p>
                SPORTA was founded with a simple mission: to make fitness accessible, enjoyable, and effective for everyone. Our state-of-the-art facilities, expert trainers, and community-focused approach set us apart in the fitness industry.
              </p>
            </div>
          </div>
          {/* Vision & Mission */}
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <div className="rounded-lg bg-gray-50 p-8">
              <h2 className="text-2xl font-bold text-[#1A237E]">{t('about.vision')}</h2>
              <p className="mt-4 text-gray-500">
                To be the leading fitness community that inspires and empowers individuals to achieve their health and wellness goals.
              </p>
            </div>
            <div className="rounded-lg bg-gray-50 p-8">
              <h2 className="text-2xl font-bold text-[#1A237E]">{t('about.mission')}</h2>
              <p className="mt-4 text-gray-500">
                To provide exceptional fitness experiences through innovative programs, expert guidance, and a supportive community environment.
              </p>
            </div>
          </div>
          {/* Core Values */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 text-center">
              {t('about.values')}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <div key={index} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-[#1A237E]">
                    {value.title.en}
                  </h3>
                  <p className="mt-2 text-gray-500">
                    {value.description.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
          {/* Team */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 text-center">
              {t('about.team')}
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {teamMembers.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="mx-auto h-32 w-32 overflow-hidden rounded-full">
                    <div className="bg-gray-200 h-full w-full flex items-center justify-center">
                      <span className="text-gray-500">Photo</span>
                    </div>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-gray-900">
                    {member.name.en}
                  </h3>
                  <p className="mt-1 text-base text-[#FF6600]">
                    {member.position.en}
                  </p>
                  <p className="mt-3 text-base text-gray-500">
                    {member.bio.en}
                  </p>
                </div>
              ))}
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

export default About