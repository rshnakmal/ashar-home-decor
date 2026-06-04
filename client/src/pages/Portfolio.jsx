import { useEffect, useState } from 'react'
import api from '../api/axios'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useLanguage } from '../context/LanguageContext'


// Bento grid col-span assignments cycle for visual variety
const colSpans = [
  'md:col-span-8',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-4',
  'md:col-span-8',
  'md:col-span-4',
  'md:col-span-6',
  'md:col-span-6',
]

export default function Portfolio() {
  const { t } = useLanguage()
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    Promise.all([
      api.get('/api/portfolio'),
      api.get('/api/categories'),
    ])
      .then(([portfolioRes, catRes]) => {
        setItems(portfolioRes.data.data)
        setCategories(catRes.data.data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = activeCategory === 'all'
    ? items
    : items.filter((p) => p.category === activeCategory)


  return (
    <div className="bg-background text-on-background font-body-md antialiased">
      <Navbar />

      <main className="pt-24">
        {/* Hero */}
        <section className="px-margin-mobile md:px-margin-desktop py-stack-lg max-w-container-max mx-auto text-center">
          <h1 className="font-headline-xl text-headline-xl mb-4 tracking-tight">{t.portfolio.title}</h1>
          <p className="font-body-lg text-body-lg text-secondary max-w-2xl mx-auto">
            {t.portfolio.desc}
          </p>
        </section>

        {/* Gallery */}
        <section className="px-margin-mobile md:px-margin-desktop pb-stack-lg max-w-container-max mx-auto">
          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-gutter mb-stack-lg border-b border-surface-container-highest">
            <button
              onClick={() => setActiveCategory('all')}
              className={`filter-btn px-4 py-3 font-label-lg text-label-lg transition-all duration-300 hover:text-primary ${activeCategory === 'all' ? 'active' : ''}`}
            >
              {t.portfolio.allProjects}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`filter-btn px-4 py-3 font-label-lg text-label-lg transition-all duration-300 hover:text-primary ${
                  activeCategory === cat.slug ? 'active' : ''
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <div className="text-center py-20 text-secondary">
              <span className="material-symbols-outlined text-[48px] block mb-3">photo_library</span>
              {t.portfolio.noProjects}
            </div>
          )}

          {/* Bento Grid */}
          {!loading && filtered.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
              {filtered.map((project, i) => (
                <div
                  key={project.id}
                  onClick={() => setLightbox(project)}
                  className={`project-card group relative overflow-hidden bg-surface-container-low cursor-pointer ${colSpans[i % colSpans.length]}`}
                >
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover min-h-[280px]"
                  />
                  <div className="project-overlay absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-500 flex flex-col justify-end p-stack-md text-white">
                    <span className="font-label-md text-label-md uppercase tracking-widest mb-2">
                      {project.label}
                    </span>
                    <h3 className="font-headline-md text-headline-md">{project.title}</h3>
                    <p className="font-body-sm text-body-sm mt-2 opacity-80">{t.portfolio.clickToView}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[9000] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-12 right-0 text-white font-label-lg text-label-lg flex items-center gap-2 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined">close</span> Close
            </button>
            <img
              src={lightbox.imageUrl}
              alt={lightbox.title}
              className="w-full max-h-[80vh] object-contain"
            />
            <div className="bg-background px-6 py-4 flex items-center justify-between">
              <div>
                <span className="font-label-md text-label-md text-primary uppercase tracking-widest block mb-1">
                  {lightbox.label}
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface">{lightbox.title}</h3>
              </div>
              <a
                href="/contact"
                onClick={() => setLightbox(null)}
                className="bg-primary text-on-primary px-6 py-3 font-label-lg text-label-lg hover:bg-primary-container transition-all active:scale-95"
              >
                {t.portfolio.inquireNow}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
