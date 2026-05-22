import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { summerFestCurrent, summerFestEditions } from '../data/summerFest'

// ── Countdown — dias até 11 Jul 2026 ─────────────────────────────────────────
const TARGET_DATE = new Date('2026-07-18T15:00:00')
const today = new Date()
const diffMs = TARGET_DATE - today
const diffDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)))
const diffHours = Math.max(0, Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)))
const countdown = [
  { value: Math.floor(diffDays / 30), label: 'Meses' },
  { value: diffDays % 30, label: 'Dias' },
  { value: diffHours, label: 'Horas' },
]

// ── Practical info ────────────────────────────────────────────────────────────
const practicalInfo = [
  {
    icon: '📍',
    title: 'Local',
    text: 'Praia Fluvial do Massueime\nErvedosa · Pinhel · Guarda',
  },
  {
    icon: '🕒',
    title: 'Horário',
    text: '18 de Julho de 2026\nPortas: 15h00 · Até tarde',
  },
  {
    icon: '🎟️',
    title: 'Entrada',
    text: 'Entrada livre para todos\nSem bilhete necessário',
  },
  {
    icon: '🚗',
    title: 'Acesso',
    text: 'Estacionamento gratuito\nem zona a indicar',
  },
  {
    icon: '🍔',
    title: 'Restauração',
    text: 'Gastronomia regional disponível\nno recinto do festival',
  },
  {
    icon: '♿',
    title: 'Acessibilidade',
    text: 'Recinto adaptado\npara mobilidade reduzida',
  },
]

// ── Lightbox ──────────────────────────────────────────────────────────────────
const Lightbox = ({ photos, index, onClose, onPrev, onNext }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        onClick={onClose}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
        {index + 1} / {photos.length}
      </div>
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        onClick={(e) => { e.stopPropagation(); onPrev() }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <motion.img
        key={index}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        src={photos[index].url}
        alt={photos[index].alt}
        className="max-w-4xl w-full max-h-[85vh] object-contain rounded-lg px-16"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        onClick={(e) => { e.stopPropagation(); onNext() }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </motion.div>
  )
}

// ── Past Edition card ─────────────────────────────────────────────────────────
const EditionCard = ({ edition }) => {
  const [lightbox, setLightbox] = useState(null)
  const [activePhoto, setActivePhoto] = useState(0)

  const openPhoto = (i) => {
    setActivePhoto(i)
    setLightbox(edition.photos)
    document.body.style.overflow = 'hidden'
  }
  const closePhoto = () => {
    setLightbox(null)
    document.body.style.overflow = ''
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-5 gap-8 bg-white/5 rounded-3xl p-6 lg:p-8 border border-white/10"
      >
        {/* Poster */}
        <div className="lg:col-span-1 flex-shrink-0">
          <div className="aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl max-w-[180px] lg:max-w-full mx-auto lg:mx-0">
            {edition.poster ? (
              <img src={edition.poster} alt={`Cartaz MSF ${edition.year}`} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-b from-primary-700 to-primary-950 flex flex-col items-center justify-center text-center p-4">
                <p className="text-accent-400 font-serif font-bold text-3xl leading-none">{edition.year}</p>
                <p className="text-white/60 text-xs mt-2 uppercase tracking-widest">Summer Fest</p>
              </div>
            )}
          </div>
        </div>

        {/* Info + photos */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-accent-400 text-neutral-900 text-xs font-bold px-3 py-1 rounded-full">
                {edition.edition}ª Edição
              </span>
              <span className="text-white/40 text-sm">{edition.year}</span>
            </div>
            <h3 className="text-white font-serif font-bold text-2xl mb-2 italic">"{edition.tagline}"</h3>
            <p className="text-white/65 leading-relaxed text-sm whitespace-pre-line">{edition.description}</p>
          </div>

          {/* Photo strip */}
          {edition.photos?.length > 0 && (
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-3">Fotografias</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {edition.photos.map((photo, i) => (
                  <button
                    key={i}
                    onClick={() => openPhoto(i)}
                    className="group relative aspect-video rounded-xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-accent-400"
                  >
                    <img
                      src={photo.url}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                      </svg>
                    </div>
                  </button>
                ))}
              </div>
              {/* Link to full album */}
              {edition.year === 2025 && (
                <Link
                  to="/galeria/msf-2025"
                  className="inline-flex items-center gap-1.5 mt-3 text-accent-400 hover:text-accent-300 text-sm font-semibold transition-colors"
                >
                  Ver álbum completo →
                </Link>
              )}
              {edition.year === 2024 && (
                <Link
                  to="/galeria/msf-2024"
                  className="inline-flex items-center gap-1.5 mt-3 text-accent-400 hover:text-accent-300 text-sm font-semibold transition-colors"
                >
                  Ver álbum completo →
                </Link>
              )}
            </div>
          )}
        </div>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox
            photos={lightbox}
            index={activePhoto}
            onClose={closePhoto}
            onPrev={() => setActivePhoto((i) => (i - 1 + lightbox.length) % lightbox.length)}
            onNext={() => setActivePhoto((i) => (i + 1) % lightbox.length)}
          />
        )}
      </AnimatePresence>
    </>
  )
}

