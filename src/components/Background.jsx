export default function Background() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-32 -top-40 h-[32rem] w-[32rem] rounded-full bg-lilac/70 blur-3xl" />
      <div className="absolute -bottom-52 right-[8%] h-[34rem] w-[34rem] rounded-full bg-cream/60 blur-3xl" />
      <div className="absolute right-[-10rem] top-[18%] h-[28rem] w-[28rem] rounded-full bg-sage/25 blur-3xl" />

      <div className="absolute inset-0 opacity-[0.28] [background-image:radial-gradient(#1d1b2f_0.7px,transparent_0.7px)] [background-size:28px_28px]" />

      <svg
        className="absolute left-[4%] top-[24%] h-24 w-24 text-sage/50 md:h-36 md:w-36"
        viewBox="0 0 120 120"
        fill="none"
      >
        <circle cx="60" cy="60" r="58" stroke="currentColor" strokeWidth="1" />
        <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="1" />
        <path d="M2 60h116M60 2v116" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  )
}
