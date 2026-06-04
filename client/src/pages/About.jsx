import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const teamImgs = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBwVTRt1XP23Tv78IpR3a-QylgbY_acEdw5k9lE3QRq0SWMhhESpjFYwWn8KXhR0AEqsM4Z9XnzHA_kn81ORcoH9q1ZCIBdL4A7iXpp8vCIwQuTAhE22vG4G_MEZK-6up2uXVAhPZxBydNTYhu8iSccYWNdI0AHf7lVYkhuT05I9e8no8epvxUxFb8OCI78TFkyhr8rq46vxfK6_5IykNNOm_n4JZ59abg89se1hkAOYfCuUk2PXIOeDCn4t7_08aBvqxPoG9IyB3I',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAaFD8RebUjM-J16wzlK9RCXuxTQF2sWDSTBXYWGYYelZ6_iqefqYFoLqYMFn0_OdvhkIdgDj_oVzOHgL7murpddUJ5XCjdHcFhlsjkDfXjxaseLS7KPeuMMqjYh-HJf_dYzkwyPBOLySAhnkDr3HyqgWy3a9Zra3O-lO0Y75fHNaQ63ihgmGWJeJDDkVCjd8b3D1S3RFH32QdiNus4YqOJx-F78ztGt17p0h2SVs8vUwFWgnzQE-_IfLYU84h04yyOUONagfqshgY',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuATDRb3IM4hycVWG49MAaTmwENddEp3_u6-66Njhin57RSb2snRYDyVTzihs1UTMwieDwHIvX5SBQQxSCN8Xlhgg2Ixe2LFvaz0bFYFTBxMJPcRZFvywVv0rnaSq65Mw2BqTF9fFpxdPyTmZZlUkYrTJP7wUMdM09-2MZlMWEyhraKVCAJg0ic5DqCpLR4Kkz0WoAH-1r0v5Z1eTBUsyvqSZZ7yJ-0fsj__-3rG0aBeX0HT7gxpnY-08rYE7NWMAvHirjDSzZ3GiiE',
]

const valueIcons = ['workspace_premium', 'architecture', 'handshake', 'eco']

export default function About() {
  const { t } = useLanguage()

  const stats = [
    { value: t.about.stat1Val, label: t.about.stat1Label },
    { value: t.about.stat2Val, label: t.about.stat2Label },
    { value: t.about.stat3Val, label: t.about.stat3Label },
    { value: t.about.stat4Val, label: t.about.stat4Label },
  ]

  const values = [
    { icon: valueIcons[0], title: t.about.v1Title, desc: t.about.v1Desc },
    { icon: valueIcons[1], title: t.about.v2Title, desc: t.about.v2Desc },
    { icon: valueIcons[2], title: t.about.v3Title, desc: t.about.v3Desc },
    { icon: valueIcons[3], title: t.about.v4Title, desc: t.about.v4Desc },
  ]

  const team = [
    { name: t.about.t1Name, role: t.about.t1Role, img: teamImgs[0] },
    { name: t.about.t2Name, role: t.about.t2Role, img: teamImgs[1] },
    { name: t.about.t3Name, role: t.about.t3Role, img: teamImgs[2] },
  ]

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">
      <Navbar />

      <main className="pt-32 pb-stack-lg">
        {/* Hero */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-stack-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-stack-md items-end border-b border-surface-container-highest pb-stack-md">
            <div>
              <span className="text-primary font-label-lg text-label-lg uppercase tracking-widest mb-4 block">
                {t.about.tagline}
              </span>
              <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-4">
                {t.about.title}
              </h1>
            </div>
            <div className="lg:max-w-md">
              <p className="font-body-lg text-body-lg text-secondary">
                {t.about.heroDesc}
              </p>
            </div>
          </div>
        </section>

        {/* Story + Image */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-stack-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg items-center">
            <div className="relative pb-8 pr-8 md:pb-0 md:pr-0">
              <img
                alt="Ashar Home Decor Workshop"
                className="w-full h-[280px] md:h-[500px] object-cover shadow-xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaFD8RebUjM-J16wzlK9RCXuxTQF2sWDSTBXYWGYYelZ6_iqefqYFoLqYMFn0_OdvhkIdgDj_oVzOHgL7murpddUJ5XCjdHcFhlsjkDfXjxaseLS7KPeuMMqjYh-HJf_dYzkwyPBOLySAhnkDr3HyqgWy3a9Zra3O-lO0Y75fHNaQ63ihgmGWJeJDDkVCjd8b3D1S3RFH32QdiNus4YqOJx-F78ztGt17p0h2SVs8vUwFWgnzQE-_IfLYU84h04yyOUONagfqshgY"
              />
              <div className="absolute bottom-0 right-0 bg-primary p-6 md:p-8 text-on-primary">
                <span className="block font-headline-xl text-headline-xl">5+</span>
                <span className="font-label-md text-label-md uppercase tracking-widest">
                  {t.about.stat1Label}
                </span>
              </div>
            </div>
            <div className="space-y-stack-md">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">{t.about.journeyTitle}</h2>
              <p className="font-body-lg text-body-lg text-secondary">
                {t.about.journeyP1}
              </p>
              <p className="font-body-lg text-body-lg text-secondary">
                {t.about.journeyP2}
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
                <Link
                  to="/contact"
                  className="bg-primary text-on-primary px-8 py-4 font-label-lg text-label-lg transition-all duration-300 hover:shadow-lg active:scale-95 text-center w-full sm:w-auto"
                >
                  {t.about.workWithUs}
                </Link>
                <Link
                  to="/portfolio"
                  className="border-2 border-on-surface text-on-surface px-8 py-4 font-label-lg text-label-lg transition-all duration-300 hover:bg-on-surface hover:text-background active:scale-95 text-center w-full sm:w-auto"
                >
                  {t.about.viewPortfolio}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-inverse-surface py-stack-lg mb-stack-lg">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-stack-md text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display-lg text-headline-xl md:text-display-lg text-primary mb-2">{s.value}</div>
                <div className="font-label-lg text-label-lg text-on-tertiary uppercase tracking-widest">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-stack-lg">
          <div className="text-center mb-stack-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
              {t.about.valuesTitle}
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {values.map((v) => (
              <div
                key={v.title}
                className="p-8 border-l-2 border-surface-container-highest hover:border-primary transition-colors duration-300"
              >
                <span
                  className="material-symbols-outlined text-primary mb-6 block"
                  style={{ fontSize: '48px', fontVariationSettings: "'FILL' 1" }}
                >
                  {v.icon}
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">{v.title}</h3>
                <p className="font-body-md text-body-md text-secondary">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="bg-surface-container-low py-stack-lg mb-stack-lg">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-stack-lg">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">{t.about.teamTitle}</h2>
              <div className="w-20 h-1 bg-primary mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-md">
              {team.map((member) => (
                <div key={member.name} className="group text-center">
                  <div className="overflow-hidden mb-4">
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface">{member.name}</h3>
                  <p className="font-body-sm text-body-sm text-secondary">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-on-primary py-stack-lg">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
            <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-stack-sm">
              {t.about.ctaTitle}
            </h2>
            <p className="font-body-lg text-body-lg mb-stack-md opacity-90 max-w-2xl mx-auto">
              {t.about.ctaDesc}
            </p>
            <Link
              to="/contact"
              className="inline-block bg-background text-primary px-10 py-4 font-label-lg text-label-lg hover:bg-surface-container transition-all active:scale-95"
            >
              {t.about.ctaBtn}
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
