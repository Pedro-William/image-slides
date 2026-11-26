import { Sparkles } from 'lucide-react'
import SliderControls from './SliderControls'
import { formatPosition } from '../data/slides'

export default function ImageSlider({ slides, currentIndex, onPrevious, onNext, onSelect }) {
  const slide = slides[currentIndex]

  return (
    <section
      className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-lilac p-4 shadow-[0_30px_80px_-45px_rgba(96,57,173,0.65)] sm:rounded-[2.5rem] sm:p-6"
      aria-roledescription="carrossel"
      aria-label="Galeria WILD / STORIES"
    >
      <div className="flex items-center justify-between gap-3 px-1 pb-4">
        <span className="rounded-full bg-white/70 px-3.5 py-1.5 text-[0.6rem] font-bold tracking-[0.18em] text-ink/75 uppercase sm:text-[0.7rem]">
          Em destaque / {slide.label}
        </span>
        <span className="text-[0.65rem] font-semibold tracking-[0.16em] text-ink/50 tabular-nums sm:text-xs">
          {formatPosition(currentIndex)} — {formatPosition(slides.length - 1)}
        </span>
      </div>

      <div key={slide.id} className="animate-slide-in relative min-h-[17rem] flex-1 sm:min-h-[22rem]">
        {/* Brilho roxo suave atrás da foto, como no artboard do Figma. */}
        <div
          className="absolute -inset-3 rounded-[2rem] bg-gradient-to-b from-[#d7cce8] via-lilac to-[#cabcdf] opacity-100 blur-xl sm:-inset-4"
          aria-hidden="true"
        />

        <div className="relative size-full overflow-hidden rounded-[1.5rem] bg-sage ring-1 ring-white/70 sm:rounded-[2rem]">
          <img
            src={slide.image}
            alt={slide.alt}
            className="size-full object-cover mix-blend-luminosity opacity-80"
            draggable="false"
          />
        </div>
      </div>

      <div className="px-1 pt-5 sm:px-2 sm:pt-6">
        <h2 className="font-display text-2xl leading-tight text-ink sm:text-4xl">{slide.title}</h2>
        <p className="mt-2 flex max-w-2xl items-start gap-2 text-xs leading-relaxed text-muted sm:text-sm">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-[#6039ad]" aria-hidden="true" />
          <span>
            <span className="font-semibold tracking-[0.14em] text-[#6039ad] uppercase">
              Curiosidade
            </span>{' '}
            — {slide.curiosity}
          </span>
        </p>

        <div className="mt-4">
          <SliderControls
            slides={slides}
            currentIndex={currentIndex}
            onPrevious={onPrevious}
            onNext={onNext}
            onSelect={onSelect}
          />
        </div>
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Animal ${formatPosition(currentIndex)} de ${formatPosition(slides.length - 1)}: ${slide.title}. ${slide.curiosity}`}
      </div>
    </section>
  )
}
