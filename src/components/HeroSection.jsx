import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { summerFestCurrent } from '../data/summerFest'

const HERO_IMAGE_URL = '/camisola.png'

const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16"
    >
      {/* ── Mobile: fundo full-screen com overlay ─────────────────────── */}
      <div className="absolute inset-0 z-0 md:hidden">
        <img
          src={HERO_IMAGE_URL}
          alt="Membro dos Carapuças com a camisola da associação"
          className="w-full h-full object-cover object-[center_25%]"
        />
        <div className="absolute inset-0 bg-neutral-950/80" />
      </div>

      {/* ── Desktop: painel escuro esquerdo ───────────────────────────── */}
      <div className="hidden md:block absolute inset-y-0 left-0 z-0 w-[50%] bg-neutral-950" />
      {/* Fade de transição entre painel e imagem */}
      <div className="hidden md:block absolute inset-y-0 z-[1] w-[58%] left-0 bg-gradient-to-r from-neutral-950 via-neutral-950 from-[75%] to-transparent pointer-events-none" />

      {/* ── Desktop: imagem centrada, altura 100%, largura automática ────── */}
      <div className="hidden md:block absolute inset-0 z-0 bg-neutral-950 overflow-hidden">
        <img
          src={HERO_IMAGE_URL}
          alt="Membro dos Carapuças com a camisola da associação"
          style={{
            position: 'absolute',
            height: '110%',
            width: 'auto',
            left: '75%',
            top: '-25%',
            transform: 'translateX(-50%)',
          }}
        />
        {/* Fade inferior para a wave */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />
      </div>

      {/* ── Grain texture ─────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 z-[2] opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='512' height='512' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px',
        }}
      />

      {/* ── Main content — left-aligned editorial layout ───────────────── */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 pb-24 pt-4">
        <div className="max-w-xl">

          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 bg-accent-400/10 border border-accent-400/30 rounded-full px-4 py-1.5 mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-accent-400" />
            <span className="text-accent-400 text-xs font-bold tracking-[0.2em] uppercase">
              Ervedosa &middot; Pinhel &middot;
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif font-bold leading-[0.95] tracking-tight mb-6"
          >
            <span className="block text-5xl sm:text-6xl md:text-7xl text-white/80">Os</span>
            <span className="block text-6xl sm:text-7xl md:text-8xl text-primary-500">Carapu&ccedil;as</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-white/55 text-base sm:text-lg max-w-md mb-8 leading-relaxed"
          >
            Associa&ccedil;&atilde;o Cultural, Desportiva e Recreativa de Ervedosa &mdash;
            unidos pela nossa terra, pela nossa gente e pelas nossas tradi&ccedil;&otilde;es.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <Link
              to="/sobre"
              className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-400 text-white px-7 py-3.5 rounded-xl font-semibold transition-colors duration-300 shadow-lg shadow-primary-900/40"
            >
              Saber Mais
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              to="/eventos"
              className="inline-flex items-center gap-2 border border-white/25 hover:border-white/50 hover:bg-white/5 text-white backdrop-blur-sm px-7 py-3.5 rounded-xl font-semibold transition-all duration-300"
            >
              Ver Eventos
            </Link>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center gap-8 pt-8 border-t border-white/10"
          >
            <div>
              <p className="text-white font-bold text-2xl leading-none">2022</p>
              <p className="text-white/35 text-xs tracking-widest uppercase mt-1">Funda&ccedil;&atilde;o</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div>
              <p className="text-white font-bold text-2xl leading-none">+50</p>
              <p className="text-white/35 text-xs tracking-widest uppercase mt-1">Membros</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div>
              <p className="text-white font-bold text-2xl leading-none">3</p>
              <p className="text-white/35 text-xs tracking-widest uppercase mt-1">Summer Fests</p>
            </div>
          </motion.div>

          {/* Summer Fest card — inline com o texto (desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="hidden md:block mt-8"
          >
            <Link
              to="/summer-fest"
              className="inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 backdrop-blur-md rounded-2xl px-4 py-3.5 transition-all duration-300 group"
            >
              <div className="flex-shrink-0 w-9 h-9 bg-accent-400 rounded-lg flex items-center justify-center text-base shadow group-hover:scale-105 transition-transform duration-200">
                🎶
              </div>
              <div className="text-white min-w-0">
                <span className="inline-block text-[10px] font-bold bg-accent-400/20 text-accent-300 border border-accent-400/30 px-2 py-0.5 rounded-full mb-1">
                  {summerFestCurrent.edition}&ordf; Edi&ccedil;&atilde;o &middot; {summerFestCurrent.year}
                </span>
                <p className="font-serif font-bold text-sm leading-tight">Massueime Summer Fest</p>
                <p className="text-white/50 text-xs mt-0.5">{summerFestCurrent.date}</p>
              </div>
              <svg className="w-4 h-4 text-white/30 group-hover:text-white/60 group-hover:translate-x-0.5 transition-all flex-shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>

        </div>
      </div>

      {/* Wave de transição para a secção seguinte */}
      <div className="absolute bottom-0 left-0 w-full z-20 leading-none">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 72 L0 40 Q180 72 360 36 Q540 0 720 36 Q900 72 1080 36 Q1260 0 1440 36 L1440 72 Z"
            fill="white"
          />
        </svg>
      </div>

    </section>
  )
}

export default HeroSection
