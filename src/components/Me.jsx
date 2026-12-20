import Vanhermo from '../assets/googleEmbajador.JPG'
import resumeFile from '../assets/Claudia_Hermosillo_Diaz_Resume.pdf'
import { FiCpu, FiAward, FiDownload } from 'react-icons/fi'
import Typewriter from './Typewriter'


function Me({ goTo }) {
  return (
    <section className="relative overflow-hidden min-h-[75vh] flex items-center px-6 md:px-20 pt-28 pb-12 bg-cream">
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="aurora-a absolute -top-24 right-[-10%] w-[560px] h-[560px] rounded-full bg-rose/25 blur-3xl" />
        <div className="aurora-b absolute bottom-[-20%] right-[18%] w-[440px] h-[440px] rounded-full bg-sage/20 blur-3xl" />
        <div className="aurora-a absolute top-[30%] left-[-12%] w-[380px] h-[380px] rounded-full bg-rose/10 blur-3xl [animation-delay:-9s]" />
      </div>
      <div className="dot-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="relative grid md:grid-cols-2 gap-12 items-center w-full max-w-6xl mx-auto">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-charcoal/70 bg-surface/70 border border-charcoal/10 dark:border-charcoal/25 rounded-full pl-3 pr-4 py-1.5 mb-6">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-sage opacity-70 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-sage" />
            </span>
            Open to 2027 internships
          </span>

          <Typewriter
            text="Software Engineering · Cybersecurity · GPU Computing"
            className="font-mono text-sage text-xs md:text-sm uppercase tracking-widest mb-4"
          />

          <h1 className="font-heading text-4xl md:text-5xl font-semibold leading-tight text-rose-dark">
            Claudia Vanessa
            <br />
            Hermosillo Diaz
          </h1>

          <p className="font-body text-charcoal/70 text-lg md:text-xl mt-6 max-w-xl leading-relaxed">
            From accelerating RNA simulations on GPUs with CUDA to building isolated
            Kali Linux security labs, I build and secure systems where low-level
            performance meets real-world impact. Computer Science student at
            Tecnológico de Monterrey (Class of 2028), Cisco CCNA-trained, and a
            2026 Google Student Ambassador.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              onClick={() => goTo('projects')}
              className="bg-rose text-cream px-6 py-3 rounded-full font-body font-medium hover:bg-rose-dark transition-colors text-center"
            >
              View Projects
            </button>
            <button
              onClick={() => goTo('contact')}
              className="border border-charcoal/20 text-charcoal px-6 py-3 rounded-full font-body font-medium hover:bg-charcoal/5 transition-colors text-center"
            >
              Get in Touch
            </button>
            <a
              href={resumeFile}
              download="Claudia_Hermosillo_Diaz_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 border border-charcoal/20 text-charcoal px-6 py-3 rounded-full font-body font-medium hover:bg-charcoal/5 transition-colors text-center"
            >
              <FiDownload /> Resume
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative w-80 h-80 md:w-[420px] md:h-[420px]">
            <div className="absolute inset-0 bg-rose/20 rounded-[40%_60%_60%_40%/60%_30%_70%_40%]" />
            <img
              src={Vanhermo}
              alt="Claudia Vanessa Hermosillo Diaz"
              className="relative w-full h-full object-cover rounded-[40%_60%_60%_40%/60%_30%_70%_40%] border-4 border-white shadow-xl"
            />

            <div className="absolute -left-4 md:-left-10 bottom-10 flex items-center gap-3 bg-surface/90 backdrop-blur-md border border-charcoal/10 dark:border-charcoal/25 rounded-2xl px-4 py-3 shadow-lg">
              <div className="w-9 h-9 rounded-xl bg-rose/10 dark:bg-rose/20 flex items-center justify-center">
                <FiCpu className="text-rose-dark" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-charcoal/50">Now</p>
                <p className="font-body text-xs font-medium text-charcoal">CUDA research · Next Gen Scientist</p>
              </div>
            </div>

            <div className="absolute -right-2 md:-right-4 top-8 flex items-center gap-2 bg-surface/90 backdrop-blur-md border border-charcoal/10 dark:border-charcoal/25 rounded-2xl px-3 py-2 shadow-lg">
              <FiAward className="text-rose-dark" />
              <p className="font-body text-xs font-medium text-charcoal">Google Student Ambassador 2026</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Me