import { Sparkles } from 'lucide-react'
import SliderControls from './SliderControls'
import { formatPosition } from '../data/slides'

export default function ImageSlider({ slides, currentIndex, onPrevious, onNext, onSelect }) {
  const slide = slides[currentIndex]

  return (
    <section
      className="relative flex h-full flex-col rounded-[2rem] border border-white/70 bg-white/50 p-3 shadow-card backdrop-blur-sm sm:rounded-[2.5rem] sm:p-4"
      aria-roledescription="carrossel"
      aria-label="Galeria WILD / STORIES"
    >
      <div
        key={slide.id}
        className="animate-slide-in relative min-h-[22rem] flex-1 overflow-hidden rounded-[1.5rem] bg-cream sm:min-h-[30rem] sm:rounded-[2rem]"
      >
        <img
          src={slide.image}
          alt={slide.alt}
          className="absolute inset-0 size-full object-cover"
          draggable="false"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-5 sm:p-8">
          <span className="rounded-full bg-white/85 px-4 py-2 text-[0.65rem] font-bold tracking-[0.18em] text-ink uppercase sm:text-xs">
            Em destaque / {slide.label}
          </span>
          <span className="rounded-full bg-ink/35 px-3 py-2 text-xs font-semibold tracking-widest text-white tabular-nums backdrop-blur-sm">
            {formatPosition(currentIndex)} — {formatPosition(slides.length - 1)}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <p className="mb-2 flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.2em] text-cream uppercase">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Curiosidade
          </p>
          <p className="max-w-2xl font-display text-xl leading-snug text-white sm:text-3xl">
            {slide.curiosity}
          </p>
        </div>
      </div>

      <div className="px-1 pt-3 sm:px-2 sm:pt-4">
        <SliderControls
          slides={slides}
          currentIndex={currentIndex}
          onPrevious={onPrevious}
          onNext={onNext}
          onSelect={onSelect}
        />
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Animal ${formatPosition(currentIndex)} de ${formatPosition(slides.length - 1)}: ${slide.title}. ${slide.curiosity}`}
      </div>
    </section>
  )
}
