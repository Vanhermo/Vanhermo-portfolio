import { FiMonitor, FiServer, FiTerminal, FiTarget } from 'react-icons/fi'

// Network diagram of the virtualized cybersecurity lab (UTM + Kali Linux).
// Colors come from the theme tokens, so it follows light/dark mode.
// `compact` drops the per-machine details for small previews.
function LabDiagram({ compact = false, className = '' }) {
  const t = compact
    ? { title: 26, sub: 17, pad: 0 }
    : { title: 19, sub: 14, pad: 1 }

  const node = 'fill-surface stroke-charcoal/15'
  const line = 'stroke-charcoal/25'
  const detail = 'fill-charcoal/60 font-mono'

  return (
    <svg
      viewBox="0 0 760 470"
      role="img"
      aria-label="Lab network: macOS host running UTM with a shared virtual network 10.0.0.0/24 (gateway 10.0.0.1), connecting a Kali Linux attacking machine at 10.0.0.2 and future target VMs in 10.0.0.3–99."
      className={className}
    >
      <defs>
        <pattern id="lab-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.2" className="fill-charcoal/10" />
        </pattern>
      </defs>
      <rect width="760" height="470" fill="url(#lab-dots)" />

      {/* connectors */}
      <g className={line} strokeWidth="2" fill="none">
        <path d="M380 112 V 168" strokeDasharray="5 5" />
        <path d="M380 244 V 282 H 190 V 318" />
        <path d="M380 282 H 570 V 318" strokeDasharray="5 5" />
      </g>
      <circle cx="380" cy="282" r="5" className="fill-rose" />

      {/* host */}
      <rect x="140" y="18" width="480" height="94" rx="20" className={node} strokeWidth="1.5" />
      <rect x="160" y="38" width="44" height="44" rx="12" className="fill-rose/15" />
      <FiMonitor x="171" y="49" size="22" className="text-rose-dark" />
      <text x="220" y={compact ? 70 : 56} fontSize={t.title} className="fill-charcoal font-heading">
        Host Machine
      </text>
      {!compact && (
        <>
          <text x="220" y="76" fontSize={t.sub} className={detail}>macOS · Apple Silicon M4 Pro</text>
          <text x="220" y="97" fontSize="12.5" className="fill-sage font-mono">
            ~/Downloads ⇄ SPICE WebDAV (shared folder)
          </text>
        </>
      )}

      {/* virtual network */}
      <rect x="210" y="168" width="340" height="76" rx="38" className="fill-rose/10 stroke-rose" strokeWidth="1.5" />
      <FiServer x="238" y="194" size="22" className="text-rose-dark" />
      <text x={compact ? 274 : 272} y={compact ? 215 : 201} fontSize={compact ? 22 : 18} className="fill-charcoal font-heading">
        UTM Shared Network
      </text>
      {!compact && (
        <text x="272" y="222" fontSize={t.sub} className={detail}>10.0.0.0/24 · gateway 10.0.0.1</text>
      )}

      {/* attacker */}
      <rect x="30" y="318" width="320" height="134" rx="20" className={node} strokeWidth="1.5" />
      <rect x="50" y="338" width="40" height="40" rx="11" className="fill-charcoal/90" />
      <FiTerminal x="60" y="348" size="20" className="text-sage" />
      <text x="104" y={compact ? 370 : 356} fontSize={t.title} className="fill-charcoal font-heading">
        Kali Linux ARM64
      </text>
      {!compact && (
        <>
          <text x="104" y="374" fontSize="11" letterSpacing="1.5" className="fill-rose-dark font-mono">ATTACKING MACHINE</text>
          <text x="50" y="404" fontSize={t.sub} className={detail}>IP       10.0.0.2/24</text>
          <text x="50" y="422" fontSize={t.sub} className={detail}>Gateway  10.0.0.1</text>
          <text x="50" y="440" fontSize={t.sub} className={detail}>DNS      1.1.1.1 · 8.8.8.8</text>
        </>
      )}

      {/* targets */}
      <rect x="410" y="318" width="320" height="134" rx="20" className="fill-surface/50 stroke-charcoal/30" strokeWidth="1.5" strokeDasharray="7 6" />
      <rect x="430" y="338" width="40" height="40" rx="11" className="fill-sage/20" />
      <FiTarget x="440" y="348" size="20" className="text-sage" />
      <text x="484" y={compact ? 370 : 356} fontSize={t.title} className="fill-charcoal font-heading">
        Target VMs
      </text>
      {!compact && (
        <>
          <text x="484" y="374" fontSize="11" letterSpacing="1.5" className="fill-sage font-mono">PLANNED</text>
          <text x="430" y="404" fontSize={t.sub} className={detail}>Windows · Metasploitable</text>
          <text x="430" y="422" fontSize={t.sub} className={detail}>Range    10.0.0.3 – .99</text>
          <text x="430" y="440" fontSize={t.sub} className={detail}>Gateway  10.0.0.1</text>
        </>
      )}
    </svg>
  )
}

export default LabDiagram
