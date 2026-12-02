function Mid() {
  return (
    <section className="w-full bg-white py-[36px] sm:py-[50px] lg:py-[clamp(44px,3.6vw,70px)]">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px] lg:gap-[clamp(16px,1.25vw,24px)] items-stretch">
          <div className="flex flex-col gap-[16px] lg:gap-[clamp(16px,1.25vw,24px)]">
            <div className="group relative hover:z-[10] min-h-[200px] sm:h-[225px] lg:h-[clamp(210px,17.5vw,336px)] rounded-[8px] overflow-hidden cursor-pointer hover:scale-[1.02] hover:shadow-lg transition-all duration-300">
              <img
                src="/images/mid1.png"
                alt="Astrological Insights"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-white/35 sm:bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

              <div className="relative z-[1] p-[22px] sm:pt-[30px] sm:pl-[48px] sm:pr-[24px] lg:pt-[clamp(26px,2.3vw,44px)] lg:pl-[clamp(40px,3.3vw,64px)]">
                <h2 className="font-serif text-[20px] sm:text-[21px] lg:text-[clamp(19px,1.4vw,27px)] font-bold text-black mb-[14px] sm:mb-[18px]">
                  Astrological Insights
                </h2>

                <button className="border border-black bg-transparent px-[22px] py-[8px] lg:px-[clamp(18px,1.35vw,26px)] lg:py-[clamp(7px,0.55vw,11px)] text-[12px] lg:text-[clamp(11px,0.78vw,15px)] font-sans text-black hover:bg-black hover:text-white transition cursor-pointer">
                  Read More
                </button>
              </div>
            </div>

            <div className="group relative hover:z-[10] min-h-[210px] sm:h-[225px] lg:h-[clamp(210px,17.5vw,336px)] rounded-[8px] overflow-hidden cursor-pointer hover:scale-[1.02] hover:shadow-lg transition-all duration-300">
              <img
                src="/images/mid2.png"
                alt="Benefits of Gemstones"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-white/35 sm:bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

              <div className="relative z-[1] p-[22px] sm:pt-[26px] sm:pl-[48px] sm:pr-[24px] lg:pt-[clamp(24px,2.1vw,40px)] lg:pl-[clamp(40px,3.3vw,64px)]">
                <h2 className="font-serif text-[20px] sm:text-[21px] lg:text-[clamp(19px,1.4vw,27px)] font-bold text-black mb-[10px] sm:mb-[12px] lg:mb-[clamp(10px,0.85vw,16px)]">
                  Benefits of Gemstones
                </h2>

                <ul className="font-sans text-[12px] lg:text-[clamp(11px,0.83vw,16px)] text-[#333333] space-y-[8px] lg:space-y-[clamp(6px,0.52vw,10px)] mb-[14px] sm:mb-[16px] lg:mb-[clamp(14px,1.1vw,22px)] list-disc pl-[16px]">
                  <li>Confidence &amp; energy</li>
                  <li>Wealth &amp; prosperity</li>
                  <li>Calmness &amp; peace</li>
                </ul>

                <button className="border border-black bg-transparent px-[22px] py-[8px] lg:px-[clamp(18px,1.35vw,26px)] lg:py-[clamp(7px,0.55vw,11px)] text-[12px] lg:text-[clamp(11px,0.78vw,15px)] font-sans text-black hover:bg-black hover:text-white transition cursor-pointer">
                  Read More
                </button>
              </div>
            </div>
          </div>

          <div className="group relative hover:z-[10] min-h-[340px] sm:min-h-[420px] lg:h-[clamp(436px,36.25vw,696px)] rounded-[8px] overflow-hidden cursor-pointer hover:scale-[1.02] hover:shadow-lg transition-all duration-300">
            <img
              src="/images/mid3.png"
              alt="Steps to Choose Gemstone"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/25 sm:bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

            <div className="relative z-[1] p-[24px] sm:pt-[34px] sm:pl-[52px] sm:pr-[28px] lg:pt-[clamp(32px,2.7vw,52px)] lg:pl-[clamp(44px,3.6vw,70px)] text-white">
              <h2 className="font-serif text-[22px] sm:text-[25px] lg:text-[clamp(22px,1.67vw,32px)] font-bold mb-[14px] sm:mb-[16px] lg:mb-[clamp(16px,1.25vw,24px)]">
                Steps to Choose Gemstone
              </h2>

              <ul className="font-sans text-[13px] lg:text-[clamp(12px,0.94vw,18px)] space-y-[11px] lg:space-y-[clamp(10px,0.85vw,16px)] mb-[20px] sm:mb-[22px] lg:mb-[clamp(20px,1.55vw,30px)] list-disc pl-[18px]">
                <li>Select your Zodiac</li>
                <li>Choose your Gemstone</li>
                <li>Get Fast Delivery</li>
                <li>Wear &amp; enjoy benefits</li>
              </ul>

              <button className="border border-white bg-transparent px-[18px] py-[10px] lg:px-[clamp(18px,1.25vw,24px)] lg:py-[clamp(9px,0.62vw,12px)] text-[12px] lg:text-[clamp(11px,0.78vw,15px)] font-sans text-white hover:bg-white hover:text-black transition cursor-pointer">
                View All Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Mid
