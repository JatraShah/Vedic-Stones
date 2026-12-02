import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

function Best() {
  const [wishlist, setWishlist] = useState({})

  const products = [
    {
      id: 1,
      name: "Bracelet",
      image: "/images/best2.png",
      rating: "4.2 Reviews",
      price: "£ 200",
    },
    {
      id: 2,
      name: "Lockets ( 4 sets )",
      image: "/images/best1.png",
      rating: "4.2 Reviews",
      price: "£ 600",
    },
    {
      id: 3,
      name: "Black Locket",
      image: "/images/best3.png",
      rating: "4.2 Reviews",
      price: "£ 300",
    },
    {
      id: 4,
      name: "Gem Stones Tree",
      image: "/images/best4.png",
      rating: "4.2 Reviews",
      price: "£ 500",
    },
    {
      id: 5,
      name: "Hematite Bracelet",
      image: "/images/best2.png",
      rating: "4.5 Reviews",
      price: "£ 240",
    },
    {
      id: 6,
      name: "Healing Lockets Set",
      image: "/images/best1.png",
      rating: "4.4 Reviews",
      price: "£ 620",
    },
    {
      id: 7,
      name: "Sri Yantra Locket",
      image: "/images/best3.png",
      rating: "4.6 Reviews",
      price: "£ 320",
    },
    {
      id: 8,
      name: "7 Chakra Gem Tree",
      image: "/images/best4.png",
      rating: "4.7 Reviews",
      price: "£ 540",
    },
  ]

  const toggleWishlist = (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section className="w-full bg-white py-[36px] sm:py-[50px] lg:py-[clamp(44px,4vw,76px)]">
      <div className="site-container">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-[24px] sm:mb-[26px] lg:mb-[clamp(24px,1.9vw,36px)]">
          <h2 className="font-serif text-[24px] sm:text-[30px] lg:text-[clamp(26px,2.08vw,40px)] font-bold text-black">
            Best Seller Products
          </h2>

          <button className="border border-black bg-transparent px-[20px] sm:px-[34px] lg:px-[clamp(26px,2.2vw,42px)] py-[10px] lg:py-[clamp(9px,0.65vw,13px)] text-[12px] lg:text-[clamp(11px,0.78vw,15px)] font-sans text-black hover:bg-black hover:text-white transition cursor-pointer">
            View All Products
          </button>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          rewind={true}
          grabCursor={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            spaceBetween={16}
            slidesPerView={1}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 18,
              },
            }}
            className="best-swiper w-full !py-[14px] !px-[6px]"
          >
            {products.map((product) => {
              const isLiked = !!wishlist[product.id]
              return (
                <SwiperSlide key={product.id} className="!h-auto hover:z-[10]">
                  <div className="group relative hover:z-[10] h-full bg-[#f5f5f5] hover:bg-[#e5e5e5] rounded-[4px] p-[10px] flex flex-col hover:scale-[1.04] hover:shadow-lg transition-all duration-300">
                    <div className="relative w-full aspect-square rounded-[4px] overflow-hidden mb-[10px] bg-white">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover select-none"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />

                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`Add ${product.name} to wishlist`}
                        className="absolute top-[10px] right-[10px] z-[1] w-[26px] h-[26px] rounded-full bg-white flex items-center justify-center shadow-sm cursor-pointer hover:scale-105 transition"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="w-[14px] h-[14px]"
                          fill={isLiked ? "#000000" : "none"}
                          stroke="#000000"
                          strokeWidth="1.8"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 20.25s-7.5-4.35-9.75-9.08C.63 7.75 2.78 4.5 6.38 4.5c2.03 0 3.74 1.07 4.62 2.48C11.88 5.57 13.59 4.5 15.62 4.5c3.6 0 5.75 3.25 4.13 6.67C17.5 15.9 12 20.25 12 20.25z"
                          />
                        </svg>
                      </button>
                    </div>

                    <h3 className="font-sans text-[12px] lg:text-[clamp(12px,0.83vw,16px)] font-normal text-[#333333] mb-[4px]">
                      {product.name}
                    </h3>

                    <div className="flex items-center gap-[5px] mb-[6px]">
                      <div className="flex items-center gap-[2px]">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <svg
                            key={star}
                            viewBox="0 0 20 20"
                            fill={star < 4 ? "#f4b400" : "#d4d4d4"}
                            className="w-[11px] h-[11px] lg:w-[clamp(11px,0.72vw,14px)] lg:h-[clamp(11px,0.72vw,14px)]"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                          </svg>
                        ))}
                      </div>
                      <span className="font-sans text-[11px] lg:text-[clamp(11px,0.72vw,14px)] text-[#666666]">
                        ( {product.rating} )
                      </span>
                    </div>

                    <p className="font-serif text-[18px] lg:text-[clamp(17px,1.25vw,24px)] font-bold text-black mb-[10px]">
                      {product.price}
                    </p>

                    <button className="mt-auto w-full bg-black text-white py-[10px] lg:py-[clamp(9px,0.72vw,14px)] rounded-[3px] text-[12px] lg:text-[clamp(12px,0.78vw,15px)] font-sans hover:bg-[#333333] transition cursor-pointer">
                      View Details
                    </button>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>
      </div>
    </section>
  )
}

export default Best
