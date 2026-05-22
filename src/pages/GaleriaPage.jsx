import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import { albums } from '../data/albums'

// ── Category badge colours ────────────────────────────────────────────────────
const categoryColour = {
  Desporto:   'bg-blue-100 text-blue-700',
  Cultura:    'bg-purple-100 text-purple-700',
  Cultural:   'bg-purple-100 text-purple-700',
  Social:     'bg-green-100 text-green-700',
  Recreativo: 'bg-orange-100 text-orange-700',
}

// ── Get unique years ──────────────────────────────────────────────────────────
const allYears = [...new Set(albums.map((a) => a.year))].sort((a, b) => b - a)

// ── Album card ────────────────────────────────────────────────────────────────
const AlbumCard = ({ album, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.07 }}
    viewport={{ once: true }}
  >
    <Link
      to={`/galeria/${album.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100 hover:shadow-xl transition-all duration-300"
    >
      {/* Cover image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={album.cover}
          alt={album.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-primary-900/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex items-center gap-2 bg-white/90 text-neutral-900 font-semibold text-sm px-4 py-2 rounded-full">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Ver no Facebook
          </div>
        </div>
      </div>
      {/* Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${categoryColour[album.category] ?? 'bg-neutral-100 text-neutral-600'}`}>
            {album.category}
          </span>
          <span className="text-xs text-neutral-400">{album.month}</span>
        </div>
        <h3 className="font-serif font-bold text-neutral-900 group-hover:text-primary-700 transition-colors leading-snug">
          {album.title}
        </h3>
      </div>
    </Link>
  </motion.div>
)

// ── Main Page ─────────────────────────────────────────────────────────────────
const GaleriaPage = () => {
  const [activeYear, setActiveYear] = useState('todos')

  const filtered = activeYear === 'todos'
    ? albums
    : albums.filter((a) => String(a.year) === activeYear)

  return (
    <div>
      <PageHeader
        title="Galeria"
        subtitle="Arquivo fotográfico dos nossos eventos, organizado por álbuns"
        breadcrumbs={[{ label: 'Galeria' }]}
      />

      <section className="py-16 bg-neutral-50 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Year filter ───────────────────────────────────────────────── */}
          <div className="flex flex-wrap gap-2 mb-10">
            {['todos', ...allYears.map(String)].map((y) => (
              <button
                key={y}
                onClick={() => setActiveYear(y)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  activeYear === y
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-white text-neutral-600 border border-neutral-200 hover:border-primary-300 hover:text-primary-700'
                }`}
              >
                {y === 'todos' ? 'Todos os anos' : y}
              </button>
            ))}
          </div>

          {/* ── Stats row ─────────────────────────────────────────────────── */}
          <motion.p
            key={activeYear}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-neutral-400 mb-8"
          >
            {filtered.length} álbum{filtered.length !== 1 ? 's' : ''}
          </motion.p>

          {/* ── Album grid ────────────────────────────────────────────────── */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((album, i) => (
                <AlbumCard key={album.slug} album={album} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 text-neutral-400">
              <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p>Nenhum álbum encontrado para este filtro.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default GaleriaPage
