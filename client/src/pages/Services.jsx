import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'
import api from '../api/axios'

export default function Services() {
  const navigate = useNavigate()
  const cardsRef = useRef([])
  const { t } = useLanguage()
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/services')
      .then(({ data }) => setServices(data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (loading || services.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('opacity-100', 'translate-y-0')
              entry.target.classList.remove('opacity-0', 'translate-y-10')
            }, i * 100)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    cardsRef.current.forEach((card) => {
      if (card) {
        card.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-700')
        observer.observe(card)
      }
    })
    return () => observer.disconnect()
  }, [loading, services])

  return (
    <div className="bg-background text-on-surface font-body-md">
      <Navbar />

      <main className="pt-32 pb-stack-lg">
        {/* Hero */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-stack-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-stack-md items-end border-b border-surface-container-highest pb-stack-md">
            <div>
              <span className="text-primary font-label-lg text-label-lg uppercase tracking-widest mb-4 block">
                {t.services.tagline}
              </span>
              <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-4">
                {t.services.title}
              </h1>
            </div>
            <div className="lg:max-w-md">
              <p className="font-body-lg text-body-lg text-secondary">{t.services.desc}</p>
            </div>
          </div>
        </section>

        {/* Service Cards */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {services.map((svc, i) => (
                <div
                  key={svc.id}
                  ref={(el) => (cardsRef.current[i] = el)}
                  className="group bg-surface-container-lowest border border-surface-container-highest transition-all duration-500 hover:shadow-xl hover:-translate-y-1 overflow-hidden"
                >
                  {/* Image or Icon */}
                  {svc.imageUrl ? (
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={svc.imageUrl}
                        alt={svc.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  ) : (
                    <div className="p-stack-md pb-0">
                      <div className="text-primary transition-transform duration-500 group-hover:scale-110 inline-block">
                        <span className="material-symbols-outlined" style={{ fontSize: '48px' }}>
                          {svc.icon || 'design_services'}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-stack-md">
                    <h3 className="font-headline-md text-headline-md mb-3">{svc.title}</h3>
                    <p className="text-secondary font-body-md text-body-md mb-8">{svc.description}</p>
                    <button
                      onClick={() => navigate('/contact')}
                      className="flex items-center gap-2 text-primary font-label-lg text-label-lg group/btn"
                    >
                      {t.services.inquireNow}
                      <span className="material-symbols-outlined text-[18px] transition-transform group-hover/btn:translate-x-1">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CTA */}
        <section className="mt-stack-lg relative h-[400px] md:h-[500px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              alt="Luxury interior"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuATDRb3IM4hycVWG49MAaTmwENddEp3_u6-66Njhin57RSb2snRYDyVTzihs1UTMwieDwHIvX5SBQQxSCN8Xlhgg2Ixe2LFvaz0bFYFTBxMJPcRZFvywVv0rnaSq65Mw2BqTF9fFpxdPyTmZZlUkYrTJP7wUMdM09-2MZlMWEyhraKVCAJg0ic5DqCpLR4Kkz0WoAH-1r0v5Z1eTBUsyvqSZZ7yJ-0fsj__-3rG0aBeX0HT7gxpnY-08rYE7NWMAvHirjDSzZ3GiiE"
            />
            <div className="absolute inset-0 bg-inverse-surface/40"></div>
          </div>
          <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-white">
            <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-6">
              {t.services.ctaTitle}
            </h2>
            <p className="font-body-lg text-body-lg mb-8 max-w-xl">{t.services.ctaDesc}</p>
            <button
              onClick={() => navigate('/contact')}
              className="bg-primary hover:bg-primary-container px-10 py-4 font-label-lg text-label-lg transition-all duration-300"
            >
              {t.services.ctaBtn}
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
