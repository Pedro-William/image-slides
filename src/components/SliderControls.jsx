import { ChevronLeft, ChevronRight } from 'lucide-react'
import { formatPosition } from '../data/slides'

export default function SliderControls({ slides, currentIndex, onPrevious, onNext, onSelect }) {
  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-5">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrevious}
          aria-label="Animal anterior"
          className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white/80 text-ink shadow-sm transition hover:-translate-x-0.5 hover:border-ink hover:bg-white active:translate-x-0 sm:size-12"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Próximo animal"
          className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white/80 text-ink shadow-sm transition hover:translate-x-0.5 hover:border-ink hover:bg-white active:translate-x-0 sm:size-12"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-center gap-1.5" role="tablist" aria-label="Selecionar animal">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={index === currentIndex}
            aria-label={`Ir para ${slide.title}`}
            onClick={() => onSelect(index)}
            className="group grid size-8 place-items-center rounded-full focus-visible:outline-offset-0"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-8 bg-ink' : 'w-2 bg-ink/25 group-hover:bg-ink/50'
              }`}
            />
          </button>
        ))}
      </div>

      <p className="ml-auto font-display text-lg tabular-nums text-ink/70" aria-hidden="true">
        <span className="font-sans text-sm font-semibold text-ink">
          {formatPosition(currentIndex)}
        </span>
        <span className="mx-1.5 text-ink/30">/</span>
        {formatPosition(slides.length - 1)}
      </p>
    </div>
  )
}
