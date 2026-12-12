import { useState } from 'react'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import TiltCard from './TiltCard'
import LabDiagram from './LabDiagram'
import naviaScreenshot from '../assets/projects/navia.webp'
import RobotDiagram from './RobotDiagram'
import ftcArchitecture from '../assets/projects/ftc-architecture.webp'
import { FiMaximize2 } from 'react-icons/fi'

function Projects() {
  const [diagramOpen, setDiagramOpen] = useState(null)
  const projects = [
    {
      title: 'Cybersecurity Home Lab',
      subtitle: 'Virtualized security lab — UTM & Kali Linux',
      description:
        'Built and documented an isolated virtualized lab using UTM and Kali Linux for network analysis, vulnerability assessment, and penetration-testing practice. Configured segmented virtual networking to safely simulate and audit security scenarios, with the full setup documented on GitHub.',
      stack: ['Kali Linux', 'UTM', 'Networking', 'Virtualization'],
      status: 'Documented',
      repoUrl: 'https://github.com/Vanhermo/Cybersecurity-lab-setup',
      media: 'lab-diagram',
    },
    {
      title: 'NAVIA',
      subtitle: 'iOS Personal Safety App',
      description:
        'Building an iOS app to support urban mobility safety using Swift, Combine, and an MVVM architecture. Designing real-time geospatial routing with the Mapbox SDK — including geofencing and safety-state logic — plus user-validation and anti-tamper safeguards to protect account integrity.',
      stack: ['Swift', 'Combine', 'MVVM', 'Mapbox SDK'],
      status: 'In Development',
      repoUrl: null,
      media: naviaScreenshot,
      mediaAlt: 'NAVIA map screen showing safety status, flagged street segments and a monitored zone around Tecnológico de Monterrey',
    },
    {
      title: 'Autonomous Robot Control Software',
      subtitle: 'FIRST Tech Challenge — Teams 23897 & 23898',
      description:
        'Trained a custom TensorFlow Lite object-detection model to recognize a game element in real time and trigger an odometry-based autonomous scoring routine. Prototyped and tuned RoadRunner trajectories in MeepMeep and implemented PID and feedforward control for smooth, repeatable mechanism movement. The code is organized as subsystems (drivetrain, arm, claw, drone) behind a shared interface, on top of a RoadRunner mecanum drive with tracking-wheel localization.',
      stack: ['Java', 'TensorFlow Lite', 'RoadRunner', 'PID/FF Control'],
      status: 'Competed 2023–24',
      repoUrl: 'https://github.com/frc6606/ftc-2024',
      media: 'robot-diagram',
      mediaLink: ftcArchitecture,
    },
    {
      title: 'Real-Time LSM Translator',
      subtitle: 'Computer vision for Mexican Sign Language',
      description:
        'Developing a vision-based model for real-time LSM translation using MediaPipe for pose/hand landmark extraction and an LSTM model built with TensorFlow. Built in collaboration with a fellow student.',
      stack: ['Python', 'MediaPipe', 'LSTM', 'TensorFlow'],
      status: 'In Development',
      repoUrl: null,
      collaborator: true,
    },
    {
      title: 'CESVI Web App',
      subtitle: 'Backend Development — School Project',
      description:
        'Built the backend using Laravel — data models, business logic, and server-side functionality for the application.',
      stack: ['Laravel', 'PHP', 'MySQL'],
      status: 'Completed',
      repoUrl: null,
    },
  ]

  return (
    <section id="projects" className="px-6 md:px-20 py-24 bg-cream">
      <p className="font-mono text-sage text-xs uppercase tracking-widest mb-3">
        {"// selected work"}
      </p>
      <h2 className="font-heading text-3xl md:text-4xl font-semibold text-charcoal mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={index * 100}
            className={project.media ? 'md:col-span-2' : ''}
          >
            <TiltCard className="h-full spotlight bg-surface/60 border border-charcoal/10 dark:border-charcoal/25 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className={project.media ? 'grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] h-full' : 'h-full'}>
                <div className="p-8 flex flex-col">
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <h3 className="font-heading text-2xl text-charcoal mb-2">
                      {project.title}
                    </h3>
                    <span className="shrink-0 inline-block font-mono text-[11px] text-sage bg-sage/10 dark:bg-sage/20 px-3 py-1 rounded-full mb-3">
                      {project.status}
                    </span>
                  </div>

                  <p className="font-body text-rose-dark text-sm mb-1">
                    {project.subtitle}
                  </p>

                  {project.collaborator && (
                    <p className="font-body text-xs text-charcoal/50 italic mb-3">
                      Collaborative project
                    </p>
                  )}

                  <p className="font-body text-charcoal/70 leading-relaxed mb-6 mt-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] text-charcoal/60 dark:text-charcoal/80 border border-charcoal/15 dark:border-charcoal/30 px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-6 font-body text-sm font-medium text-rose-dark underline underline-offset-4"
                    >
                      View Code →
                    </a>
                  )}
                </div>

                {project.media && (
                  <div className="relative min-w-0 bg-gradient-to-br from-rose/15 via-cream/40 to-sage/15 border-t md:border-t-0 md:border-l border-charcoal/10 dark:border-charcoal/25 flex items-center justify-center p-6 md:p-8 min-h-[320px]">
                    {project.media === 'robot-diagram' ? (
                      <div className="w-full">
                        <RobotDiagram />
                        <button
                          type="button"
                          onClick={() => setDiagramOpen(0)}
                          className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-charcoal/70 hover:text-rose-dark bg-surface/85 border border-charcoal/10 rounded-full px-3 py-1.5 transition-colors"
                        >
                          <FiMaximize2 /> Full architecture diagram
                        </button>
                        <Lightbox
                          images={[{ src: project.mediaLink, alt: 'Full code architecture diagram of the FTC robot software', caption: 'frc6606/ftc-2024 — code architecture' }]}
                          index={diagramOpen}
                          onClose={() => setDiagramOpen(null)}
                          onIndex={setDiagramOpen}
                        />
                      </div>
                    ) : project.media === 'lab-diagram' ? (
                      <div className="w-full overflow-x-auto">
                        <LabDiagram className="w-full min-w-[560px] md:min-w-0 h-auto" />
                      </div>
                    ) : (
                      <img
                        src={project.media}
                        alt={project.mediaAlt}
                        loading="lazy"
                        className="h-[380px] md:h-[440px] w-auto object-contain rounded-[15%/7.4%] drop-shadow-2xl"
                      />
                    )}
                  </div>
                )}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Projects