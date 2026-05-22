import { Link, useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { albums } from '../data/albums'

// ── Category badge colour ─────────────────────────────────────────────────────
const categoryColour = {
  Desporto:   'bg-blue-100 text-blue-700',
  Cultura:    'bg-purple-100 text-purple-700',
  Cultural:   'bg-purple-100 text-purple-700',
  Social:     'bg-green-100 text-green-700',
  Recreativo: 'bg-orange-100 text-orange-700',
}

// ── Main Page ─────────────────────────────────────────────────────────────────
const AlbumPage = () => {
  const { slug } = useParams()
  const album = albums.find((a) => a.slug === slug)

  // Album not found → redirect
  if (!album) return <Navigate to="/galeria" replace />

  return (
    <div>
      {/* ── Inline page header ───────────────────────────────────────────── */}
      <div className="relative bg-gradient-to-br from-primary-800 via-primary-700 to-primary-600 pt-28 pb-0 overflow-hidden">
        {/* decorative grid */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
        {/* ambient blob */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-12">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-white/50 text-sm mb-6"
          >
            <Link to="/" className="hover:text-white/80 transition-colors">Início</Link>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link to="/galeria" className="hover:text-white/80 transition-colors">Galeria</Link>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-white/80 truncate max-w-[180px]">{album.title}</span>
          </motion.nav>

          {/* Title area */}
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="flex flex-wrap items-center gap-3 mb-3"
              >
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${categoryColour[album.category] ?? 'bg-white/20 text-white'}`}>
                  {album.category}
                </span>
                <span className="text-white/50 text-sm">{album.date}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4"
              >
                {album.title}
              </motion.h1>

              {album.description && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-white/70 leading-relaxed max-w-2xl"
                >
                  {album.description}
                </motion.p>
              )}
            </div>

            {/* Cover preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="hidden lg:block w-56 h-40 rounded-xl overflow-hidden shadow-2xl flex-shrink-0 border-2 border-white/20"
            >
              <img src={album.cover} alt={album.title} className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>

        {/* Wave cut */}
        <svg className="block w-full -mb-px" viewBox="0 0 1440 48" preserveAspectRatio="none" fill="white">
          <path d="M0,48 C360,0 1080,0 1440,48 L1440,48 L0,48 Z" />
        </svg>
      </div>

      {/* ── Cover + Facebook Link ─────────────────────────────────────────── */}
      <section className="py-14 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          {/* Cover image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-xl mb-10"
          >
            <img
              src={album.cover}
              alt={album.title}
              className="w-full object-cover max-h-[480px]"
            />
          </motion.div>

          {/* Facebook CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center"
          >
            <p className="text-neutral-500 mb-6">
              Para ver o álbum completo, visita a nossa página do Facebook.
            </p>
            <a
              href={album.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#1877F2] hover:bg-[#0e68d8] text-white font-semibold px-8 py-4 rounded-full transition-colors duration-200 shadow-md text-base"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Ver álbum no Facebook
            </a>
          </motion.div>

          {/* Back to gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-14 text-center"
          >
            <Link
              to="/galeria"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-500 font-semibold transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Voltar à Galeria
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default AlbumPage

