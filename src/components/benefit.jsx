function Benefit() {
  return (
    <section className="w-full bg-[#5e5e5e] overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 items-stretch">
        <div className="w-full h-full bg-black">
          <img
            src="/images/benefit.png"
            alt="Benefits of Vedic Gemstone Bracelets"
            className="w-full h-full object-cover block"
          />
        </div>

        <div className="relative flex items-center bg-[#5e5e5e] px-[20px] sm:px-[40px] lg:px-[56px] xl:px-[72px] 2xl:px-[90px] py-[44px] sm:py-[60px] lg:py-[72px] overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            fill="none"
            className="pointer-events-none absolute right-[-60px] top-1/2 -translate-y-1/2 w-[360px] sm:w-[440px] lg:w-[500px] h-auto text-white opacity-[0.07]"
          >
            <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" />
            <circle cx="200" cy="200" r="108" stroke="currentColor" strokeWidth="1" />
            <circle cx="200" cy="200" r="56" stroke="currentColor" strokeWidth="1" />
            <line x1="200" y1="15" x2="200" y2="385" stroke="currentColor" strokeWidth="0.9" />
            <line x1="15" y1="200" x2="385" y2="200" stroke="currentColor" strokeWidth="0.9" />
            <line x1="69" y1="69" x2="331" y2="331" stroke="currentColor" strokeWidth="0.9" />
            <line x1="331" y1="69" x2="69" y2="331" stroke="currentColor" strokeWidth="0.9" />
            <polygon points="200,50 330,275 70,275" stroke="currentColor" strokeWidth="0.9" />
            <polygon points="200,350 330,125 70,125" stroke="currentColor" strokeWidth="0.9" />
          </svg>

          <div className="relative z-[1] max-w-[clamp(380px,28vw,540px)]">
            <h2 className="font-serif text-[28px] sm:text-[34px] lg:text-[clamp(28px,2.3vw,44px)] font-bold leading-[1.2] text-white mb-[16px]">
              Astrology Woven in
              <br />
              Stone
            </h2>

            <p className="font-sans text-[13px] sm:text-[14px] lg:text-[clamp(13px,0.88vw,17px)] font-normal leading-[1.65] text-[#e5e5e5] mb-[24px] sm:mb-[28px]">
              Rooted in Vedic wisdom, these bracelets combine authentic
              gemstones with planetary alignment to support your focus,
              strength, and wealth harmony.
            </p>

            <div className="flex flex-wrap items-center gap-[12px]">
              <button className="border border-[#cccccc] bg-transparent px-[18px] lg:px-[clamp(16px,1.2vw,24px)] py-[10px] lg:py-[clamp(9px,0.65vw,13px)] text-[12px] lg:text-[clamp(11px,0.78vw,15px)] font-sans text-white hover:bg-white hover:text-[#5e5e5e] transition cursor-pointer">
                Shop by Zodiac
              </button>

              <button className="border border-[#cccccc] bg-transparent px-[18px] lg:px-[clamp(16px,1.2vw,24px)] py-[10px] lg:py-[clamp(9px,0.65vw,13px)] text-[12px] lg:text-[clamp(11px,0.78vw,15px)] font-sans text-white hover:bg-white hover:text-[#5e5e5e] transition cursor-pointer inline-flex items-center gap-[6px]">
                <span>Explore Bracelets</span>
                <span aria-hidden="true">&rsaquo;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Benefit
