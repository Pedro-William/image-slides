import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Share2 } from 'lucide-react'
import Background from './components/Background'
import ImageSlider from './components/ImageSlider'
import { formatPosition, slides } from './data/slides'

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(2)
  const [shareFeedback, setShareFeedback] = useState('')
  const sliderRef = useRef(null)

  const goTo = useCallback((index) => {
    setCurrentIndex((index + slides.length) % slides.length)
  }, [])

  const goToPrevious = useCallback(() => {
    setCurrentIndex((index) => (index - 1 + slides.length) % slides.length)
  }, [])

  const goToNext = useCallback(() => {
    setCurrentIndex((index) => (index + 1) % slides.length)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select')) {
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goToPrevious()
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goToNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToNext, goToPrevious])

  useEffect(() => {
    if (!shareFeedback) return undefined
    const timeout = window.setTimeout(() => setShareFeedback(''), 2400)
    return () => window.clearTimeout(timeout)
  }, [shareFeedback])

  const handleShare = async () => {
    const shareData = {
      title: 'WILD / STORIES',
      text: `Descubra ${slides[currentIndex].title} na galeria WILD / STORIES.`,
      url: window.location.href,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
        return
      }

      await navigator.clipboard.writeText(window.location.href)
      setShareFeedback('Link copiado!')
    } catch (error) {
      if (error?.name !== 'AbortError') {
        setShareFeedback('Não foi possível compartilhar.')
      }
    }
  }

  const handleExplore = () => {
    goToNext()
    sliderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-canvas">
      <Background />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1500px] flex-col px-5 py-6 sm:px-8 lg:px-14 lg:py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <a href="#inicio" className="group flex items-center gap-3" aria-label="WILD STORIES — início">
            <span className="grid size-10 place-items-center rounded-full bg-ink text-cream transition group-hover:rotate-12">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
                <path
                  d="M12 21c-4.4 0-8-3.3-8-7.4 0-5 5.3-9.1 8-11.6 2.7 2.5 8 6.6 8 11.6C20 17.7 16.4 21 12 21Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path d="M12 20V9m0 5 3.5-3.5M12 16 8.5 12.5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
            <span className="text-sm font-bold tracking-[0.3em] uppercase sm:text-base">
              Wild <span className="text-sage">/</span> Stories
            </span>
          </a>

          <div className="flex items-center gap-3 sm:gap-6">
            <p className="hidden text-[0.7rem] font-semibold tracking-[0.22em] text-muted uppercase sm:block">
              Exploração <span className="mx-2 text-sage">—</span>
              <span className="text-ink tabular-nums">
                {formatPosition(currentIndex)} / {formatPosition(slides.length - 1)}
              </span>
            </p>
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-4 py-2.5 text-xs font-semibold tracking-wide transition hover:border-ink hover:bg-white sm:text-sm"
            >
              {shareFeedback === 'Link copiado!' ? (
                <Check className="size-4 text-sage" aria-hidden="true" />
              ) : (
                <Share2 className="size-4" aria-hidden="true" />
              )}
              {shareFeedback || 'Compartilhar'}
            </button>
          </div>
        </header>

        <div
          id="inicio"
          className="grid flex-1 items-center gap-8 py-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-12 lg:py-10"
        >
          <section className="max-w-xl lg:pb-6">
            <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.24em] text-muted uppercase">
              <span className="h-px w-9 bg-sage" />
              Exploração <span className="text-sage">—</span>
              <span className="tabular-nums">
                {formatPosition(currentIndex)} / {formatPosition(slides.length - 1)}
              </span>
            </p>

            <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] tracking-tight text-balance">
              A natureza em
              <br />
              <span className="italic text-sage">cada detalhe.</span>
            </h1>

            <p className="mt-6 hidden max-w-md text-base leading-relaxed text-muted sm:block">
              Descubra espécies extraordinárias em uma experiência visual interativa. Navegue entre
              imagens e conheça curiosidades do mundo animal.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:hidden">
              Explore histórias e curiosidades incríveis sobre a vida selvagem.
            </p>

            <button
              type="button"
              onClick={handleExplore}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-semibold tracking-[0.16em] text-white uppercase transition hover:-translate-y-0.5 hover:bg-ink/90 hover:shadow-xl"
            >
              Explorar
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>

            <p className="mt-10 hidden text-xs tracking-wide text-muted uppercase lg:block">
              Use as setas do teclado ou os controles para navegar
            </p>
          </section>

          <div ref={sliderRef} className="h-[34rem] sm:h-[38rem] lg:h-[min(72vh,44rem)]">
            <ImageSlider
              slides={slides}
              currentIndex={currentIndex}
              onPrevious={goToPrevious}
              onNext={goToNext}
              onSelect={goTo}
            />
          </div>
        </div>

        <footer className="flex items-center justify-between border-t border-ink/10 pt-4 text-[0.65rem] font-semibold tracking-[0.18em] text-muted uppercase">
          <span>Wild / Stories — Galeria interativa</span>
          <span className="hidden sm:inline">React · Tailwind CSS · Vite</span>
        </footer>
      </div>
    </main>
  )
}
