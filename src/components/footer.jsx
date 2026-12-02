function Footer() {
  return (
    <footer className="w-full bg-[#f5f5f5] pt-[40px] pb-[32px] sm:pt-[50px] sm:pb-[40px] lg:pt-[clamp(48px,3.8vw,72px)] lg:pb-[clamp(36px,2.8vw,54px)]">
      <div className="site-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-[32px]">
          <div className="lg:col-span-5">
            <img
              src="/images/logo 1.png"
              alt="Vedic Stones"
              className="w-[120px] lg:w-[clamp(120px,8.3vw,160px)] h-auto object-contain mb-[14px]"
            />

            <p className="font-sans text-[12px] lg:text-[clamp(12px,0.78vw,15px)] leading-[1.6] text-[#666666] max-w-[clamp(240px,18vw,340px)] mb-[22px]">
              We offer 100% natural, certified gemstones crafted according to
              Vedic astrology.
            </p>

            <div className="flex items-center gap-[14px]">
              <div className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="#000000"
                  className="w-[16px] h-[16px]"
                >
                  <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
              </div>

              <div>
                <p className="font-sans text-[11px] lg:text-[clamp(11px,0.72vw,14px)] text-[#666666] mb-[2px]">
                  Call Customer Support
                </p>
                <p className="font-sans text-[13px] lg:text-[clamp(13px,0.88vw,17px)] font-medium text-[#333333]">
                  + 44 7869 627344
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-[13px] lg:text-[clamp(12px,0.88vw,17px)] font-bold tracking-[0.5px] text-[#333333] mb-[16px]">
              QUICK LINKS
            </h3>

            <ul className="font-sans text-[12px] lg:text-[clamp(12px,0.83vw,16px)] text-[#555555] space-y-[10px]">
              <li>
                <a href="#" className="hover:text-black transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Astrological Insights
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Trade Enquiries
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] lg:text-[clamp(12px,0.88vw,17px)] font-bold tracking-[0.5px] text-[#333333] mb-[16px]">
              PRODUCTS
            </h3>

            <ul className="font-sans text-[12px] lg:text-[clamp(12px,0.83vw,16px)] text-[#555555] space-y-[10px]">
              <li>
                <a href="#" className="hover:text-black transition">
                  Bracelets
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Anklets
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Pendants
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Vedic Stones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black transition">
                  Pyramids
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] lg:text-[clamp(12px,0.88vw,17px)] font-bold tracking-[0.5px] text-[#333333] mb-[16px]">
              SOCIAL MEDIA
            </h3>

            <div className="flex items-center gap-[16px]">
              <a
                href="#"
                aria-label="Facebook"
                className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center text-[#333333] hover:bg-black hover:text-white transition"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-[14px] h-[14px]">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center text-[#333333] hover:bg-black hover:text-white transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-[14px] h-[14px]"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center text-[#333333] hover:bg-black hover:text-white transition"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]">
                  <path d="M21.58 7.19a2.75 2.75 0 00-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49a2.75 2.75 0 00-1.94 1.95A28.7 28.7 0 002 12a28.7 28.7 0 00.42 4.81 2.75 2.75 0 001.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 001.94-1.95A28.7 28.7 0 0022 12a28.7 28.7 0 00-.42-4.81zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
