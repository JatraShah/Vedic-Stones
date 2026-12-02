function CustomerExperience() {
  const experiences = [
    {
      title: "Original Product",
      description: "Natural gemstones with authenticity assurance",
    },
    {
      title: "Free Delivery",
      description: "Enjoy free delivery with no hidden shipping charges.",
    },
    {
      title: "100% Secure Payment",
      description:
        "Safe and secure transactions encrypted and secure payment",
    },
    {
      title: "Easy Returns & Refunds",
      description:
        "Hassle-free returns and refunds in case you're not satisfied",
    },
  ]

  return (
    <section className="w-full bg-white py-[36px] sm:py-[50px] lg:py-[clamp(44px,4vw,76px)]">
      <div className="site-container">
        <h2 className="font-serif text-[24px] sm:text-[30px] lg:text-[clamp(26px,2.08vw,40px)] font-bold text-black mb-[20px] sm:mb-[24px] lg:mb-[clamp(22px,1.8vw,34px)]">
          Customer Experience
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px] lg:gap-[clamp(16px,1.25vw,24px)]">
          {experiences.map((item) => (
            <div
              key={item.title}
              className="relative hover:z-[10] bg-[#f5f5f5] hover:bg-[#e5e5e5] rounded-[4px] px-[20px] py-[22px] lg:p-[clamp(20px,1.5vw,28px)] cursor-pointer hover:scale-[1.04] hover:shadow-lg transition-all duration-300"
            >
              <div className="mb-[12px] lg:mb-[clamp(12px,0.9vw,18px)] text-[#333333]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-[20px] h-[20px] lg:w-[clamp(20px,1.35vw,26px)] lg:h-[clamp(20px,1.35vw,26px)]"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M12 2.75l2.22 1.56 2.7-.24.85 2.58 2.28 1.47-.82 2.59.82 2.59-2.28 1.47-.85 2.58-2.7-.24L12 21.25l-2.22-1.56-2.7.24-.85-2.58-2.28-1.47.82-2.59-.82-2.59 2.28-1.47.85-2.58 2.7.24L12 2.75z"
                  />
                </svg>
              </div>

              <h3 className="font-serif text-[14px] lg:text-[clamp(14px,0.99vw,19px)] font-bold text-black mb-[4px] lg:mb-[6px]">
                {item.title}
              </h3>

              <p className="font-sans text-[11px] lg:text-[clamp(11px,0.78vw,15px)] leading-[1.45] lg:leading-[1.55] text-[#666666]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CustomerExperience
