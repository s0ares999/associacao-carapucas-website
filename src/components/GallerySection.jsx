import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { albums } from '../data/albums'

// Show the 6 most recent albums as a preview grid on the home page
const PREVIEW_COUNT = 6
const previewAlbums = albums.slice(0, PREVIEW_COUNT)

const categoryColour = {
  Desporto:   'bg-blue-100 text-blue-700',
  Cultura:    'bg-purple-100 text-purple-700',
  Cultural:   'bg-purple-100 text-purple-700',
  Social:     'bg-green-100 text-green-700',
  Recreativo: 'bg-orange-100 text-orange-700',
}

const GallerySection = () => {
  return (
    <section id="galeria" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 mb-4">
            Galeria de Fotos
          </h2>
          <div className="w-24 h-1 bg-primary-500 mx-auto mb-6" />
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Momentos especiais organizados por álbuns de eventos — clique para ver as fotos de cada um
          </p>
        </motion.div>

        {/* Album Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {previewAlbums.map((album, index) => (
            <motion.div
              key={album.slug}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              viewport={{ once: true }}
            >
              <Link
                to={`/galeria/${album.slug}`}
                className="group block overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={album.cover}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Bottom text */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full mb-2 inline-block ${categoryColour[album.category] ?? 'bg-white/20 text-white'}`}>
                      {album.category}
                    </span>
                    <h3 className="text-white font-serif font-bold leading-snug group-hover:text-accent-300 transition-colors">
                      {album.title}
                    </h3>
                    <p className="text-white/60 text-xs mt-0.5">{album.month}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/galeria"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors duration-200 shadow-md"
          >
            Ver toda a Galeria
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default GallerySection
