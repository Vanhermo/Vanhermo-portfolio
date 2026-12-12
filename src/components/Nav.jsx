import { useState, useEffect } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

function Nav({ activePage, setActivePage }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const pages = [
    { id: 'home', label: 'Home' },
    { id: 'research', label: 'Research' },
    { id: 'projects', label: 'Projects' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'skills', label: 'Skills' },
    { id: 'beyond', label: 'Beyond Tech' },
    { id: 'contact', label: 'Contact' },
  ]

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  function selectPage(id) {
    setMenuOpen(false)
    setActivePage(id)
  }

  return (
    <>
      {/* Desktop */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-40 bg-surface/80 backdrop-blur-md border border-charcoal/10 rounded-full px-6 py-3 shadow-sm hidden md:flex gap-6">
        {pages.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActivePage(id)}
            className={`font-body text-sm whitespace-nowrap transition-colors ${
              activePage === id
                ? 'text-rose-dark font-medium'
                : 'text-charcoal/60 hover:text-charcoal'
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Mobile */}
      <div className="md:hidden">
        <button
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="fixed top-6 left-6 z-50 bg-surface/80 backdrop-blur-md border border-charcoal/15 rounded-full p-3 shadow-sm"
        >
          {menuOpen ? (
            <FiX className="text-charcoal text-lg" />
          ) : (
            <FiMenu className="text-charcoal text-lg" />
          )}
        </button>

        {menuOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-charcoal/10 backdrop-blur-[2px]"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <nav
              id="mobile-menu"
              className="fixed top-20 left-6 right-6 z-50 bg-surface/95 backdrop-blur-md border border-charcoal/10 dark:border-charcoal/25 rounded-3xl p-3 shadow-lg flex flex-col"
            >
              {pages.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => selectPage(id)}
                  aria-current={activePage === id ? 'page' : undefined}
                  className={`font-body text-base text-left px-4 py-3 rounded-2xl transition-colors ${
                    activePage === id
                      ? 'text-rose-dark font-medium bg-rose/10'
                      : 'text-charcoal/70 hover:bg-charcoal/5'
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
          </>
        )}
      </div>
    </>
  )
}

export default Nav
