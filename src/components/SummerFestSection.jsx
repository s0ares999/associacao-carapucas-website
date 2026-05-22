import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { summerFestCurrent, summerFestEditions } from '../data/summerFest'

// ── Poster placeholder ────────────────────────────────────────────────────────
// Shows a designed CSS poster when no real image is provided.
// Replace summerFestCurrent.poster with '/posters/msf-2026.jpg' to use a real image.
const Poster = ({ poster, edition, year, tagline }) => {
  if (poster) {
    return (
      <img
        src={poster}
        alt={`Cartaz Massueime Summer Fest ${edition}ª Edição ${year}`}
        className="w-full h-full object-cover"
      />
    )
  }

  return (
    <div className="w-full h-full bg-gradient-to-b from-neutral-900 via-primary-900 to-neutral-900 flex flex-col items-center justify-between p-8 select-none">
      {/* Top decoration */}
      <div className="w-full flex flex-col items-center gap-1">
        <div className="w-16 h-0.5 bg-accent-400"></div>
        <p className="text-accent-400 tracking-[0.3em] text-xs font-semibold uppercase">
          Os Carapuças apresentam
        </p>
        <div className="w-16 h-0.5 bg-accent-400"></div>
      </div>

      {/* Main title */}
      <div className="text-center space-y-3">
        <p className="text-white/60 tracking-[0.2em] text-sm uppercase font-medium">
          {edition}ª Edição
        </p>
        <h3 className="text-white font-serif font-bold text-3xl md:text-4xl leading-tight">
          Massueime
        </h3>
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-accent-400/50"></div>
          <span className="text-accent-400 text-2xl font-serif italic">Summer</span>
          <div className="h-px flex-1 bg-accent-400/50"></div>
        </div>
        <h3 className="text-white font-serif font-bold text-3xl md:text-4xl leading-tight">
          Fest
        </h3>
      </div>

      {/* Wave decoration */}
      <div className="text-center space-y-2">
        <p className="text-accent-300 text-5xl">〰</p>
        <p className="text-white/70 italic text-sm">{tagline}</p>
      </div>

      {/* Date area */}
      <div className="text-center space-y-1">
        <p className="text-accent-400 font-bold text-xl tracking-wider">
          11 JUL {year}
        </p>
        <p className="text-white/50 text-xs tracking-widest uppercase">
          Ervedosa · Pinhel
        </p>
      </div>

      {/* Bottom */}
      <div className="w-full flex flex-col items-center gap-1">
        <div className="w-24 h-0.5 bg-white/20"></div>
        <p className="text-white/40 text-xs">Cartaz a divulgar em breve</p>
      </div>
    </div>
  )
}