// ── Main Page ─────────────────────────────────────────────────────────────────
const SummerFestPage = () => {
  const { edition, year, date, time, location, poster, tagline, description, highlights } = summerFestCurrent

  return (
    <div className="bg-primary-950">

      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        {/* Background photo / gradient */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary-950/80 via-primary-900/60 to-primary-950" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-transparent to-primary-950/60" />
          {/* Decorative grain */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
            <filter id="noise-sf">
              <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise-sf)" />
          </svg>
        </div>

        {/* Breadcrumb */}
        <div className="absolute top-24 left-0 right-0 container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-white/40 text-sm"
          >
            <Link to="/" className="hover:text-white/70 transition-colors">Início</Link>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-white/70">Massueime Summer Fest</span>
          </motion.nav>
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">

            {/* Left — main info */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 mb-6"
              >
                <span className="bg-accent-400 text-neutral-900 font-bold text-xs px-3 py-1.5 rounded-full uppercase tracking-wide">
                  {edition}ª Edição
                </span>
                <span className="text-white/40 text-sm">{year}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="font-serif font-bold text-white leading-none mb-2"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
              >
                Massueime
              </motion.h1>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-serif font-bold text-accent-400 leading-none mb-6"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
              >
                Summer Fest
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="text-white/70 text-lg italic mb-8 max-w-lg"
              >
                "{tagline}"
              </motion.p>

              {/* Date / location chips */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="flex flex-wrap gap-3 mb-8"
              >
                <span className="flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm px-4 py-2.5 rounded-xl">
                  <svg className="w-4 h-4 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {date}
                </span>
                <span className="flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm px-4 py-2.5 rounded-xl">
                  <svg className="w-4 h-4 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  A partir das {time}
                </span>
                <span className="flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm px-4 py-2.5 rounded-xl">
                  <svg className="w-4 h-4 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Ervedosa, Pinhel
                </span>
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32 }}
                className="flex flex-wrap gap-3"
              >
                <a
                  href="https://www.facebook.com/carapucaservedosa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent-400 hover:bg-accent-300 text-neutral-900 font-bold px-6 py-3 rounded-xl transition-colors duration-200 shadow-lg"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Seguir no Facebook
                </a>
                <Link
                  to="/contactos"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
                >
                  Contactar a organização
                </Link>
              </motion.div>
            </div>

            {/* Right — poster + countdown */}
            <div className="flex flex-col items-center lg:items-end gap-8">
              {/* Poster */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-52 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-white/20"
              >
                {poster ? (
                  <img src={poster} alt="Cartaz Summer Fest 2026" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-b from-primary-700 to-primary-950 flex flex-col items-center justify-center text-center p-6">
                    <p className="text-accent-400 text-xs font-bold uppercase tracking-widest mb-4">Massueime</p>
                    <p className="text-white font-serif font-bold text-5xl leading-none mb-1">{edition}ª</p>
                    <p className="text-white/60 font-serif text-xl">Edição</p>
                    <div className="my-6 w-12 h-px bg-accent-400/50" />
                    <p className="text-accent-400 font-bold text-2xl">{year}</p>
                    <p className="text-white/40 text-xs mt-2 uppercase tracking-widest">Cartaz em breve</p>
                  </div>
                )}
              </motion.div>

              {/* Countdown */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="flex gap-3"
              >
                {countdown.map((c) => (
                  <div key={c.label} className="bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-center min-w-[70px]">
                    <p className="text-accent-400 font-bold text-3xl leading-none">{c.value}</p>
                    <p className="text-white/50 text-xs mt-1 uppercase tracking-wide">{c.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Wave cut */}
        <svg className="relative block w-full" viewBox="0 0 1440 40" preserveAspectRatio="none" fill="#052e16">
          <path d="M0,40 C480,0 960,0 1440,40 L1440,40 L0,40 Z" />
        </svg>
      </section>

      {/* ══ SOBRE O EVENTO ════════════════════════════════════════════════════ */}
      <section className="py-20 bg-primary-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-0.5 bg-accent-400" />
                <span className="text-accent-400 text-xs font-bold tracking-widest uppercase">{edition}ª Edição · {year}</span>
              </div>
              <h2 className="text-4xl font-serif font-bold text-white mb-6">Sobre o Festival</h2>
              <p className="text-white/70 leading-relaxed text-lg">{description}</p>
            </motion.div>

            {/* Highlights grid */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4"
            >
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  viewport={{ once: true }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 transition-colors"
                >
                  <span className="text-3xl block mb-2">{h.icon}</span>
                  <span className="text-white/80 text-sm font-medium">{h.label}</span>
                </motion.div>
              ))}
              {/* Recurring badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: highlights.length * 0.07 }}
                viewport={{ once: true }}
                className="bg-accent-400/10 border border-accent-400/30 rounded-2xl p-5 text-center"
              >
                <span className="text-3xl block mb-2">🔁</span>
                <span className="text-accent-400 text-sm font-medium">Evento Anual</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ INFORMAÇÕES PRÁTICAS ══════════════════════════════════════════════ */}
      <section className="py-20 bg-primary-900/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl font-serif font-bold text-white mb-3">Informações Práticas</h2>
            <div className="w-16 h-0.5 bg-accent-400 mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {practicalInfo.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors"
              >
                <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed whitespace-pre-line">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-8 rounded-2xl overflow-hidden border border-white/10 bg-white/5 h-52 flex items-center justify-center"
          >
            <div className="text-center text-white/40">
              <svg className="w-8 h-8 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <p className="text-sm">Praia Fluvial do Massueime · Ervedosa</p>
              <a
                href="https://maps.google.com/?q=Ervedosa+Pinhel+Portugal"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-xs text-accent-400 hover:text-accent-300 transition-colors"
              >
                Abrir no Google Maps →
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ EDIÇÕES ANTERIORES ════════════════════════════════════════════════ */}
      <section className="py-20 bg-primary-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl font-serif font-bold text-white mb-3">Edições Anteriores</h2>
            <div className="w-16 h-0.5 bg-accent-400 mx-auto mb-5" />
            <p className="text-white/50 max-w-xl mx-auto">
              Reviva os melhores momentos das edições passadas do Massueime Summer Fest.
            </p>
          </motion.div>

          <div className="space-y-8">
            {[...summerFestEditions].reverse().map((edition) => (
              <EditionCard key={edition.edition} edition={edition} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA FINAL ═════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-t from-primary-950 to-primary-900/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <p className="text-accent-400 text-sm font-bold uppercase tracking-widest mb-4">11 de Julho de 2026</p>
            <h2 className="text-4xl font-serif font-bold text-white mb-4">Até já em Ervedosa! 🎶</h2>
            <p className="text-white/60 max-w-lg mx-auto mb-8">
              Partilhe com os seus amigos e venha celebrar mais um verão junto ao Massueime.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href="https://www.facebook.com/carapucaservedosa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent-400 hover:bg-accent-300 text-neutral-900 font-bold px-7 py-3.5 rounded-xl transition-colors shadow-lg"
              >
                Seguir no Facebook
              </a>
              <Link
                to="/eventos"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
              >
                Ver todos os eventos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default SummerFestPage
