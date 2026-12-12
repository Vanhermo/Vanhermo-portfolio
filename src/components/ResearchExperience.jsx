import researchPhoto from '../assets/research/biomolecular.jpg'
import posterImage from '../assets/research/nextgen-poster.jpg'
import { useState } from 'react'
import { FiMaximize2 } from 'react-icons/fi'
import Lightbox from './Lightbox'

const posterStats = [
  { value: '1,944', label: 'RNA structures from the PDB' },
  { value: '2 – 4,000+', label: 'nucleotides per molecule' },
  { value: 'ν ≈ 0.32–0.36', label: 'Flory exponent (fits)' },
  { value: 'd_f ≈ 2.8–3.1', label: 'fractal dimension' },
]

function ResearchExperience() {
  const [posterOpen, setPosterOpen] = useState(null)
  const research = [
    {
      title: 'Computational Biomolecular Research',
      org: 'Next Gen Scientist Program, Tec de Monterrey',
      role: 'Research Member — Computational/Technical Support',
      period: 'April 2025 – present',
      image: researchPhoto,
      points: [
        'Contributed to an ongoing project modeling RNA and biomolecular interactions through Brownian dynamics simulation.',
        "Studied and debugged an existing C-based simulation to understand the team's computational methodology, then translated selected components to CUDA under the lead researcher's guidance to enable GPU acceleration.",
        'Worked directly with force-calculation components, including bonding, flexibility, torsion, and Watson-Crick interaction terms.',
        'Presented modeling and parallelization progress at the inaugural Next Gen Scientist Conference 2026, recognized by the School of Engineering and Sciences.',
      ],
    },
  ]

  return (
    <section className="px-6 md:px-20 pt-8 pb-24 bg-cream">
      <p className="font-mono text-sage text-xs uppercase tracking-widest mb-3">
        {"// research"}
      </p>
      <h2 className="font-heading text-3xl md:text-4xl font-semibold text-charcoal mb-12">
        Research Experience
      </h2>

      <div className="flex flex-col gap-10">
        {research.map((item) => (
          <div
            key={item.title}
            className="spotlight bg-surface/60 border border-charcoal/10 dark:border-charcoal/25 rounded-3xl p-8"
          >
            <div
              className={`grid gap-6 ${
                item.image ? 'md:grid-cols-[1fr_260px]' : ''
              }`}
            >
              <div>
                <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                  <h3 className="font-heading text-2xl text-charcoal">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs text-charcoal/50">
                    {item.period}
                  </span>
                </div>
                <p className="font-body text-rose-dark text-sm mb-1">
                  {item.org}
                </p>
                <p className="font-body text-charcoal/50 text-sm italic mb-4">
                  {item.role}
                </p>
                <ul className="flex flex-col gap-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="font-body text-charcoal/70 leading-relaxed pl-4 border-l-2 border-sage/40"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {item.image && (
                <img
                  src={item.image}
                  alt={`${item.title} presentation`}
                  className="w-full h-64 md:h-full object-cover rounded-2xl order-first md:order-last"
                />
              )}
            </div>
          </div>
        ))}

        <div className="spotlight bg-surface/60 border border-charcoal/10 dark:border-charcoal/25 rounded-3xl overflow-hidden">
          <div className="grid md:grid-cols-[1fr_320px]">
            <div className="p-8">
              <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1">
                <h3 className="font-heading text-2xl text-charcoal">
                  Fractal Dimension of RNA Molecules
                </h3>
                <span className="font-mono text-xs text-charcoal/50">Tec Science Summit 2026</span>
              </div>
              <p className="font-body text-rose-dark text-sm mb-1">
                Research poster — Next Gen Scientist Program
              </p>
              <p className="font-body text-charcoal/50 text-sm italic mb-4">
                Advisor: Mario Villada Balbuena
              </p>

              <ul className="flex flex-col gap-2 mb-6">
                <li className="font-body text-charcoal/70 leading-relaxed pl-4 border-l-2 border-sage/40">
                  Wrote C code that reduces each nucleotide to its center of mass (coarse-grained model) and computes the radius of gyration for 1,944 RNA structures from the Protein Data Bank.
                </li>
                <li className="font-body text-charcoal/70 leading-relaxed pl-4 border-l-2 border-sage/40">
                  Fit the power law R<sub>g</sub> = aN<sup>ν</sup> to estimate the Flory exponent and the fractal dimension d<sub>f</sub> = 1/ν, finding behavior more complex than classical polymer theory predicts.
                </li>
                <li className="font-body text-charcoal/70 leading-relaxed pl-4 border-l-2 border-sage/40">
                  Showed that small molecules scatter widely while larger ones converge toward d<sub>f</sub> ≈ 3, pointing to secondary and tertiary structure effects.
                </li>
              </ul>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {posterStats.map((stat) => (
                  <div key={stat.label} className="bg-cream/70 border border-charcoal/10 dark:border-charcoal/25 rounded-2xl px-4 py-3">
                    <p className="font-mono text-sm text-rose-dark">{stat.value}</p>
                    <p className="font-body text-[11px] text-charcoal/55 leading-snug mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPosterOpen(0)}
              className="group relative block w-full text-left cursor-zoom-in bg-gradient-to-br from-rose/15 to-sage/15 border-t md:border-t-0 md:border-l border-charcoal/10 dark:border-charcoal/25 p-6"
              aria-label="Open the full research poster"
            >
              <img
                src={posterImage}
                alt="Research poster: Cálculo de la dimensión fractal de biomoléculas"
                loading="lazy"
                className="w-full rounded-lg shadow-xl group-hover:-translate-y-1 transition-transform duration-300"
              />
              <span className="absolute bottom-9 right-9 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-charcoal bg-surface/90 border border-charcoal/10 rounded-full px-3 py-1.5 shadow">
                <FiMaximize2 /> View poster
              </span>
            </button>
            <Lightbox
              images={[{ src: posterImage, alt: 'Research poster: Cálculo de la dimensión fractal de biomoléculas', caption: 'Fractal Dimension of RNA Molecules — Tec Science Summit 2026' }]}
              index={posterOpen}
              onClose={() => setPosterOpen(null)}
              onIndex={setPosterOpen}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ResearchExperience