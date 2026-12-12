import { useEffect, useState } from 'react'

// Types `text` out letter by letter behind a terminal prompt, then leaves a
// blinking caret. The full text is laid out invisibly so nothing shifts while
// typing, and screen readers get the whole line at once.
function Typewriter({ text, speed = 38, startDelay = 450, className = '' }) {
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [count, setCount] = useState(reduceMotion ? text.length : 0)

  useEffect(() => {
    if (reduceMotion) return
    let i = 0
    let timer = setTimeout(function tick() {
      i += 1
      setCount(i)
      if (i < text.length) timer = setTimeout(tick, speed)
    }, startDelay)
    return () => clearTimeout(timer)
  }, [text, speed, startDelay, reduceMotion])

  return (
    <p className={className} aria-label={text}>
      <span aria-hidden="true" className="relative inline-block">
        <span className="invisible">&gt; {text}</span>
        <span className="absolute inset-0">
          <span className="text-rose-dark">&gt;</span> {text.slice(0, count)}
          <span className="caret inline-block w-[0.55em] h-[1.05em] -mb-[0.18em] ml-0.5 bg-sage/80" />
        </span>
      </span>
    </p>
  )
}

export default Typewriter
