import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'
import api from '../api/axios'

export default function Home() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [services, setServices] = useState([])

  useEffect(() => {
    api.get('/api/services').then(({ data }) => setServices(data.data)).catch(() => {})
  }, [])

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] md:min-h-[870px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              alt="Luxury interior design"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwVTRt1XP23Tv78IpR3a-QylgbY_acEdw5k9lE3QRq0SWMhhESpjFYwWn8KXhR0AEqsM4Z9XnzHA_kn81ORcoH9q1ZCIBdL4A7iXpp8vCIwQuTAhE22vG4G_MEZK-6up2uXVAhPZxBydNTYhu8iSccYWNdI0AHf7lVYkhuT05I9e8no8epvxUxFb8OCI78TFkyhr8rq46vxfK6_5IykNNOm_n4JZ59abg89se1hkAOYfCuUk2PXIOeDCn4t7_08aBvqxPoG9IyB3I"
            />
            <div className="absolute inset-0 hero-gradient"></div>
            <div className="absolute inset-0 bg-background/60 md:hidden"></div>
          </div>
          <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
            <div className="max-w-2xl">
              <h1 className="font-headline-xl text-headline-xl-mobile md:text-display-lg text-on-surface mb-stack-sm">
                {t.home.heroTitle}
              </h1>
              <p className="font-body-lg text-body-lg text-secondary mb-stack-md">
                {t.home.heroDesc}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/contact')}
                  className="bg-primary text-on-primary px-8 py-4 font-label-lg text-label-lg transition-all duration-300 hover:shadow-lg active:scale-95"
                >
                  {t.home.heroBtn1}
                </button>
                <button
                  onClick={() => navigate('/portfolio')}
                  className="border-2 border-on-surface text-on-surface px-8 py-4 font-label-lg text-label-lg transition-all duration-300 hover:bg-on-surface hover:text-background active:scale-95"
                >
                  {t.home.heroBtn2}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          className="py-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto bg-background"
          id="about"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
            <div className="order-2 md:order-1">
              <div className="relative pb-8 pr-8 md:pb-0 md:pr-0">
                <img
                  alt="Workshop and Materials"
                  className="w-full h-[280px] md:h-[500px] object-cover rounded shadow-xl"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaFD8RebUjM-J16wzlK9RCXuxTQF2sWDSTBXYWGYYelZ6_iqefqYFoLqYMFn0_OdvhkIdgDj_oVzOHgL7murpddUJ5XCjdHcFhlsjkDfXjxaseLS7KPeuMMqjYh-HJf_dYzkwyPBOLySAhnkDr3HyqgWy3a9Zra3O-lO0Y75fHNaQ63ihgmGWJeJDDkVCjd8b3D1S3RFH32QdiNus4YqOJx-F78ztGt17p0h2SVs8vUwFWgnzQE-_IfLYU84h04yyOUONagfqshgY"
                />
                <div className="absolute bottom-0 right-0 bg-primary p-6 md:p-8 text-on-primary">
                  <span className="block font-headline-xl text-headline-xl">5+</span>
                  <span className="font-label-md text-label-md uppercase tracking-widest">{t.home.yearsLabel}</span>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-stack-md">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">{t.home.aboutTitle}</h2>
              <p className="font-body-lg text-body-lg text-secondary">
                {t.home.aboutDesc}
              </p>
              <div className="space-y-4">
                {[
                  { title: t.home.feat1Title, desc: t.home.feat1Desc },
                  { title: t.home.feat2Title, desc: t.home.feat2Desc },
                  { title: t.home.feat3Title, desc: t.home.feat3Desc },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <div>
                      <h4 className="font-label-lg text-label-lg text-on-surface">{item.title}</h4>
                      <p className="font-body-sm text-body-sm text-on-secondary-container">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-stack-lg bg-surface-container-low" id="services">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <div className="text-center mb-stack-lg">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">{t.home.servicesTitle}</h2>
              <div className="w-20 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 mb-stack-lg">
              {services.map((svc) => (
                <button
                  key={svc.id}
                  onClick={() => navigate('/services')}
                  className="group flex flex-col items-center gap-3 bg-background border border-surface-container-highest p-6 hover:border-primary hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <span
                    className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform duration-300"
                    style={{ fontSize: '40px' }}
                  >
                    {svc.icon || 'design_services'}
                  </span>
                  <span className="font-label-lg text-label-lg text-on-surface text-center leading-tight">
                    {svc.title}
                  </span>
                </button>
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-3 font-label-lg text-label-lg hover:bg-primary hover:text-on-primary transition-all duration-300 active:scale-95"
              >
                {t.home.learnMore}
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-lg">
            {[
              {
                icon: 'workspace_premium',
                title: t.home.whyTitle1,
                desc: t.home.whyDesc1,
              },
              {
                icon: 'architecture',
                title: t.home.whyTitle2,
                desc: t.home.whyDesc2,
              },
              {
                icon: 'format_paint',
                title: t.home.whyTitle3,
                desc: t.home.whyDesc3,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 border-l-2 border-surface-container-highest hover:border-primary transition-colors duration-300"
              >
                <span
                  className="material-symbols-outlined text-display-lg text-primary mb-6 block"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {item.icon}
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">{item.title}</h3>
                <p className="font-body-md text-body-md text-secondary">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section className="py-stack-lg bg-inverse-surface text-on-tertiary">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <h2 className="font-headline-lg text-headline-lg mb-stack-lg text-center">{t.home.processTitle}</h2>
            <div className="relative">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-primary/30 -translate-y-1/2"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-stack-md relative z-10">
                {[
                  { num: '01', title: t.home.step1Title, desc: t.home.step1Desc },
                  { num: '02', title: t.home.step2Title, desc: t.home.step2Desc },
                  { num: '03', title: t.home.step3Title, desc: t.home.step3Desc },
                  { num: '04', title: t.home.step4Title, desc: t.home.step4Desc },
                ].map((step) => (
                  <div key={step.num} className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center font-headline-md text-on-primary mb-6 border-4 border-inverse-surface">
                      {step.num}
                    </div>
                    <h4 className="font-label-lg text-label-lg uppercase mb-2">{step.title}</h4>
                    <p className="font-body-sm text-on-tertiary-container/80">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-stack-lg bg-background">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-stack-lg">
              {t.home.testimonialsTitle}
            </h2>
            <div className="elfsight-app-87cbbe07-e35a-41a2-94af-d6e94152bc05" data-elfsight-app-lazy></div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-stack-lg bg-primary text-on-primary" id="contact">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
            <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-stack-sm">
              {t.home.ctaTitle}
            </h2>
            <p className="font-body-lg text-body-lg mb-stack-md opacity-90 max-w-2xl mx-auto">
              {t.home.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+923214549424"
                dir="ltr"
                className="bg-background text-primary px-8 py-4 font-label-lg text-label-lg flex items-center justify-center gap-2 hover:bg-surface-container transition-all active:scale-95"
              >
                <span className="material-symbols-outlined">call</span> {t.home.callNow}
              </a>
              <a
                href="https://wa.me/923214549424"
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] text-white px-8 py-4 font-label-lg text-label-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-95"
              >
                <span className="material-symbols-outlined">chat</span> {t.home.whatsappUs}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
