import { FiArrowDown } from 'react-icons/fi'

// Simplified, layered view of the FTC CENTERSTAGE robot code architecture.
// Built with HTML so it reflows on small screens and follows light/dark mode.
const layers = [
  {
    name: 'Robot Controller App',
    tone: 'border-charcoal/15 bg-surface/80',
    label: 'text-charcoal/50',
    nodes: ['FtcRobotControllerActivity', 'OpMode Registration'],
  },
  {
    edge: 'registers OpModes',
    name: 'Team OpModes',
    tone: 'border-rose/40 bg-rose/10',
    label: 'text-rose-dark',
    nodes: ['TeleOp', 'Autonomous (BlueAutos)', 'Feedforward Tuner'],
  },
  {
    edge: 'commands subsystems',
    name: 'Robot Subsystems',
    tone: 'border-sage/50 bg-sage/10',
    label: 'text-sage',
    nodes: ['Drivetrain', 'Arm', 'Claw', 'Drone', 'Subsystem Manager'],
    note: 'all implement Subsystem interface',
  },
  {
    edge: 'runs trajectories',
    name: 'RoadRunner Drive',
    tone: 'border-rose/40 bg-rose/10',
    label: 'text-rose-dark',
    nodes: ['Mecanum Drive', 'Tracking-Wheel Localizer', 'Trajectory Builder', 'Sequence Runner'],
  },
  {
    edge: 'controls motors',
    name: 'Robot Hardware',
    tone: 'border-charcoal/15 bg-surface/80',
    label: 'text-charcoal/50',
    nodes: ['Motors', 'Encoders', 'Lynx Hubs'],
  },
]

function RobotDiagram({ className = '' }) {
  return (
    <div
      className={`w-full font-mono ${className}`}
      role="img"
      aria-label="Robot code architecture: the Robot Controller app registers team OpModes (TeleOp, Autonomous, tuning), which command subsystems (drivetrain, arm, claw, drone) that run RoadRunner trajectories on a mecanum drive with tracking-wheel localization, which controls the robot hardware."
    >
      {layers.map((layer) => (
        <div key={layer.name}>
          {layer.edge && (
            <div className="flex items-center justify-center gap-2 py-1.5 text-[10px] text-charcoal/50">
              <FiArrowDown className="text-rose" />
              {layer.edge}
            </div>
          )}
          <div className={`rounded-2xl border ${layer.tone} px-4 py-3`}>
            <p className={`text-[10px] uppercase tracking-widest mb-2 ${layer.label}`}>
              {layer.name}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {layer.nodes.map((node) => (
                <span
                  key={node}
                  className="text-[11px] text-charcoal/80 bg-surface border border-charcoal/10 dark:border-charcoal/25 rounded-lg px-2 py-1 shadow-sm"
                >
                  {node}
                </span>
              ))}
            </div>
            {layer.note && (
              <p className="text-[10px] text-charcoal/45 mt-2">↳ {layer.note}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default RobotDiagram
