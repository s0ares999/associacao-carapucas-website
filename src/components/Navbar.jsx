import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { to: '/', label: 'Início', end: true },
  { to: '/sobre', label: 'Sobre Nós' },
  { to: '/eventos', label: 'Eventos' },
  { to: '/galeria', label: 'Galeria' },
  { to: '/contactos', label: 'Contactos' },
]

const navCls = ({ isActive }) =>
  `transition-colors duration-200 font-medium text-sm ${
    isActive
      ? 'text-primary-600 font-semibold'
      : 'text-neutral-700 hover:text-primary-600'
  }`

const mobileNavCls = ({ isActive }) =>
  `block px-4 py-2 rounded-lg transition-colors duration-200 ${
    isActive
      ? 'bg-primary-50 text-primary-600 font-semibold'
      : 'text-neutral-700 hover:bg-primary-50 hover:text-primary-600'
  }`

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMobile = () => setIsMobileMenuOpen(false)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="/logocarapucas .png"
              alt="Logo Os Carapuças"
              className="w-10 h-10 md:w-12 md:h-12 object-contain"
            />
            <span className="text-primary-700 text-lg md:text-xl font-serif font-bold leading-tight hidden sm:block">
              Os Carapuças
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={navCls}>
                {link.label}
              </NavLink>
            ))}
            {/* Summer Fest — highlighted special tab */}
            <NavLink
              to="/summer-fest"
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-4 py-1.5 rounded-full font-semibold text-sm transition-colors duration-200 shadow-sm ${
                  isActive
                    ? 'bg-accent-500 text-neutral-900'
                    : 'bg-accent-400 hover:bg-accent-500 text-neutral-900'
                }`
              }
            >
              <span>🎶</span>
              <span>Summer Fest</span>
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-neutral-200 overflow-hidden"
            >
              <div className="py-4 space-y-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    onClick={closeMobile}
                    className={mobileNavCls}
                  >
                    {link.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/summer-fest"
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    `flex items-center gap-2 mx-4 mt-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                      isActive
                        ? 'bg-accent-500 text-neutral-900'
                        : 'bg-accent-400 hover:bg-accent-500 text-neutral-900'
                    }`
                  }
                >
                  <span>🎶</span>
                  <span>Massueime Summer Fest</span>
                </NavLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default Navbar
