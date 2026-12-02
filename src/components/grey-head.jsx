function GreyHead() {
  return (
    <div className="relative z-10 w-full min-h-[28px] lg:min-h-0 lg:h-[clamp(24px,1.67vw,32px)] py-[4px] lg:py-0 px-[12px] bg-[#555555] flex items-center justify-center">
      <div className="flex flex-wrap items-center justify-center gap-x-[16px] sm:gap-x-[24px] gap-y-[2px] font-sans text-white text-[10px] sm:text-[11px] lg:text-[clamp(10px,0.68vw,13px)] font-normal text-center leading-none">
        <span className="whitespace-nowrap">☎ +44 7869 627344</span>
        <span className="whitespace-nowrap">✉ enquires@vedicstones.co.uk</span>
      </div>
    </div>
  )
}

export default GreyHead
