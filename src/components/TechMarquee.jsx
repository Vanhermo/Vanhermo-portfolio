const ITEMS = [
  'CUDA', 'C / C++', 'Kali Linux', 'Cisco CCNA', 'Swift · UIKit', 'Java',
  'Python', 'TensorFlow', 'MediaPipe', 'RoadRunner', 'Git', 'UTM',
  'Packet Tracer', 'Google Gemini', 'MVVM', 'GPGPU',
]

function Row({ hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <li key={item} className="flex items-center font-mono text-xs md:text-sm uppercase tracking-widest text-charcoal/55 whitespace-nowrap">
          <span className="px-5 md:px-7">{item}</span>
          <span className="text-rose/70" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  )
}

// Endless scrolling strip of tools; pauses on hover.
function TechMarquee() {
  return (
    <section
      className="marquee overflow-hidden border-y border-charcoal/10 dark:border-charcoal/25 bg-surface/40 py-4"
      aria-label="Tools and technologies"
    >
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </section>
  )
}

export default TechMarquee
