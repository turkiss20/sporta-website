import { useEffect, useState } from 'react'
import { appWithTranslation } from 'next-i18next'
import Header from './Header'
import Footer from './Footer'
import { LanguageProvider } from '../contexts/LanguageContext'
import FreeTrialModal from './FreeTrialModal'

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [showFreeTrial, setShowFreeTrial] = useState(false)

  useEffect(() => {
    // Check if user has visited before
    const hasVisited = localStorage.getItem('sporta-visited')
    if (!hasVisited) {
      // Show free trial modal after 3 seconds
      const timer = setTimeout(() => {
        setShowFreeTrial(true)
        localStorage.setItem('sporta-visited', 'true')
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        {showFreeTrial && (
          <FreeTrialModal onClose={() => setShowFreeTrial(false)} />
        )}
      </div>
    </LanguageProvider>
  )
}

export default appWithTranslation(Layout)