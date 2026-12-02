
function Cover() {
  return (
    <section className="w-full h-[calc(100vh-220px)] min-h-[470px] relative flex items-center overflow-hidden">

      <img
        src="/images/cover.png"
        alt="Colourful natural gemstones"
        className="absolute inset-0 w-full h-full object-cover object-center z-0"
      />

      <div className="absolute left-[10%] top-1/2 -translate-y-1/2 z-[1] w-[48%] max-w-[650px]">

        <h1 className="font-[Georgia,serif] text-[56px] font-bold leading-[1.15] text-black mb-[22px]">
          Wear the Power of
          <br />
          Your Gemstones
        </h1>

        <p className="font-[Arial,sans-serif] text-[16px] leading-[1.7] text-[#333333] mb-[25px]">
          Discover authentic Vedic gemstone bracelets and lockets,
          carefully selected according to your Rashi to attract
          prosperity, protection, and positive energy.
        </p>

        <div className="flex items-center gap-[15px]">

          <button className="bg-black text-white border border-black py-[20px] px-[20px] text-[14px] cursor-pointer">
            Shop by Zodiac
          </button>

          <button className="bg-transparent text-black border border-black py-[20px] px-[20px] text-[14px] cursor-pointer">
            View Products
          </button>

        </div>
      </div>
    </section>
  )
}

export default Cover
