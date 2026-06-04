import { useState } from 'react'
import api from '../api/axios'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'

const initialForm = {
  name: '',
  phone: '',
  email: '',
  service: '3d-wallpapers',
  message: '',
}

export default function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState(initialForm)
  const [btnState, setBtnState] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setBtnState('sending')
    try {
      await api.post('/api/quotes', form)
      setBtnState('sent')
      setForm(initialForm)
      setTimeout(() => setBtnState('idle'), 3000)
    } catch {
      setBtnState('error')
      setTimeout(() => setBtnState('idle'), 3000)
    }
  }

  const btnLabel = {
    idle: t.contact.send,
    sending: t.contact.sending,
    sent: t.contact.sent,
    error: t.contact.error,
  }[btnState]

  const btnStyle =
    btnState === 'sent'
      ? 'bg-on-surface text-background'
      : btnState === 'error'
      ? 'bg-error text-on-error'
      : 'bg-primary text-on-primary hover:bg-primary-container'

  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden">
      <Navbar />

      <main className="pt-32 pb-stack-lg">
        {/* Hero */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-stack-lg">
          <h1 className="font-headline-xl text-headline-xl text-on-surface mb-4">{t.contact.title}</h1>
          <p className="text-on-secondary-container font-body-lg text-body-lg max-w-2xl">
            {t.contact.desc}
          </p>
        </section>

        {/* Two-column layout */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Left: Contact Info + Map */}
          <div className="space-y-stack-lg">
            <div className="space-y-stack-md">
              {[
                {
                  icon: 'location_on',
                  title: t.contact.studio,
                  content: t.contact.studioAddr,
                  href: null,
                },
                {
                  icon: 'call',
                  title: t.contact.phone,
                  content: '+92 321 4549424',
                  href: 'tel:+923214549424',
                  ltr: true,
                },
                {
                  icon: 'mail',
                  title: t.contact.email,
                  content: 'hello@asharhomedecor.com',
                  href: 'mailto:hello@asharhomedecor.com',
                  ltr: true,
                },
                {
                  icon: 'schedule',
                  title: t.contact.hours,
                  content: t.contact.hoursVal,
                  href: null,
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-6 group">
                  <div className="bg-surface-container-high p-4 rounded-full text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-on-primary shadow-sm">
                    <span
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
                      {item.title}
                    </h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        dir={item.ltr ? 'ltr' : undefined}
                        className="text-on-secondary-container font-body-md text-body-md whitespace-pre-line hover:text-primary transition-colors"
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-on-secondary-container font-body-md text-body-md whitespace-pre-line">
                        {item.content}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Map */}
            <div className="w-full h-80 overflow-hidden shadow-sm relative group">
              <iframe
                title="Ashar Home Decor Location"
                src="https://maps.google.com/maps?q=32.573583,74.083972&z=17&output=embed"
                className="w-full h-full border-0 pointer-events-none"
                loading="lazy"
              />
              {/* Full clickable overlay */}
              <a
                href="https://maps.app.goo.gl/kW93pMbxpq9rHihQ6"
                target="_blank"
                rel="noreferrer"
                className="absolute inset-0 z-10 flex items-end justify-start p-3"
              >
                <span className="bg-background text-on-surface px-4 py-2 text-xs font-semibold shadow-md flex items-center gap-2 group-hover:bg-primary group-hover:text-on-primary transition-all duration-200">
                  <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                  {t.contact.findUs}
                </span>
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white p-stack-md md:p-stack-lg shadow-sm border border-surface-container-highest relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -mr-16 -mt-16 rounded-full"></div>
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block font-label-md text-label-md text-on-surface-variant">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-background border border-surface-container-highest px-4 py-3 focus:outline-none focus:border-on-surface transition-all duration-300 font-body-md"
                    placeholder={t.contact.namePlaceholder}
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block font-label-md text-label-md text-on-surface-variant">
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full bg-background border border-surface-container-highest px-4 py-3 focus:outline-none focus:border-on-surface transition-all duration-300 font-body-md"
                    placeholder={t.contact.phonePlaceholder}
                    type="tel"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  {t.contact.emailLabel}
                </label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-surface-container-highest px-4 py-3 focus:outline-none focus:border-on-surface transition-all duration-300 font-body-md"
                  placeholder={t.contact.emailPlaceholder}
                  type="email"
                />
              </div>

              <div className="space-y-2">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  {t.contact.serviceLabel}
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full bg-background border border-surface-container-highest px-4 py-3 focus:outline-none focus:border-on-surface transition-all duration-300 font-body-md appearance-none"
                >
                  {t.contact.services.map((svc) => (
                    <option key={svc.value} value={svc.value}>{svc.label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full bg-background border border-surface-container-highest px-4 py-3 focus:outline-none focus:border-on-surface transition-all duration-300 font-body-md resize-none"
                  placeholder={t.contact.messagePlaceholder}
                  rows={4}
                />
              </div>

              <button
                type="submit"
                disabled={btnState === 'sending'}
                className={`w-full py-4 font-label-lg text-label-lg uppercase tracking-[0.2em] transition-all duration-300 transform active:scale-[0.98] shadow-md ${btnStyle}`}
              >
                {btnLabel}
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
