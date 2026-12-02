import { useState } from 'react'

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name))
  }

  return (
    <header className="w-full bg-white relative z-[20]">
      <div className="w-full border-b-[1.4px] border-[#e0e0e0]">
        <div className="site-container lg:h-[clamp(76px,5.99vw,115px)] flex items-center justify-between gap-[16px] py-[10px] lg:py-0">
          <div className="lg:flex-1 flex items-center justify-start">
            <div className="relative lg:-mt-[clamp(24px,1.9vw,38px)] lg:-ml-[clamp(26px,2.86vw,55px)] z-[30] shrink-0">
              <span
                aria-hidden="true"
                style={{
                  clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                }}
                className="hidden lg:block absolute top-[4%] left-[48.9%] -translate-x-1/2 w-[31%] h-[57%] bg-white z-0"
              />
              <img
                src="/images/logo 1.png"
                alt="Vedic Stones"
                className="relative z-[1] w-[120px] sm:w-[150px] lg:w-[clamp(150px,13.4375vw,258px)] h-auto block object-contain"
              />
            </div>
          </div>

          <div className="hidden lg:flex shrink-0 lg:w-[clamp(380px,37.8vw,726px)] h-[clamp(38px,2.4vw,46px)] border border-[#d4d4d4] rounded-[4px] overflow-hidden bg-white">
            <input
              type="text"
              placeholder="Search"
              className="flex-1 min-w-0 px-[16px] font-sans text-[clamp(12px,0.78vw,15px)] font-normal text-[#333333] placeholder:text-[#888888] outline-none"
            />

            <button
              type="button"
              aria-label="Search"
              className="px-[14px] bg-white text-[#555555] hover:text-black shrink-0 cursor-pointer flex items-center justify-center"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="w-[16px] h-[16px]"
              >
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
              </svg>
            </button>
          </div>

          <div className="lg:flex-1 flex items-center justify-end gap-[14px] sm:gap-[20px] lg:gap-[clamp(16px,1.4vw,26px)] text-[#222222] shrink-0">
            <a
              href="#"
              aria-label="Account"
              className="hidden sm:inline-flex items-center justify-center hover:text-black transition"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-[20px] h-[20px] lg:w-[clamp(18px,1.2vw,23px)] lg:h-[clamp(18px,1.2vw,23px)]">
                <circle cx="12" cy="8.5" r="3.5" />
                <path strokeLinecap="round" d="M5.5 19.5c1.5-3 3.9-4.5 6.5-4.5s5 1.5 6.5 4.5" />
                <circle cx="12" cy="12" r="9.5" />
              </svg>
            </a>

            <a
              href="#"
              aria-label="Wishlist"
              className="inline-flex items-center justify-center hover:text-black transition"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-[20px] h-[20px] lg:w-[clamp(18px,1.2vw,23px)] lg:h-[clamp(18px,1.2vw,23px)]">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 20.25s-7.5-4.35-9.75-9.08C.63 7.75 2.78 4.5 6.38 4.5c2.03 0 3.74 1.07 4.62 2.48C11.88 5.57 13.59 4.5 15.62 4.5c3.6 0 5.75 3.25 4.13 6.67C17.5 15.9 12 20.25 12 20.25z"
                />
              </svg>
            </a>

            <a
              href="#"
              aria-label="Cart"
              className="inline-flex items-center justify-center hover:text-black transition"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-[20px] h-[20px] lg:w-[clamp(18px,1.2vw,23px)] lg:h-[clamp(18px,1.2vw,23px)]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.2 10.5a1 1 0 001 .8h9.6a1 1 0 001-.75L20.5 7H6.2" />
                <circle cx="9.5" cy="19.5" r="1.2" fill="currentColor" stroke="none" />
                <circle cx="17" cy="19.5" r="1.2" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-[34px] h-[34px] border border-[#d4d4d4] rounded-[4px] text-black cursor-pointer"
            >
              {mobileMenuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="lg:hidden px-[16px] sm:px-[24px] pb-[12px]">
          <div className="flex w-full h-[38px] border border-[#d4d4d4] rounded-[4px] overflow-hidden bg-white">
            <input
              type="text"
              placeholder="Search"
              className="flex-1 min-w-0 px-[12px] font-sans text-[13px] font-normal text-[#333333] placeholder:text-[#888888] outline-none"
            />

            <button
              type="button"
              aria-label="Search"
              className="px-[12px] bg-white text-[#555555] shrink-0 cursor-pointer flex items-center justify-center"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-[16px] h-[16px]">
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-b border-[#eeeeee] bg-white px-[16px] sm:px-[24px] py-[14px] flex flex-col gap-[4px] font-sans"
        >
          <a href="#" className="py-[10px] text-[14px] font-normal text-[#333333] border-b border-[#f5f5f5]">
            Home
          </a>

          <div className="border-b border-[#f5f5f5]">
            <button
              type="button"
              onClick={() => toggleDropdown("products")}
              className="w-full py-[10px] flex items-center justify-between text-[14px] font-normal text-[#333333] cursor-pointer"
            >
              <span>Products</span>
              <span>{openDropdown === "products" ? "▴" : "▾"}</span>
            </button>
            {openDropdown === "products" && (
              <div className="pl-[14px] pb-[8px] flex flex-col gap-[6px]">
                <a href="#" className="py-[4px] text-[13px] text-[#555555]">Bracelets</a>
                <a href="#" className="py-[4px] text-[13px] text-[#555555]">Anklets</a>
                <a href="#" className="py-[4px] text-[13px] text-[#555555]">Pendants</a>
              </div>
            )}
          </div>

          <a href="#" className="py-[10px] text-[14px] font-normal text-[#333333] border-b border-[#f5f5f5]">
            Shop by Zodiac
          </a>

          <div className="border-b border-[#f5f5f5]">
            <button
              type="button"
              onClick={() => toggleDropdown("insights")}
              className="w-full py-[10px] flex items-center justify-between text-[14px] font-normal text-[#333333] cursor-pointer"
            >
              <span>Astrological Insights</span>
              <span>{openDropdown === "insights" ? "▴" : "▾"}</span>
            </button>
            {openDropdown === "insights" && (
              <div className="pl-[14px] pb-[8px] flex flex-col gap-[6px]">
                <a href="#" className="py-[4px] text-[13px] text-[#555555]">Rashi Guide</a>
                <a href="#" className="py-[4px] text-[13px] text-[#555555]">Gemstone Benefits</a>
              </div>
            )}
          </div>

          <a href="#" className="py-[10px] text-[14px] font-normal text-[#333333] border-b border-[#f5f5f5]">
            Customer Support
          </a>

          <a href="#" className="py-[10px] text-[14px] font-normal text-[#333333] border-b border-[#f5f5f5]">
            Contact Us
          </a>

          <a href="#" className="sm:hidden py-[10px] text-[14px] font-normal text-[#333333] border-b border-[#f5f5f5]">
            Account
          </a>

          <a
            href="#"
            className="mt-[10px] bg-black text-white text-center text-[13px] px-[18px] py-[10px] border border-black rounded-[3px] hover:bg-white hover:text-black transition"
          >
            Trade Enquiries
          </a>
        </nav>
      )}
    </header>
  )
}

export default Navbar
