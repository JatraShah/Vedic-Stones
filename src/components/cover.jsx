function Cover() {
  return (
    <section className="w-full min-h-[420px] sm:min-h-[480px] lg:h-[clamp(440px,43vw,825px)] relative flex items-center lg:items-start overflow-hidden">
      <img
        src="/images/cover.png"
        alt="Colourful natural gemstones"
        className="absolute inset-0 w-full h-full object-cover object-center z-0"
      />

      <div className="absolute inset-0 bg-white/75 sm:bg-white/50 lg:bg-transparent z-0" />

      <div className="relative z-[1] site-container py-[44px] lg:pt-[clamp(119px,11.67vw,224px)] lg:pb-0">
        <div className="w-full max-w-[clamp(374px,36.5625vw,702px)]">
          <h1 className="font-serif text-[32px] sm:text-[42px] lg:text-[clamp(37px,3.6458vw,70px)] font-bold leading-[1.15] lg:leading-[clamp(45px,4.4271vw,85px)] w-full tracking-normal text-[#1a1a1a] mb-[10px] lg:mb-[clamp(10px,0.78vw,15px)]">
            Wear the Power of
            <br />
            Your Gemstones
          </h1>

          <p className="font-sans text-[14px] sm:text-[15px] lg:text-[clamp(12px,1.0417vw,20px)] font-normal leading-[1.55] lg:leading-[clamp(19px,1.7188vw,33px)] tracking-normal text-[#555555] max-w-[clamp(340px,31.25vw,600px)] mb-[18px] lg:mb-[clamp(14px,1.25vw,24px)]">
            Discover authentic Vedic gemstone bracelets and lockets,
            carefully selected according to your Rashi to attract
            prosperity, protection, and positive energy.
          </p>

          <div className="flex flex-wrap items-center gap-[12px] sm:gap-[14px] lg:gap-[clamp(10px,0.94vw,18px)]">
            <button className="w-[150px] h-[42px] lg:w-[clamp(105px,10.2604vw,197px)] lg:h-[clamp(28px,2.7083vw,52px)] inline-flex items-center justify-center bg-black text-white border border-black rounded-[4px] text-[13px] lg:text-[clamp(10px,0.8333vw,16px)] font-sans font-normal hover:bg-[#222222] transition cursor-pointer">
              Shop by Zodiac
            </button>

            <button className="w-[150px] h-[42px] lg:w-[clamp(105px,10.2604vw,197px)] lg:h-[clamp(28px,2.7083vw,52px)] inline-flex items-center justify-center bg-transparent text-black border border-black rounded-[4px] text-[13px] lg:text-[clamp(10px,0.8333vw,16px)] font-sans font-normal hover:bg-black hover:text-white transition cursor-pointer">
              View Products
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Cover