// ── Editions Modal ────────────────────────────────────────────────────────────
const EditionsModal = ({ onClose }) => {
  const [selectedEdition, setSelectedEdition] = useState(summerFestEditions.length - 1)
  const [lightboxImg, setLightboxImg] = useState(null)
  const edition = summerFestEditions[selectedEdition]

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.35 }}
          className="relative bg-neutral-900 text-white w-full max-w-4xl rounded-2xl my-8 overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
            <div>
              <h3 className="font-serif font-bold text-2xl">Edições Anteriores</h3>
              <p className="text-white/50 text-sm">Massueime Summer Fest</p>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Fechar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Edition tabs */}
          <div className="flex gap-2 px-6 pt-5">
            {summerFestEditions.map((ed, i) => (
              <button
                key={ed.year}
                onClick={() => setSelectedEdition(i)}
                className={`px-5 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
                  selectedEdition === i
                    ? 'bg-accent-400 text-neutral-900'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                {ed.edition}ª Ed. · {ed.year}
              </button>
            ))}
          </div>

          {/* Edition content */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Poster */}
            <div className="md:col-span-1">
              <div className="aspect-[2/3] rounded-xl overflow-hidden shadow-xl">
                <img
                  src={edition.poster}
                  alt={`Cartaz ${edition.edition}ª edição ${edition.year}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Details + photos */}
            <div className="md:col-span-2 flex flex-col gap-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-accent-400 font-bold text-sm tracking-widest uppercase">
                    {edition.edition}ª Edição · {edition.year}
                  </span>
                </div>
                <p className="text-white/80 leading-relaxed text-sm">{edition.description}</p>
              </div>

              {/* Photo grid */}
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wider mb-3">Fotos de Arquivo</p>
                <div className="grid grid-cols-2 gap-2">
                  {edition.photos.map((photo, idx) => (
                    <div
                      key={idx}
                      className="aspect-video rounded-lg overflow-hidden cursor-pointer group relative"
                      onClick={() => setLightboxImg(photo)}
                    >
                      <img
                        src={photo.url}
                        alt={photo.alt}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Photo lightbox inside modal */}
      {lightboxImg && (
        <motion.div
          key="photo-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-accent-400 transition-colors"
            onClick={() => setLightboxImg(null)}
            aria-label="Fechar"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={lightboxImg.url}
            alt={lightboxImg.alt}
            className="max-w-4xl max-h-[85vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ── Main Section ──────────────────────────────────────────────────────────────
const SummerFestSection = () => {
  const [showEditions, setShowEditions] = useState(false)
  const fest = summerFestCurrent

  return (
    <>
      <section
        id="summer-fest"
        className="relative py-20 bg-gradient-to-br from-neutral-900 via-primary-950 to-neutral-900 overflow-hidden"
      >
        {/* Background texture */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          backgroundImage: `repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)`,
          backgroundSize: '20px 20px',
        }} />

        {/* Ambient glow blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-accent-400 text-neutral-900 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4">
              Evento Principal · {fest.edition}ª Edição
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-4 leading-tight">
              Massueime<br />
              <span className="text-accent-400">Summer Fest</span>
            </h2>
            <p className="text-white/60 text-lg italic">{fest.tagline}</p>
          </motion.div>

          {/* Two-column layout: poster + details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Poster */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="max-w-sm mx-auto lg:mx-0 w-full"
            >
              <div className="aspect-[2/3] rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(250,204,21,0.15)] ring-1 ring-white/10">
                <Poster
                  poster={fest.poster}
                  edition={fest.edition}
                  year={fest.year}
                  tagline={fest.tagline}
                />
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-white space-y-8"
            >
              {/* Date / Location chips */}
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-xl px-4 py-3">
                  <svg className="w-5 h-5 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <p className="text-white/50 text-xs">Data</p>
                    <p className="font-semibold text-sm">{fest.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-xl px-4 py-3">
                  <svg className="w-5 h-5 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="text-white/50 text-xs">Hora</p>
                    <p className="font-semibold text-sm">{fest.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-xl px-4 py-3">
                  <svg className="w-5 h-5 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="text-white/50 text-xs">Local</p>
                    <p className="font-semibold text-sm">{fest.location}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-white/75 leading-relaxed text-base whitespace-pre-line">
                  {fest.description}
                </p>
              </div>

              {/* Highlights */}
              <div>
                <p className="text-white/40 text-xs uppercase tracking-widest mb-3">O que esperar</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {fest.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5"
                    >
                      <span className="text-xl">{h.icon}</span>
                      <span className="text-sm text-white/80 font-medium">{h.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recurring notice */}
              <div className="flex items-start gap-3 bg-primary-600/20 border border-primary-500/30 rounded-xl p-4">
                <svg className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <p className="text-white/70 text-sm">
                  O <strong className="text-white">Massueime Summer Fest</strong> é um evento 
                  recorrente anual, organizado todos os anos pela Associação Os Carapuças.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/summer-fest"
                  className="inline-flex items-center gap-2 bg-accent-400 hover:bg-accent-500 text-neutral-900 font-bold px-6 py-3 rounded-xl transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Saber Mais
                </Link>
                <button
                  onClick={() => setShowEditions(true)}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  Edições Anteriores
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Editions modal */}
      {showEditions && <EditionsModal onClose={() => setShowEditions(false)} />}
    </>
  )
}

export default SummerFestSection
