import {
  FiShield,
  FiCode,
  FiCpu,
  FiSmartphone,
  FiEye,
  FiSettings,
  FiExternalLink,
  FiFlag,
  FiCoffee,
  FiClock,
} from 'react-icons/fi'
import {
  SiOpenjdk,
  SiPython,
  SiC,
  SiCplusplus,
  SiNvidia,
  SiSwift,
  SiMysql,
  SiJavascript,
  SiCisco,
  SiGoogle,
} from 'react-icons/si'
import communityExpertBadge from '../assets/google-community-expert.png'

const skillGroups = [
  {
    icon: FiShield,
    category: 'Cybersecurity & Networking',
    items: [
      'Networking (TCP/IP, OSI)',
      'IPv4/IPv6 & Subnetting',
      'Routing & Switching',
      'VLANs, Wireless LANs & Access Security',
      'Linux & Kali Linux',
      'Threat Detection',
      'Network Vulnerabilities',
      'Web & Mobile Security',
      'CTF (Capture the Flag)',
    ],
  },
  {
    icon: FiCode,
    category: 'Languages',
    items: [
      { name: 'Java', icon: SiOpenjdk },
      { name: 'Python', icon: SiPython },
      { name: 'C', icon: SiC },
      { name: 'C++', icon: SiCplusplus },
      { name: 'CUDA', icon: SiNvidia },
      { name: 'Swift', icon: SiSwift },
      { name: 'SQL', icon: SiMysql },
      { name: 'JavaScript', icon: SiJavascript },
    ],
  },
  {
    icon: FiCpu,
    category: 'Systems, GPU & Tools',
    items: [
      'GPU Computing (CUDA)',
      'GPGPU Parallelization',
      'Brownian Dynamics',
      'Linux (Ubuntu)',
      'UTM Virtualization',
      'Git & GitHub',
      'Xcode',
    ],
  },
  {
    icon: FiSmartphone,
    category: 'Software Engineering & iOS',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'MVVM',
      'UIKit',
      'Combine',
      'Mapbox SDK',
      'Core Location',
      'REST APIs',
      'Laravel',
    ],
  },
  {
    icon: FiEye,
    category: 'AI & Computer Vision',
    items: ['Google Gemini', 'TensorFlow / TF Lite', 'MediaPipe', 'LSTM', 'Object Detection'],
  },
  {
    icon: FiSettings,
    category: 'Robotics & Controls',
    items: ['PID / Feedforward Control', 'RoadRunner', 'MeepMeep', 'Odometry Path Planning'],
  },
]

const earned = [
  {
    name: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    date: 'Jun 2026',
    badgeImage:
      'https://images.credly.com/images/70d71df5-f3dc-4380-9b9d-f22513a70417/linkedin_thumb_CCNAITN__1_.png',
    verifyUrl: 'https://www.credly.com/badges/33f48604-3015-4195-88c4-f232a070089c/public_url',
  },
  {
    name: 'CCNA: Switching, Routing & Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'Dec 2026',
    badgeImage:
      'https://images.credly.com/images/f4ccdba9-dd65-4349-baad-8f05df116443/linkedin_thumb_CCNASRWE__1_.png',
    verifyUrl: 'https://www.credly.com/badges/fbce6265-7154-4f5b-bf5c-18aa11c4e838/public_url',
  },
  {
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'Jul 2026',
    badgeImage:
      'https://images.credly.com/images/af8c6b4e-fc31-47c4-8dcb-eb7a2065dc5b/linkedin_thumb_I2CS__1_.png',
    verifyUrl: 'https://www.credly.com/badges/765f3596-47ea-417a-a3dc-46f4602883f0/public_url',
  },
  {
    name: 'Digital Safety and Security Awareness',
    issuer: 'Cisco Networking Academy',
    date: 'Dec 2026',
    badgeImage:
      'https://images.credly.com/images/92d90000-9c96-4dbd-a37d-8c47bf338bca/linkedin_thumb_blob',
    verifyUrl: 'https://www.credly.com/badges/3dbcacf5-f823-40c1-a511-cb6cedde44e9/public_url',
  },
  {
    name: 'English for IT',
    issuer: 'Cisco Networking Academy',
    date: 'Dec 2026',
    badgeImage:
      'https://images.credly.com/images/9001b50e-796a-49f2-9717-98d0eb206773/linkedin_thumb_blob',
    modules: [
      { name: 'People & Quantities', verifyUrl: 'https://www.credly.com/badges/0b6cf8bb-5523-4f15-a376-25c3f8341281/public_url' },
      { name: 'Advice & Time', verifyUrl: 'https://www.credly.com/badges/bfffd3be-f7b7-4502-b033-681e377db47d/public_url' },
      { name: 'Describing & Comparing', verifyUrl: 'https://www.credly.com/badges/d668ec68-9149-429a-8728-0b8763f9485b/public_url' },
      { name: 'Needs & Responsibilities', verifyUrl: 'https://www.credly.com/badges/b778d5c8-370b-4e08-91c1-d4acb538a2a4/public_url' },
    ],
  },
  {
    name: 'Yes SheHacks CTF',
    issuer: 'Black Byt3 / SheHacks',
    date: 'Nov 2026',
    icon: FiFlag,
  },
  {
    name: 'Community Expert Badge (520 pts)',
    issuer: 'Google Student Ambassadors 2026',
    date: 'Oct 2026',
    badgeImage: communityExpertBadge,
  },
  {
    name: 'init.g(mexico) — Web & Mobile Security',
    issuer: 'Google',
    date: 'Oct 2025',
    icon: SiGoogle,
  },
  {
    name: 'Java Fundamentals & Java Programming',
    issuer: 'Oracle Academy',
    date: 'Dec 2025',
    icon: FiCoffee,
  },
]

