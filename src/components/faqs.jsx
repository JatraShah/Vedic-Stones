import { useState } from 'react'

function Faqs() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqItems = [
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept debit/credit cards, digital wallets (PayPal, Apple Pay, Google Pay), contactless. All payments are 100% secure and processed through trusted gateways.",
    },
    {
      question: "Are your gemstones 100% natural?",
      answer:
        "Yes, all of our gemstones are 100% natural, ethically sourced, and carefully inspected for authenticity and quality.",
    },
    {
      question: "Do you provide certification for gemstones?",
      answer:
        "Yes, authenticity and lab certification details are provided for our certified natural Vedic gemstones.",
    },
    {
      question: "Can I modify or cancel my booking?",
      answer:
        "Orders can be modified or cancelled prior to dispatch by contacting our support team with your order details.",
    },
    {
      question: "Are there any discounts available?",
      answer:
        "Yes, we offer seasonal discounts on selected collections as well as trade pricing for wholesale and bulk inquiries.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "You can reach our customer support team at +44 7869 627344 or email us at enquires@vedicstones.co.uk.",
    },
  ]

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <section className="w-full bg-white py-[44px] sm:py-[60px] lg:py-[clamp(52px,4.5vw,86px)]">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-[24px] lg:gap-[clamp(24px,1.8vw,36px)] items-start">
          <div className="md:col-span-5 lg:col-span-3">
            <h2 className="font-serif text-[26px] sm:text-[30px] lg:text-[clamp(26px,2.08vw,40px)] font-bold text-black mb-[12px]">
              FAQ&apos;s
            </h2>

            <p className="font-sans text-[12px] lg:text-[clamp(12px,0.78vw,15px)] leading-[1.6] text-[#666666] mb-[20px]">
              Embark on unforgettable journeys with top-quality Gemstones.
              Whether you&apos;re exploring new
            </p>

            <button className="border border-black bg-transparent px-[22px] lg:px-[clamp(20px,1.4vw,28px)] py-[10px] lg:py-[clamp(9px,0.65vw,13px)] text-[12px] lg:text-[clamp(11px,0.78vw,15px)] font-sans text-black hover:bg-black hover:text-white transition cursor-pointer">
              Contact Us
            </button>
          </div>

          <div className="md:col-span-7 lg:col-span-4">
            <div className="w-full max-w-[360px] md:max-w-none aspect-square rounded-[8px] overflow-hidden">
              <img
                src="/images/faq-end.png"
                alt="Vedic Gemstone glowing in hand"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-12 lg:col-span-5">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index
              const isLast = index === faqItems.length - 1
              return (
                <div
                  key={item.question}
                  className={isLast ? "py-[14px]" : "py-[14px] border-b border-[#e5e5e5]"}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-sans text-[14px] lg:text-[clamp(13px,0.94vw,18px)] font-medium text-black">
                      {item.question}
                    </span>
                    <span className="text-[18px] leading-none text-[#333333] shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="font-sans text-[12px] lg:text-[clamp(11px,0.78vw,15px)] leading-[1.55] text-[#666666] mt-[8px] pr-[20px]">
                      {item.answer}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Faqs
