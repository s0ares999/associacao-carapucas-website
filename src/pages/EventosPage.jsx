import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import { events } from '../data/events'
import { pastEvents } from '../data/pastEvents'

// ── Category badge colours ────────────────────────────────────────────────────
const categoryColour = {
  Desporto:  'bg-blue-100 text-blue-700',
  Cultura:   'bg-purple-100 text-purple-700',
  Cultural:  'bg-purple-100 text-purple-700',
  Social:    'bg-green-100 text-green-700',
  Recreativo:'bg-orange-100 text-orange-700',
}

// ── Group past events by year ─────────────────────────────────────────────────
const groupByYear = (arr) =>
  arr.reduce((acc, ev) => {
    if (!acc[ev.year]) acc[ev.year] = []
    acc[ev.year].push(ev)
    return acc
  }, {})

// ── Animation ─────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
  viewport: { once: true },
})

// ── Upcoming event card ───────────────────────────────────────────────────────
const UpcomingCard = ({ event, index }) => (
  <motion.div
    {...fadeUp(index * 0.07)}
    className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
  >
    <div className="relative h-48 overflow-hidden">
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-full object-cover"
      />
      <span className={`absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded-full ${categoryColour[event.category] ?? 'bg-neutral-100 text-neutral-600'}`}>
        {event.category}
      </span>
    </div>
    <div className="p-5 flex flex-col flex-1">
      <div className="flex flex-wrap gap-3 text-sm text-neutral-500 mb-3">
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {event.date}
        </span>
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {event.time}
        </span>
      </div>
      <h3 className="text-lg font-serif font-bold text-neutral-900 mb-2">{event.title}</h3>
      <p className="text-neutral-600 text-sm leading-relaxed flex-1">{event.description}</p>
      <div className="flex items-center gap-1.5 mt-4 text-sm text-neutral-500">
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>{event.location}</span>
      </div>
    </div>
  </motion.div>
)

// ── Past event row ────────────────────────────────────────────────────────────
const PastEventRow = ({ event, index }) => (
  <motion.div
    {...fadeUp(index * 0.06)}
    className="flex flex-col sm:flex-row gap-4 bg-white rounded-xl border border-neutral-100 p-4 hover:shadow-md transition-shadow"
  >
    <div className="sm:w-28 sm:h-20 w-full h-40 rounded-lg overflow-hidden flex-shrink-0">
      <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${categoryColour[event.category] ?? 'bg-neutral-100 text-neutral-600'}`}>
          {event.category}
        </span>
        <span className="text-xs text-neutral-400">{event.date}</span>
      </div>
      <h4 className="font-serif font-bold text-neutral-900 mb-1">{event.title}</h4>
      <p className="text-neutral-600 text-sm leading-relaxed line-clamp-2">{event.description}</p>
    </div>
    {event.albumSlug && (
      <div className="flex-shrink-0 flex items-center">
        <Link
          to={`/galeria/${event.albumSlug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-500 bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Ver álbum
        </Link>
      </div>
    )}
  </motion.div>
)

// ── Main Page ─────────────────────────────────────────────────────────────────
const EventosPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming')
  const pastByYear = groupByYear(pastEvents)
  const years = Object.keys(pastByYear).sort((a, b) => b - a)

  return (
    <div>
      <PageHeader
        title="Eventos"
        subtitle="Próximos eventos e arquivo dos anos anteriores"
        breadcrumbs={[{ label: 'Eventos' }]}
      />

      <section className="py-16 bg-neutral-50 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Tabs ──────────────────────────────────────────────────────── */}
          <div className="flex gap-2 mb-10 border-b border-neutral-200 pb-0">
            {[
              { id: 'upcoming', label: 'Próximos Eventos', count: events.length },
              { id: 'past',     label: 'Eventos Passados', count: pastEvents.length },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-3 text-sm font-semibold transition-colors rounded-t-lg -mb-px border-b-2 ${
                  activeTab === tab.id
                    ? 'text-primary-700 border-primary-600 bg-white'
                    : 'text-neutral-500 border-transparent hover:text-neutral-700'
                }`}
              >
                {tab.label}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.id ? 'bg-primary-100 text-primary-700' : 'bg-neutral-200 text-neutral-500'}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* ── Upcoming Events ───────────────────────────────────────────── */}
          <AnimatePresence mode="wait">
            {activeTab === 'upcoming' && (
              <motion.div
                key="upcoming"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {/* Summer Fest highlight */}
                <motion.div {...fadeUp()} className="mb-8 bg-gradient-to-r from-primary-800 to-primary-700 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="bg-accent-400 rounded-xl px-4 py-3 flex-shrink-0 text-center">
                    <p className="text-xs font-bold uppercase text-neutral-800">11 Jul</p>
                    <p className="text-lg font-bold text-neutral-900">2026</p>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-accent-400 text-xs font-bold uppercase tracking-wide">Evento Principal</span>
                    </div>
                    <h3 className="text-white font-serif font-bold text-xl mb-1">Massueime Summer Fest — 3ª Edição</h3>
                    <p className="text-white/70 text-sm">Praia Fluvial do Massueime, Ervedosa · 21h00</p>
                  </div>
                  <a
                    href="/#summer-fest"
                    className="flex-shrink-0 bg-accent-400 hover:bg-accent-300 text-neutral-900 font-bold px-5 py-2.5 rounded-xl text-sm transition-colors"
                  >
                    Saber Mais
                  </a>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {events.map((ev, i) => <UpcomingCard key={ev.title} event={ev} index={i} />)}
                </div>
              </motion.div>
            )}

            {/* ── Past Events ───────────────────────────────────────────── */}
            {activeTab === 'past' && (
              <motion.div
                key="past"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {years.map((year) => (
                  <div key={year} className="mb-10">
                    <div className="flex items-center gap-4 mb-5">
                      <h3 className="text-2xl font-serif font-bold text-neutral-900">{year}</h3>
                      <div className="flex-1 h-px bg-neutral-200" />
                      <span className="text-sm text-neutral-400">{pastByYear[year].length} evento{pastByYear[year].length > 1 ? 's' : ''}</span>
                    </div>
                    <div className="space-y-3">
                      {pastByYear[year].map((ev, i) => (
                        <PastEventRow key={ev.title + ev.date} event={ev} index={i} />
                      ))}
                    </div>
                  </div>
                ))}

                {/* Link to full gallery */}
                <motion.div {...fadeUp()} className="text-center mt-8">
                  <p className="text-neutral-500 text-sm mb-4">Veja as fotos de todos os eventos na galeria</p>
                  <Link
                    to="/galeria"
                    className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Galeria de Fotos
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  )
}

export default EventosPage
