import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay },
  viewport: { once: true },
})

// ── Contact info items ────────────────────────────────────────────────────────
const contactItems = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Morada',
    value: 'Ervedosa, 6400-210 Pinhel\nGuarda · Portugal',
    href: null,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'geral@carapucas.pt',
    href: 'mailto:geral@carapucas.pt',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Telefone',
    value: '+351 000 000 000',
    href: 'tel:+351000000000',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    label: 'Facebook',
    value: 'facebook.com/carapucaservedosa',
    href: 'https://www.facebook.com/carapucaservedosa',
  },
]

// ── Horário de atendimento ────────────────────────────────────────────────────
const schedule = [
  { day: 'Segunda – Sexta', hours: '19:00 – 22:00' },
  { day: 'Sábado', hours: '10:00 – 13:00 · 15:00 – 22:00' },
  { day: 'Domingo', hours: '10:00 – 13:00' },
  { day: 'Feriados', hours: 'Fechado (salvo eventos especiais)' },
]

// ── Contact Form ──────────────────────────────────────────────────────────────
const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Static site: show success message without sending
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-full py-12 text-center"
      >
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-serif font-bold text-neutral-900 mb-2">Mensagem enviada!</h3>
        <p className="text-neutral-600 text-sm max-w-xs">
          Obrigado pelo seu contacto. Responderemos assim que possível.
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-neutral-700 mb-1.5">
            Nome <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="O seu nome"
            className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-neutral-900 placeholder-neutral-400 text-sm"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-neutral-700 mb-1.5">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="email@exemplo.pt"
            className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-neutral-900 placeholder-neutral-400 text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-semibold text-neutral-700 mb-1.5">
          Assunto
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={handleChange}
          placeholder="Qual o motivo do seu contacto?"
          className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-neutral-900 placeholder-neutral-400 text-sm"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-neutral-700 mb-1.5">
          Mensagem <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Escreva a sua mensagem aqui..."
          className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent text-neutral-900 placeholder-neutral-400 text-sm resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-3.5 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
        Enviar Mensagem
      </button>

      <p className="text-xs text-neutral-400 text-center">
        * Campos obrigatórios. Os seus dados não serão partilhados com terceiros.
      </p>
    </form>
  )
}

// ── Main Page ─────────────────────────────────────────────────────────────────
const ContactosPage = () => {
  return (
    <div>
      <PageHeader
        title="Contactos"
        subtitle="Fale connosco — estamos sempre disponíveis para ajudar"
        breadcrumbs={[{ label: 'Contactos' }]}
      />

      {/* ── Main content grid ──────────────────────────────────────────────── */}
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Left column — info */}
            <div className="lg:col-span-2 space-y-8">

              {/* Contact info */}
              <motion.div {...fadeUp(0)}>
                <h2 className="text-2xl font-serif font-bold text-neutral-900 mb-5">Informações de Contacto</h2>
                <div className="space-y-4">
                  {contactItems.map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-11 h-11 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-neutral-400 font-semibold uppercase tracking-wide mb-0.5">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="text-neutral-900 hover:text-primary-600 transition-colors text-sm font-medium"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-neutral-900 text-sm font-medium whitespace-pre-line">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Schedule */}
              <motion.div {...fadeUp(0.1)} className="bg-white rounded-2xl border border-neutral-100 p-6 shadow-sm">
                <h3 className="font-serif font-bold text-neutral-900 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Horário da Sede
                </h3>
                <div className="space-y-2">
                  {schedule.map((s, i) => (
                    <div key={i} className="flex justify-between items-baseline text-sm">
                      <span className="text-neutral-600">{s.day}</span>
                      <span className="text-neutral-900 font-medium text-right">{s.hours}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Facebook CTA */}
              <motion.div {...fadeUp(0.15)}>
                <a
                  href="https://www.facebook.com/carapucaservedosa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#1877F2] hover:bg-[#166FE5] text-white px-5 py-4 rounded-xl transition-colors duration-200 shadow-md"
                >
                  <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <div>
                    <p className="font-bold text-sm">Siga-nos no Facebook</p>
                    <p className="text-white/70 text-xs">Notícias e atualizações diárias</p>
                  </div>
                </a>
              </motion.div>
            </div>

            {/* Right column — form */}
            <motion.div {...fadeUp(0.1)} className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm">
                <h2 className="text-2xl font-serif font-bold text-neutral-900 mb-2">Envie-nos uma Mensagem</h2>
                <p className="text-neutral-500 text-sm mb-7">
                  Tem alguma dúvida, sugestão ou quer saber como se tornar sócio? Fale connosco!
                </p>
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Map ───────────────────────────────────────────────────────────── */}
      <section>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3018.162796544836!2d-7.18432252358126!3d40.84634942937945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd3c8f007ebcd13f%3A0xa019b20f7c0832ce!2sOs%20Carapu%C3%A7as%20-%20Associa%C3%A7%C3%A3o%20Cultural%2C%20Desportiva%20e%20Recreativa%20de%20Ervedosa!5e0!3m2!1spt-PT!2spt!4v1775223950955!5m2!1spt-PT!2spt"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Localização d'Os Carapuças"
        />
      </section>
    </div>
  )
}

export default ContactosPage
