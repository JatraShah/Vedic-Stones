
function OptionBar() {
  return (
    <div className="w-full h-[60px] bg-white flex items-center justify-center gap-[25px] border-b border-[#eeeeee] relative z-[5]">

      <a href="#" className="text-[16px] text-[#333333] font-medium px-3 py-[10px] rounded-md hover:shadow-[0_0_18px_rgba(51,51,51,0.15)]">
        Home
      </a>

      <div className="relative group">
        <a href="#" className="text-[16px] text-[#333333] font-medium px-3 py-[10px] rounded-md inline-flex items-center gap-1 hover:shadow-[0_0_18px_rgba(51,51,51,0.15)]">
          Products <span>▾</span>
        </a>

        <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] bg-white py-2 border border-[#eeeeee] shadow-lg z-[10]">
          <a href="#" className="block px-[18px] py-[11px] text-[16px] text-[#333333] hover:bg-[#f5f5f5]">Option 1</a>
          <a href="#" className="block px-[18px] py-[11px] text-[16px] text-[#333333] hover:bg-[#f5f5f5]">Option 2</a>
          <a href="#" className="block px-[18px] py-[11px] text-[16px] text-[#333333] hover:bg-[#f5f5f5]">Option 3</a>
        </div>
      </div>

      <div className="relative group">
        <a href="#" className="text-[16px] text-[#333333] font-medium px-3 py-[10px] rounded-md inline-flex items-center gap-1 hover:shadow-[0_0_18px_rgba(51,51,51,0.15)]">
          Shop by Zodiac <span>▾</span>
        </a>

        <div className="hidden group-hover:block absolute top-full left-0 min-w-[190px] bg-white py-2 border border-[#eeeeee] shadow-lg z-[10]">
          <a href="#" className="block px-[18px] py-[11px] text-[16px] text-[#333333] hover:bg-[#f5f5f5]">Option 1</a>
          <a href="#" className="block px-[18px] py-[11px] text-[16px] text-[#333333] hover:bg-[#f5f5f5]">Option 2</a>
          <a href="#" className="block px-[18px] py-[11px] text-[16px] text-[#333333] hover:bg-[#f5f5f5]">Option 3</a>
        </div>
      </div>

      <a href="#" className="text-[16px] text-[#333333] font-medium px-3 py-[10px] rounded-md hover:shadow-[0_0_18px_rgba(51,51,51,0.15)]">
        Astrological Insights
      </a>

      <a href="#" className="text-[16px] text-[#333333] font-medium px-3 py-[10px] rounded-md hover:shadow-[0_0_18px_rgba(51,51,51,0.15)]">
        Customer Support
      </a>

      <a href="#" className="text-[16px] text-[#333333] font-medium px-3 py-[10px] rounded-md hover:shadow-[0_0_18px_rgba(51,51,51,0.15)]">
        Contact Us
      </a>

      <a href="#" className="bg-black text-white text-[16px] px-[18px] py-[10px] border border-black rounded-[3px] hover:bg-white hover:text-black">
        Trade Enquiries
      </a>

    </div>
  )
}

export default OptionBar
