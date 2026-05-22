// Reusable page header — used by SobrePage, EventosPage, GaleriaPage, etc.
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const PageHeader = ({ title, subtitle, breadcrumbs = [], bgColor = 'from-primary-800 via-primary-700 to-primary-600' }) => {
  return (
    <div className={`relative bg-gradient-to-br ${bgColor} pt-28 pb-16 overflow-hidden`}>
      {/* Subtle decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      {/* Ambient blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb */}
        {breadcrumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-white/50 text-sm mb-6"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-white/80 transition-colors">Início</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                {crumb.href
                  ? <Link to={crumb.href} className="hover:text-white/80 transition-colors">{crumb.label}</Link>
                  : <span className="text-white/80">{crumb.label}</span>
                }
              </span>
            ))}
          </motion.nav>
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-4"
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/65 text-lg max-w-2xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Wave cut */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none">
          <path d="M0 48 L0 28 Q360 48 720 24 Q1080 0 1440 24 L1440 48 Z" fill="white" />
        </svg>
      </div>
    </div>
  )
}

export default PageHeader
