import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function SplashScreen({ onFinish }) {
  const [phase, setPhase] = useState('visible')
  const { t } = useLanguage()

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('fading'), 2200)
    const doneTimer = setTimeout(() => onFinish(), 2900)
    return () => { clearTimeout(fadeTimer); clearTimeout(doneTimer) }
  }, [onFinish])

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6 animate-fade-in">
        <img
          src="/asharlogo.jpeg"
          alt="Ashar Home Decor Logo"
          className="h-36 w-auto object-contain mix-blend-multiply"
          onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'block' }}
        />
        <div className="hidden text-center" style={{ display: 'none' }}>
          <div className="text-4xl font-headline-lg text-primary uppercase tracking-tighter font-bold">Ashar</div>
          <div className="text-lg font-label-lg text-on-surface uppercase tracking-[0.3em]">Home Decor</div>
        </div>
        <p className="font-label-md text-label-md text-on-secondary-container uppercase tracking-[0.3em]">
          {t.splash.tagline}
        </p>
      </div>
      <div className="absolute bottom-16 w-48 h-[2px] bg-surface-container-highest overflow-hidden">
        <div className="h-full bg-primary animate-loading-bar" />
      </div>
    </div>
  )
}
