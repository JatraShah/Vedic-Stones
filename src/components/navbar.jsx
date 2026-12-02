
function Navbar() {
  return (
    <div className="w-full h-[100px] bg-white relative flex items-center px-[50px]">

      <div className="relative -mt-[55px] z-[30] shrink-0">
  <img
    src="/images/logo 1.png"
    alt="Vedic Stones"
    className="w-[200px] h-auto block object-contain"
  />
</div>

      <div className="absolute left-[45%] -translate-x-1/2 flex w-[450px] h-[42px] border border-[#cccccc] rounded-[3px] overflow-hidden">
        <input
          type="text"
          placeholder="Search for gemstones..."
          className="flex-1 min-w-0 px-3 text-[13px] outline-none"
        />

        <button className="px-5 bg-[#555555] text-white text-[13px] shrink-0">
          Search
        </button>
      </div>

      <div className="absolute right-[50px] top-1/2 -translate-y-1/2 flex items-center gap-[20px] text-[13px] text-[#333333] whitespace-nowrap">
        <span>Account</span>
        <span>♡ Wishlist</span>
        <span>🛒 Cart</span>
      </div>

    </div>
  )
}

export default Navbar
