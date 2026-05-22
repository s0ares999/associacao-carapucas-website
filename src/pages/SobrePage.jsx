import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageHeader from '../components/PageHeader'

// ── Lightbox com zoom ─────────────────────────────────────────────────────────
const LendaLightbox = ({ onClose }) => {
  const [scale, setScale] = useState(1)

  const handleWheel = useCallback((e) => {
    e.preventDefault()
    setScale(s => Math.min(4, Math.max(1, s - e.deltaY * 0.001)))
  }, [])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col"
        onClick={onClose}
      >
        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-4 shrink-0" onClick={e => e.stopPropagation()}>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setScale(s => Math.max(1, +(s - 0.25).toFixed(2)))}
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors text-lg font-bold"
            >−</button>
            <span className="text-white/60 text-sm w-14 text-center">{Math.round(scale * 100)}%</span>
            <button
              onClick={() => setScale(s => Math.min(4, +(s + 0.25).toFixed(2)))}
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors text-lg font-bold"
            >+</button>
            <button
              onClick={() => setScale(1)}
              className="ml-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/60 hover:text-white text-xs transition-colors"
            >Repor</button>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {/* Scroll hint */}
        <p className="text-white/30 text-xs text-center pb-2 shrink-0">Scroll para zoom · clique fora para fechar</p>

        {/* Image area */}
        <div
          className="flex-1 overflow-auto flex items-start justify-center p-6 cursor-zoom-in"
          onWheel={handleWheel}
          onClick={e => e.stopPropagation()}
        >
          <img
            src="/lenda carapucas.png"
            alt="A Lenda do Carapuça"
            style={{ transform: `scale(${scale})`, transformOrigin: 'top center', transition: 'transform 0.15s ease' }}
            className="max-w-2xl w-full"
            draggable={false}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  )
}



// ── Values ────────────────────────────────────────────────────────────────────
const values = [
  { icon: '🤝', label: 'Comunidade', desc: 'Somos a nossa gente. Tudo o que fazemos é para e pela comunidade de Ervedosa.' },
  { icon: '🌿', label: 'Tradição', desc: 'Honramos as raízes e as tradições da Beira Alta, passando-as de geração em geração.' },
  { icon: '🎭', label: 'Cultura', desc: 'Promovemos a arte, a música, o folclore e todas as formas de expressão cultural.' },
  { icon: '⚽', label: 'Desporto', desc: 'Fomentamos a prática desportiva e os valores do fair-play e da superação pessoal.' },
  { icon: '🫂', label: 'Inclusão', desc: 'Todos são bem-vindos, independentemente da idade, origem ou condição. A nossa casa é de todos.' },
  { icon: '🌱', label: 'Sustentabilidade', desc: 'Cuidamos da nossa terra e comprometemo-nos com práticas que preservam o ambiente local.' },
]

// ── Board members ─────────────────────────────────────────────────────────────
const board = {
  direccao: [
    { role: 'Presidente', name: 'Manuel João Fonseca Monteiro Pereira', socio: 1 },
    { role: 'Secretário', name: 'Paulo Jorge Ribeiro', socio: 78 },
    { role: 'Tesoureiro', name: 'Pedro Manuel Fonseca Duarte', socio: 3 },
    { role: 'Vogal', name: 'Anabela Fonseca Duarte', socio: 125 },
  ],
  assembleia: [
    { role: 'Presidente', name: 'Márcio Duarte Raimundo Cosme', socio: 4 },
    { role: 'Vice-Presidente', name: 'Marco Miguel Melão dos Santos', socio: 38 },
    { role: '2º Secretário', name: 'José Manuel Gomes Lopes', socio: 12 },
    { role: 'Vogal', name: 'Luís Manuel Aquino Domingos', socio: 18 },
  ],
  conselho: [
    { role: 'Presidente', name: 'Jorge Manuel Matos Gomes', socio: 122 },
    { role: '1º Vogal', name: 'António Carlos Duarte Pereira', socio: 15 },
    { role: '2º Vogal', name: 'Rodrigo Pereira Ribeiro', socio: 53 },
    { role: '3º Vogal', name: 'Marlene Soares Tavares', socio: 89 },
  ],
}

// ── Animation helper ──────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
  viewport: { once: true },
})

