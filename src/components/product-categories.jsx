import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

function ProductCategory() {
  const categories = [
    { name: "Bracelet", image: "/images/bracelet.png" },
    { name: "Anklets", image: "/images/anklet.png" },
    { name: "Tree", image: "/images/tree.png" },
    { name: "Pendants", image: "/images/necklace.png" },
    { name: "Vedic Stones", image: "/images/stones.png" },
    { name: "Pyramids", image: "/images/pyramid.png" },
    { name: "Crystal Bracelets", image: "/images/bracelet.png" },
    { name: "Gemstone Anklets", image: "/images/anklet.png" },
    { name: "Money Trees", image: "/images/tree.png" },
    { name: "Vedic Pendants", image: "/images/necklace.png" },
    { name: "Healing Stones", image: "/images/stones.png" },
    { name: "Energy Pyramids", image: "/images/pyramid.png" },
  ]

  return (
    <section className="w-full bg-white py-[44px] sm:py-[60px] lg:py-[clamp(52px,4.8vw,92px)]">
      <div className="site-container">
        <h2 className="font-serif text-[24px] sm:text-[30px] lg:text-[clamp(26px,2.08vw,40px)] font-bold text-black mb-[24px] sm:mb-[30px] lg:mb-[clamp(24px,2.1vw,42px)]">
          Products Categories
        </h2>

        <Swiper
          modules={[Autoplay, Pagination]}
          rewind={true}
          grabCursor={true}
          autoplay={{
            delay: 2800,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          spaceBetween={12}
          slidesPerView={2}
          breakpoints={{
            640: {
              slidesPerView: 3,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 6,
              spaceBetween: 20,
            },
          }}
          className="category-swiper w-full !py-[14px] !px-[6px]"
        >
          {categories.map((category) => (
            <SwiperSlide key={category.name} className="!h-auto hover:z-[10]">
              <div className="group relative hover:z-[10] h-full w-full min-h-[175px] sm:min-h-[200px] lg:min-h-[clamp(185px,13.5vw,260px)] px-[12px] py-[18px] bg-[#f5f5f5] hover:bg-[#e5e5e5] flex flex-col items-center justify-center gap-[12px] sm:gap-[14px] lg:gap-[clamp(12px,1vw,20px)] rounded-[4px] cursor-pointer hover:scale-[1.04] hover:shadow-lg transition-all duration-300">
                <div className="relative w-[96px] h-[96px] sm:w-[112px] sm:h-[112px] lg:w-[clamp(96px,8.59vw,165px)] lg:h-[clamp(96px,8.59vw,165px)] rounded-full overflow-hidden shrink-0">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover select-none"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                </div>

                <h3 className="font-serif text-[14px] sm:text-[15px] lg:text-[clamp(14px,0.94vw,18px)] font-bold text-[#333333] group-hover:text-black text-center transition-colors duration-300">
                  {category.name}
                </h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default ProductCategory
