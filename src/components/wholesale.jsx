function Wholesale() {
  return (
    <section className="w-full bg-[#4d4d4d] py-[36px] sm:py-[44px] lg:py-[clamp(40px,3.3vw,64px)]">
      <div className="site-container flex flex-col sm:flex-row sm:items-center justify-between gap-[20px] sm:gap-[24px]">
        <div className="max-w-[clamp(460px,36vw,680px)]">
          <h2 className="font-serif text-[26px] sm:text-[30px] lg:text-[clamp(28px,2.08vw,40px)] font-bold text-white mb-[10px]">
            Wholesale &amp; Bulk Supply
          </h2>

          <p className="font-sans text-[12px] lg:text-[clamp(12px,0.83vw,16px)] leading-[1.6] text-[#e5e5e5]">
            Carefully crafted Vedic gemstone bracelets available for bulk
            orders. Ideal for resellers, gifting programs, and wellness brands
            seeking quality, authenticity, and scalability.
          </p>
        </div>

        <button className="self-start sm:self-center border border-[#cccccc] bg-transparent px-[34px] lg:px-[clamp(28px,2.3vw,44px)] py-[11px] lg:py-[clamp(10px,0.72vw,14px)] text-[12px] lg:text-[clamp(11px,0.78vw,15px)] font-sans text-white hover:bg-white hover:text-[#4d4d4d] transition cursor-pointer whitespace-nowrap">
          Login / SignUp
        </button>
      </div>
    </section>
  )
}

export default Wholesale
