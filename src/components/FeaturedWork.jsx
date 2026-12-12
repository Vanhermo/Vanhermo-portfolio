import { FiArrowUpRight, FiArrowRight } from 'react-icons/fi'
import LabDiagram from './LabDiagram'
import naviaScreenshot from '../assets/projects/navia.webp'
import posterImage from '../assets/research/nextgen-poster.jpg'

function FeaturedWork({ goTo }) {
  const work = [
    {
      visual: <LabDiagram compact className="w-full h-full px-4 pt-11 pb-3" />,
      kind: 'Cybersecurity',
      title: 'Cybersecurity Home Lab',
      summary:
        'Isolated, segmented virtual network on UTM + Kali Linux for network analysis and pentesting practice — fully documented.',
      tags: ['Kali Linux', 'Networking', 'UTM'],
      cta: { label: 'View on GitHub', href: 'https://github.com/Vanhermo/Cybersecurity-lab-setup' },
      tint: 'from-sage/25 to-sage/5',
    },
    {
      visual: (
        <img src={posterImage} alt="Next Gen Scientist research poster" loading="lazy" className="w-full h-full object-cover object-top" />
      ),
      kind: 'GPU Research',
      title: 'RNA Structure & GPU Simulation',
      summary:
        'Fractal-dimension analysis of 1,944 RNA structures in C, and porting Brownian dynamics force terms to CUDA. Presented at Next Gen Scientist 2026.',
      tags: ['C', 'CUDA', 'GPGPU'],
      cta: { label: 'Read the research', page: 'research' },
      tint: 'from-rose/25 to-rose/5',
    },
    {
      visual: (
        <img src={naviaScreenshot} alt="NAVIA app map screen" loading="lazy" className="absolute left-1/2 -translate-x-1/2 top-5 w-40 rounded-[15%/7.4%] drop-shadow-xl group-hover:-translate-y-1 transition-transform duration-500" />
      ),
      kind: 'iOS App',
      title: 'NAVIA',
      summary:
        'Personal-safety iOS app with real-time geospatial routing, geofencing and anti-tamper safeguards, built on MVVM + Combine.',
      tags: ['Swift', 'Combine', 'Mapbox'],
      cta: { label: 'See all projects', page: 'projects' },
      tint: 'from-charcoal/10 to-charcoal/0',
    },
  ]

  return (
    <section className="px-6 md:px-20 pb-24 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-sage text-xs uppercase tracking-widest mb-3">
              {'// featured work'}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-charcoal">
              Things I&apos;ve built
            </h2>
          </div>
          <button
            onClick={() => goTo('projects')}
            className="group inline-flex items-center gap-2 font-body text-sm text-rose-dark hover:gap-3 transition-all"
          >
            All projects <FiArrowRight />
          </button>
        </div>

        <div className="stagger grid md:grid-cols-3 gap-6">
          {work.map(({ visual, kind, title, summary, tags, cta, tint }) => {
            const ctaContent = (
              <>
                {cta.label}
                {cta.href ? <FiArrowUpRight /> : <FiArrowRight />}
              </>
            )
            const ctaClass =
              'mt-auto inline-flex items-center gap-1.5 font-body text-sm font-medium text-rose-dark group-hover:gap-2.5 transition-all'

            return (
              <article
                key={title}
                className="group flex flex-col spotlight bg-surface/60 border border-charcoal/10 dark:border-charcoal/25 rounded-3xl overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${tint} border-b border-charcoal/10 dark:border-charcoal/25`}>
                  {visual}
                  <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest text-charcoal/70 bg-surface/85 backdrop-blur-sm border border-charcoal/10 rounded-full px-2.5 py-1">
                    {kind}
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-8 pt-6">
                  <h3 className="font-heading text-xl text-charcoal mb-2">{title}</h3>
                  <p className="font-body text-sm text-charcoal/70 leading-relaxed mb-5">
                    {summary}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-charcoal/60 dark:text-charcoal/80 border border-charcoal/15 dark:border-charcoal/30 px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {cta.href ? (
                    <a href={cta.href} target="_blank" rel="noopener noreferrer" className={ctaClass}>
                      {ctaContent}
                    </a>
                  ) : (
                    <button onClick={() => goTo(cta.page)} className={`${ctaClass} self-start`}>
                      {ctaContent}
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturedWork
