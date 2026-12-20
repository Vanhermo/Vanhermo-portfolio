import { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import Lightbox from './Lightbox'
import appsConectadas from '../assets/google/apps-conectadas.jpg'
import sebastianSalinas from '../assets/google/sebastian-salinas.jpg'
import carmenQuintanilla from '../assets/google/carmen-quintanilla.jpg'
import armandCuevas from '../assets/google/armand-cuevas.jpg'
import descubre from '../assets/google/descubre.jpg'
import encuentroCierre from '../assets/google/encuentro-cierre.jpg'
import programaCompletado from '../assets/google/programa-completado.jpg'

function CertificateGallery({ certificates }) {
  const [expanded, setExpanded] = useState(false)
  const [openIndex, setOpenIndex] = useState(null)
  const panelId = 'session-certificates'

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls={panelId}
        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-sage hover:text-rose-dark border border-charcoal/10 dark:border-charcoal/25 rounded-full px-3.5 py-1.5 transition-colors"
      >
        {expanded ? 'Hide' : 'View'} certificates ({certificates.length})
        <FiChevronDown className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
      </button>

      {expanded && (
        <div id={panelId} className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
          {certificates.map((cert, i) => (
            <button
              key={cert.title}
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group block text-left cursor-zoom-in rounded-xl border border-charcoal/10 dark:border-charcoal/25 bg-cream/60 overflow-hidden hover:border-rose/50 hover:-translate-y-0.5 transition-all duration-200"
              aria-label={`View certificate: ${cert.title}`}
            >
              <img
                src={cert.image}
                alt=""
                loading="lazy"
                className="w-full aspect-[1000/707] object-cover group-hover:opacity-90 transition-opacity"
              />
              <div className="px-2.5 py-2">
                <p className="font-body text-[11px] leading-snug text-charcoal/80 line-clamp-2">
                  {cert.title}
                </p>
                <p className="font-mono text-[10px] text-charcoal/50 mt-0.5">{cert.date}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      <Lightbox
        images={certificates.map((c) => ({ src: c.image, alt: `Certificate — ${c.title}`, caption: `${c.title} · ${c.date}` }))}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndex={setOpenIndex}
      />
    </div>
  )
}

function Leadership() {
  const roles = [
    {
      title: 'Google Student Ambassador 2026',
      org: 'Google — Inaugural cohort, México',
      period: 'Aug – Dec 2026',
      points: [
        'Advanced to the Community Expert tier (520 points) in the first national cohort of Google Student Ambassadors.',
        'Completed the 4-month program and 5+ workshops and mentorship sessions with Googlers on Google Gemini workflows, Connected Apps, and applied generative AI.',
        'Promoted practical AI adoption among Tec de Monterrey students through peer knowledge sharing.',
      ],
      certificates: [
        { title: 'Program completion — first edition (Aug–Dec 2026)', date: 'Dec 2026', image: programaCompletado },
        { title: 'Google Gemini: Apps Conectadas', date: 'Oct 13, 2026', image: appsConectadas },
        { title: 'Googler talk — Sebastian Salinas', date: 'Oct 20, 2026', image: sebastianSalinas },
        { title: 'Googler talk — Carmen Quintanilla', date: 'Oct 26, 2026', image: carmenQuintanilla },
        { title: 'Googler talk — Armand Cuevas', date: 'Nov 13, 2026', image: armandCuevas },
        { title: 'In-person workshop: Descubre lo que puedes hacer', date: 'Nov 26, 2026', image: descubre },
        { title: 'Closing event: Encuentro de Cierre 2026', date: 'Dec 16, 2026', image: encuentroCierre },
      ],
    },
    {
      title: 'Lead Programmer & Team Co-Lead',
      org: 'FIRST Tech Challenge — Teams 23898 & 23897',
      period: 'Aug 2023 – Aug 2024',
      points: [
        'Co-led a ~20-member team (23898) through the CENTERSTAGE season as lead programmer; the team won the Inspire Award at the national championship and finished as the highest-ranked Mexican team at the World Championship.',
        'Led a 5-member team (23897) to the Toluca Regional semifinals as alliance captain, building its autonomous vision and path-following software.',
        'Mentored teammates in Java control-systems programming and debugging.',
      ],
    },
    {
      title: 'Lead Programmer & Team Lead',
      org: 'FIRST Robotics Competition — Team 6606',
      period: 'Aug 2022 – Aug 2024',
      points: [
        'Led a 15-member team in the 2023–24 season; the team earned the Imagery Award at the Hermosillo Regional.',
        'Developed and debugged Java robot control software with PID and feedforward control.',
      ],
    },
    {
      title: 'Robot Inspector & Referee',
      org: 'FIRST Tech Challenge — Volunteer',
      period: 'Dec 2024 · Dec 2025 – Feb 2026',
      points: [
        'Audited teams’ hardware and embedded Java control software against formal compliance checklists, helping teams fix issues under event deadlines.',
        'Refereed live matches, enforcing rules and resolving real-time disputes with senior officials.',
      ],
    },
  ]

  return (
    <section className="px-6 md:px-20 py-24 bg-cream">
      <p className="font-mono text-sage text-xs uppercase tracking-widest mb-3">
        {"// teams & community"}
      </p>
      <h2 className="font-heading text-3xl md:text-4xl font-semibold text-charcoal mb-14">
        Leadership &amp; Community
      </h2>

      <ol className="stagger relative max-w-4xl">
        {/* vertical timeline line */}
        <span
          className="absolute left-[7px] md:left-[187px] top-2 bottom-2 w-px bg-charcoal/15"
          aria-hidden="true"
        />

        {roles.map((role) => (
          <li
            key={role.title + role.org}
            className="relative grid md:grid-cols-[160px_1fr] gap-3 md:gap-14 pl-8 md:pl-0 pb-10 last:pb-0"
          >
            <span
              className="absolute left-0 md:left-[180px] top-2 w-[15px] h-[15px] rounded-full bg-cream border-2 border-rose"
              aria-hidden="true"
            />

            <p className="font-mono text-xs text-charcoal/55 md:text-right md:pt-1.5 leading-relaxed">
              {role.period}
            </p>

            <div className="spotlight bg-surface/60 border border-charcoal/10 dark:border-charcoal/25 rounded-3xl p-7 hover:shadow-lg transition-shadow duration-300">
              <h3 className="font-heading text-xl text-charcoal mb-1">{role.title}</h3>
              <p className="font-body text-rose-dark text-sm mb-4">{role.org}</p>
              <ul className="flex flex-col gap-2">
                {role.points.map((point) => (
                  <li
                    key={point}
                    className="font-body text-sm text-charcoal/70 leading-relaxed pl-4 border-l-2 border-sage/40"
                  >
                    {point}
                  </li>
                ))}
              </ul>

              {role.certificates && <CertificateGallery certificates={role.certificates} />}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Leadership