const SobrePage = () => {
  const [lendaOpen, setLendaOpen] = useState(false)
  return (
    <div>
      <PageHeader
        title="A Nossa Associação"
        subtitle="Unidos pela nossa terra, pela nossa gente e pelas nossas tradições"
        breadcrumbs={[{ label: 'Sobre Nós' }]}
      />

      {/* ── História ───────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp(0)}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-0.5 bg-primary-500" />
                <span className="text-primary-600 text-sm font-bold tracking-widest uppercase">A Nossa História</span>
              </div>
              <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-6">
                Enraizados em Ervedosa
              </h2>
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p>
                  Os <strong>"Carapuças"</strong> é precisamente
                  como são chamados os habitantes de Ervedosa, um apelido carinhoso e orgulhoso
                  com raízes numa antiga lenda local, que a associação adotou como símbolo de
                  identidade e pertença.
                </p>
                <p>
                  Desde os primeiros dias, a associação dedicou-se a criar momentos de convívio, a
                  promover a cultura local e a fomentar a prática desportiva entre as gentes da Beira
                  Alta.
                </p>
                <p>
                  Em novembro de 2025 celebrou-se um marco histórico: a{' '}
                  <strong>inauguração da requalificação da sede</strong>, com a presença da Presidente
                  da Câmara Municipal de Pinhel, Dra. Daniela Capelo, sócios e residentes da freguesia.
                  Um espaço renovado, pensado para acolher todos e fortalecer a missão que nos move.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.15)} className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/salao.jpeg"
                  alt="Sede da Associação Os Carapuças"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-accent-400 rounded-2xl -z-10" />
              <div className="absolute -top-5 -left-5 w-28 h-28 bg-primary-500 rounded-2xl -z-10" />
            </motion.div>
          </div>

          {/* Second paragraph — full width */}
          <motion.div {...fadeUp(0.1)} className="mt-16 max-w-3xl">
            <h3 className="text-2xl font-serif font-bold text-neutral-900 mb-4">Hoje e Amanhã</h3>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                A sede social, recentemente requalificada e inaugurada em novembro de 2025, serve hoje
                de ponto de encontro para sócios e amigos. Um espaço de <strong>todos e para todos</strong>,
                desenvolvido com o apoio do Município de Pinhel, da Junta de Freguesia de Ervedosa e de
                todos os associados que tornaram este projeto possível.
              </p>
              <p>
                Olhamos para o futuro com entusiasmo e determinação, mantendo o compromisso inabatível
                que nos move: servir a comunidade, preservar as tradições e fazer de Ervedosa um lugar
                onde vale a pena viver e pertencer.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── A Lenda do Carapuça ────────────────────────────────────────────── */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp(0)} className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-primary-500" />
              <span className="text-primary-600 text-sm font-bold tracking-widest uppercase">Origem do Nome</span>
              <div className="w-8 h-0.5 bg-primary-500" />
            </div>
            <h2 className="text-4xl font-serif font-bold text-neutral-900">
              A Lenda do Carapuça
            </h2>
            <p className="text-neutral-500 mt-3 max-w-xl mx-auto">
              Sabes porque é que os habitantes de Ervedosa são chamados Carapuças? A resposta está nesta lenda.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.1)} className="flex justify-center">
            <button
              onClick={() => setLendaOpen(true)}
              className="group relative cursor-zoom-in"
              aria-label="Abrir lenda em tamanho completo"
            >
              <img
                src="/lenda carapucas.png"
                alt="A Lenda do Carapuça"
                className="w-full max-w-lg rounded-xl shadow-2xl group-hover:shadow-primary-200/50 transition-shadow duration-300"
              />
              <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm rounded-full px-5 py-2.5 flex items-center gap-2 shadow-lg">
                  <svg className="w-5 h-5 text-neutral-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                  <span className="text-sm font-semibold text-neutral-800">Clique para ampliar</span>
                </div>
              </div>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      {lendaOpen && <LendaLightbox onClose={() => setLendaOpen(false)} />}



      {/* ── Values ─────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-3">Missão e Valores</h2>
            <div className="w-20 h-1 bg-primary-500 mx-auto mb-6" />
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Os princípios que guiam tudo o que fazemos e que definem quem somos enquanto associação e comunidade.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.label}
                {...fadeUp(i * 0.08)}
                className="flex gap-4 p-6 bg-primary-50 rounded-2xl hover:shadow-md transition-shadow"
              >
                <span className="text-3xl flex-shrink-0">{v.icon}</span>
                <div>
                  <h3 className="font-serif font-bold text-neutral-900 mb-1">{v.label}</h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Órgãos Sociais ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <h2 className="text-4xl font-serif font-bold text-neutral-900 mb-3">Órgãos Sociais</h2>
            <div className="w-20 h-1 bg-primary-500 mx-auto mb-4" />
            <p className="text-neutral-500 text-sm">Biénio 2026/2027</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Direção', members: board.direccao, icon: '🏛️' },
              { title: 'Assembleia Geral', members: board.assembleia, icon: '📜' },
              { title: 'Conselho Fiscal', members: board.conselho, icon: '🔍' },
            ].map((organ, i) => (
              <motion.div key={organ.title} {...fadeUp(i * 0.1)}>
                <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-primary-600 to-primary-500 px-6 py-4 flex items-center gap-3">
                    <span className="text-2xl">{organ.icon}</span>
                    <h3 className="text-white font-serif font-bold text-lg">{organ.title}</h3>
                  </div>
                  <div className="divide-y divide-neutral-100">
                    {organ.members.map((m) => (
                      <div key={m.role} className="px-6 py-4 flex items-center justify-between gap-4">
                        <span className="text-neutral-500 text-sm shrink-0">{m.role}</span>
                        <div className="text-right">
                          <span className="text-neutral-900 font-semibold text-sm">{m.name}</span>
                          {m.socio && <span className="block text-neutral-400 text-xs">sócio nº{m.socio}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA — Seja Sócio ───────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-primary-700 to-primary-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeUp()}>
            <h2 className="text-4xl font-serif font-bold text-white mb-4">Seja Sócio d'Os Carapuças</h2>
            <p className="text-white/75 text-lg max-w-xl mx-auto mb-8">
              Faça parte desta família. Junte-se a mais de 150 sócios e contribua para manter viva a cultura e a tradição de Ervedosa.
            </p>
            <a
              href="/contactos"
              className="inline-flex items-center gap-2 bg-accent-400 hover:bg-accent-300 text-neutral-900 font-bold px-8 py-4 rounded-xl transition-colors duration-200 shadow-lg text-lg"
            >
              Contacte-nos
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default SobrePage
