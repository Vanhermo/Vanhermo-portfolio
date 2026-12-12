import { useState, useEffect } from 'react'
import Nav from './components/Nav'
import Me from './components/Me'
import Highlights from './components/Highlights'
import FeaturedWork from './components/FeaturedWork'
import Leadership from './components/Leadership'
import ResearchInterests from './components/ResearchInterests'
import ResearchExperience from './components/ResearchExperience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import BeyondTech from './components/BeyondTech'
import Contact from './components/Contact'
import ThemeToggle from './components/ThemeToggle'
import Reveal from './components/Reveal'
import Footer from './components/Footer'

const PAGES = ['home', 'research', 'projects', 'leadership', 'skills', 'beyond', 'contact']

const BASE_TITLE = 'Claudia Vanessa Hermosillo Diaz — Software Engineering & Cybersecurity'
const PAGE_TITLES = {
  research: 'Research',
  projects: 'Projects',
  leadership: 'Leadership & Community',
  skills: 'Skills & Certifications',
  beyond: 'Beyond Tech',
  contact: 'Contact',
}

// Each page lives at its own URL (#/projects, #/skills, …) so links can be
// shared, the back button works, and a refresh stays on the same page.
function pageFromHash() {
  const page = window.location.hash.replace(/^#\/?/, '')
  return PAGES.includes(page) ? page : 'home'
}

function App() {
  const [activePage, setActivePage] = useState(pageFromHash)

  useEffect(() => {
    function onHashChange() {
      setActivePage(pageFromHash())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title = PAGE_TITLES[activePage]
      ? `${PAGE_TITLES[activePage]} — Vanessa Hermosillo`
      : BASE_TITLE
  }, [activePage])

  function goTo(page) {
    if (page === activePage) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.location.hash = page === 'home' ? '' : `/${page}`
  }

  return (
    <main className="bg-cream min-h-screen">
      <ThemeToggle />
      <Nav activePage={activePage} setActivePage={goTo} />

      {activePage === 'home' && (
        <>
          <Me goTo={goTo} />
          <Highlights />
          <Reveal><FeaturedWork goTo={goTo} /></Reveal>
        </>
      )}

      {activePage === 'research' && (
        <>
          <Reveal><ResearchInterests /></Reveal>
          <Reveal><ResearchExperience /></Reveal>
        </>
      )}

      {activePage === 'projects' && (
        <Reveal><Projects /></Reveal>
      )}

      {activePage === 'leadership' && (
        <Reveal><Leadership /></Reveal>
      )}

      {activePage === 'skills' && (
        <Reveal><Skills /></Reveal>
      )}

      {activePage === 'beyond' && (
        <Reveal><BeyondTech /></Reveal>
      )}

      {activePage === 'contact' && (
        <Reveal><Contact /></Reveal>
      )}

      <Footer />
    </main>
  )
}

export default App