const inProgress = [
  'Cybersecurity Fundamentals',
  'Ethical Hacker',
]

function Skills() {
  return (
    <section className="px-6 md:px-20 py-24 bg-cream">
      <p className="font-mono text-sage text-xs uppercase tracking-widest mb-3">
        {'// what I work with'}
      </p>
      <h2 className="font-heading text-3xl md:text-4xl font-semibold text-charcoal mb-12">
        Skills
      </h2>

      <div className="stagger grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
        {skillGroups.map(({ icon: Icon, category, items }) => (
          <div
            key={category}
            className="spotlight bg-surface/60 border border-charcoal/10 dark:border-charcoal/25 rounded-3xl p-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-rose/10 dark:bg-rose/20 flex items-center justify-center">
                <Icon className="text-rose-dark text-lg" />
              </div>
              <h3 className="font-heading text-lg text-charcoal">{category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => {
                const name = typeof item === 'string' ? item : item.name
                const ItemIcon = typeof item === 'string' ? null : item.icon
                return (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-charcoal/70 dark:text-charcoal/90 bg-cream/70 border border-charcoal/10 dark:border-charcoal/25 px-3 py-1.5 rounded-full"
                  >
                    {ItemIcon && <ItemIcon className="text-rose-dark" />}
                    {name}
                  </span>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="font-mono text-sage text-xs uppercase tracking-widest mb-3">
        {'// verified credentials'}
      </p>
      <h2 className="font-heading text-3xl md:text-4xl font-semibold text-charcoal mb-12">
        Certifications
      </h2>

      <div className="stagger grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {earned.map((cert) => {
          const Wrapper = cert.verifyUrl ? 'a' : 'div'
          const linkProps = cert.verifyUrl
            ? { href: cert.verifyUrl, target: '_blank', rel: 'noopener noreferrer' }
            : {}
          const Icon = cert.icon ?? SiCisco
          return (
            <Wrapper
              key={cert.name}
              {...linkProps}
              className={`group flex items-center gap-5 spotlight bg-surface/60 border border-charcoal/10 dark:border-charcoal/25 rounded-3xl p-6 transition-all duration-300 ${
                cert.verifyUrl ? 'hover:-translate-y-1 hover:shadow-lg' : ''
              }`}
            >
              {cert.badgeImage ? (
                <img
                  src={cert.badgeImage}
                  alt={`${cert.name} badge`}
                  className="w-16 h-16 object-contain shrink-0"
                />
              ) : (
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-rose/10 dark:bg-rose/20 flex items-center justify-center">
                  <Icon className="text-2xl text-rose-dark" />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-body text-sm font-medium text-charcoal leading-snug">
                  {cert.name}
                </p>
                <p className="font-body text-xs text-charcoal/55 mt-1">{cert.issuer}</p>
                {cert.modules && (
                  <ul className="flex flex-wrap gap-1.5 mt-2">
                    {cert.modules.map((m) => (
                      <li key={m.name}>
                        <a
                          href={m.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify English for IT: ${m.name}`}
                          className="inline-flex items-center gap-1 font-body text-[11px] text-charcoal/70 border border-charcoal/15 dark:border-charcoal/30 px-2 py-0.5 rounded-full hover:border-sage hover:text-sage transition-colors"
                        >
                          {m.name} <FiExternalLink className="text-[9px]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="font-mono text-[11px] text-sage mt-2 flex items-center gap-1.5">
                  {cert.date}
                  {cert.modules && (
                    <>
                      <span className="text-charcoal/30">·</span>
                      {cert.modules.length} modules
                    </>
                  )}
                  {cert.verifyUrl && (
                    <>
                      <span className="text-charcoal/30">·</span>
                      verify <FiExternalLink className="group-hover:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </p>
              </div>
            </Wrapper>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-charcoal/50">
          <FiClock /> In progress
        </span>
        {inProgress.map((name) => (
          <span
            key={name}
            className="font-body text-xs text-charcoal/70 border border-dashed border-charcoal/25 px-3 py-1.5 rounded-full"
          >
            Cisco — {name}
          </span>
        ))}
      </div>
    </section>
  )
}

export default Skills
