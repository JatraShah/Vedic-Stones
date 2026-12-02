function OptionBar() {
  return (
    <nav
      aria-label="Primary navigation"
      className="hidden lg:block w-full bg-white border-b border-[#eeeeee] relative z-[5] font-sans"
    >
      <div className="site-container h-[clamp(44px,2.8vw,54px)] flex items-center justify-between gap-[20px] font-sans">
        <div className="flex items-center lg:gap-[22px] xl:gap-[clamp(24px,2.3vw,44px)]">
          <a
            href="#"
            className="font-sans text-[clamp(12px,0.83vw,16px)] text-[#555555] font-normal py-[8px] whitespace-nowrap hover:text-black transition"
          >
            Home
          </a>

          <div className="relative group">
            <a
              href="#"
              className="font-sans text-[clamp(12px,0.83vw,16px)] text-[#555555] font-normal py-[8px] inline-flex items-center gap-[5px] whitespace-nowrap hover:text-black transition"
            >
              <span>Products</span>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[12px] h-[12px]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 8l4 4 4-4" />
              </svg>
            </a>

            <div className="hidden group-hover:block absolute top-full left-0 min-w-[180px] bg-white py-2 border border-[#eeeeee] shadow-lg z-[10] font-sans">
              <a href="#" className="block px-[16px] py-[9px] text-[13px] text-[#555555] hover:bg-[#f5f5f5] hover:text-black">Bracelets</a>
              <a href="#" className="block px-[16px] py-[9px] text-[13px] text-[#555555] hover:bg-[#f5f5f5] hover:text-black">Anklets</a>
              <a href="#" className="block px-[16px] py-[9px] text-[13px] text-[#555555] hover:bg-[#f5f5f5] hover:text-black">Pendants</a>
            </div>
          </div>

          <a
            href="#"
            className="font-sans text-[clamp(12px,0.83vw,16px)] text-[#555555] font-normal py-[8px] whitespace-nowrap hover:text-black transition"
          >
            Shop by Zodiac
          </a>

          <div className="relative group">
            <a
              href="#"
              className="font-sans text-[clamp(12px,0.83vw,16px)] text-[#555555] font-normal py-[8px] inline-flex items-center gap-[5px] whitespace-nowrap hover:text-black transition"
            >
              <span>Astrological Insights</span>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-[12px] h-[12px]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 8l4 4 4-4" />
              </svg>
            </a>

            <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] bg-white py-2 border border-[#eeeeee] shadow-lg z-[10] font-sans">
              <a href="#" className="block px-[16px] py-[9px] text-[13px] text-[#555555] hover:bg-[#f5f5f5] hover:text-black">Rashi Guide</a>
              <a href="#" className="block px-[16px] py-[9px] text-[13px] text-[#555555] hover:bg-[#f5f5f5] hover:text-black">Gemstone Benefits</a>
            </div>
          </div>

          <a
            href="#"
            className="font-sans text-[clamp(12px,0.83vw,16px)] text-[#555555] font-normal py-[8px] whitespace-nowrap hover:text-black transition"
          >
            Customer Support
          </a>

          <a
            href="#"
            className="font-sans text-[clamp(12px,0.83vw,16px)] text-[#555555] font-normal py-[8px] whitespace-nowrap hover:text-black transition"
          >
            Contact Us
          </a>
        </div>

        <a
          href="#"
          className="font-sans bg-black text-white text-[clamp(12px,0.78vw,15px)] font-normal px-[clamp(16px,1.25vw,24px)] py-[clamp(6px,0.48vw,9px)] border border-black rounded-[4px] whitespace-nowrap hover:bg-white hover:text-black transition"
        >
          Trade Enquiries
        </a>
      </div>
    </nav>
  )
}

export default OptionBar
