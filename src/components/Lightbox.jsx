import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { FiX, FiChevronLeft, FiChevronRight, FiExternalLink } from 'react-icons/fi'

// Full-screen image viewer. `images` is a list of { src, alt, caption };
// `index` is the open image (null = closed). Esc closes, arrows navigate.
function Lightbox({ images, index, onClose, onIndex }) {
  const closeRef = useRef(null)
  const open = index !== null && index !== undefined
  const count = images.length

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKey(e) {
      if (e.key === 'Escape') onClose()
      if (count > 1 && e.key === 'ArrowRight') onIndex((index + 1) % count)
      if (count > 1 && e.key === 'ArrowLeft') onIndex((index - 1 + count) % count)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [open, index, count, onClose, onIndex])

  if (!open) return null
  const image = images[index]

  const navButton =
    'absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl flex items-center justify-center transition-colors'

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption || image.alt}
      onClick={onClose}
    >
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <a
          href={image.src}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-lg flex items-center justify-center transition-colors"
          aria-label="Open image in a new tab"
        >
          <FiExternalLink />
        </a>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-xl flex items-center justify-center transition-colors"
          aria-label="Close"
        >
          <FiX />
        </button>
      </div>

      <img
        src={image.src}
        alt={image.alt}
        onClick={(e) => e.stopPropagation()}
        className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl bg-white"
      />

      {(image.caption || count > 1) && (
        <p
          className="mt-4 font-mono text-xs text-white/75 text-center"
          onClick={(e) => e.stopPropagation()}
        >
          {image.caption}
          {count > 1 && <span className="text-white/45"> · {index + 1} / {count}</span>}
        </p>
      )}

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + count) % count) }}
            className={`${navButton} left-3 md:left-6`}
            aria-label="Previous image"
          >
            <FiChevronLeft />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % count) }}
            className={`${navButton} right-3 md:right-6`}
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>
        </>
      )}
    </div>,
    document.body,
  )
}

export default Lightbox
