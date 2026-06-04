import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { lang, t, toggleLang } = useLanguage()

  const navLinks = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.services, to: '/services' },
    { label: t.nav.portfolio, to: '/portfolio' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.contact, to: '/contact' },
  ]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 bg-background border-b border-surface-container-highest transition-all duration-300 ${
          scrolled ? 'py-0 bg-background/95 backdrop-blur-md shadow-sm' : ''
        }`}
      >
        <nav className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
          {/* Logo */}
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <img
              src="/asharlogo.jpeg"
              alt="Ashar Home Decor"
              className="h-14 w-auto object-contain mix-blend-multiply"
              onError={(e) => { e.currentTarget.style.display = 'none' }}
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map(({ label, to }) => {
              const isActive = location.pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  className={`font-label-lg text-label-lg transition-colors duration-300 ${
                    isActive
                      ? 'text-primary font-bold border-b-2 border-primary pb-1'
                      : 'text-on-surface hover:text-primary'
                  }`}
                >
                  {label}
                </Link>
              )
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 border border-surface-container-highest px-3 py-1.5 text-xs font-semibold text-on-surface hover:border-primary hover:text-primary transition-all duration-200"
              title={lang === 'en' ? 'اردو میں دیکھیں' : 'View in English'}
            >
              {lang === 'en' ? (
                <>
                  <span className="text-sm">🇵🇰</span>
                  <span>اردو</span>
                </>
              ) : (
                <>
                  <span className="text-sm">🇬🇧</span>
                  <span>EN</span>
                </>
              )}
            </button>

            <Link
              to="/contact"
              className="hidden md:inline-block bg-primary text-on-primary px-6 py-2 font-label-lg text-label-lg transition-transform duration-300 active:scale-95 hover:bg-primary-container"
            >
              {t.nav.getQuote}
            </Link>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] focus:outline-none"
              aria-label="Toggle menu"
            >
              <span className={`block h-[2px] w-6 bg-on-surface transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block h-[2px] w-6 bg-on-surface transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block h-[2px] w-6 bg-on-surface transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-background border-t border-surface-container-highest px-margin-mobile py-6 flex flex-col gap-1">
            {navLinks.map(({ label, to }) => {
              const isActive = location.pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  className={`py-3 px-4 font-label-lg text-label-lg transition-colors duration-200 border-s-2 ${
                    isActive
                      ? 'text-primary border-primary bg-surface-container-low'
                      : 'text-on-surface border-transparent hover:text-primary hover:border-primary hover:bg-surface-container-low'
                  }`}
                >
                  {label}
                </Link>
              )
            })}
            <Link
              to="/contact"
              className="mt-4 bg-primary text-on-primary px-6 py-3 font-label-lg text-label-lg text-center transition-transform duration-300 active:scale-95 hover:bg-primary-container"
            >
              {t.nav.getQuote}
            </Link>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/20 md:hidden" onClick={() => setMenuOpen(false)} />
      )}
    </>
  )
}
