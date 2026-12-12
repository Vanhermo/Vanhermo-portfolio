import { FiAward, FiStar, FiUsers, FiFeather, FiBookOpen } from 'react-icons/fi'

function Highlights() {
  const stats = [
    { icon: FiAward, value: 'Inspire Award', label: 'FTC National Championship — top Mexican team at Worlds' },
    { icon: FiStar, value: 'Community Expert', label: 'Google Student Ambassador 2026, 1st generation México' },
    { icon: FiUsers, value: '320+', label: 'Dandelions mentored — ILO, EGS 6th Gen' },
    { icon: FiFeather, value: 'Silver Dandelion', label: 'EGS Leadership, top 20% of generation' },
    { icon: FiBookOpen, value: '60+', label: 'Students mentored in STEM outreach' },
  ]

  return (
    <section className="px-6 md:px-20 py-16 bg-cream">
      <div className="stagger grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
        {stats.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="last:col-span-2 md:last:col-span-1 spotlight bg-surface/60 border border-charcoal/10 dark:border-charcoal/25 rounded-2xl p-5 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
          >
            <Icon className="text-rose-dark text-lg mb-3" />
            <p className="font-heading text-lg md:text-xl text-charcoal mb-1 leading-tight">
              {value}
            </p>
            <p className="font-body text-xs text-charcoal/60 leading-snug">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Highlights
