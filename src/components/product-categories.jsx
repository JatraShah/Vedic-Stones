
function ProductCategory() {
  const categories = [
    { name: "Bracelet", image: "/images/bracelet.png" },
    { name: "Anklets", image: "/images/anklet.png" },
    { name: "Tree", image: "/images/tree.png" },
    { name: "Pendants", image: "/images/necklace.png" },
    { name: "Vedic Stones", image: "/images/stones.png" },
    { name: "Pyramids", image: "/images/pyramid.png" },
  ]

  return (
    <section className="w-full bg-white !py-[120px]">

      <div className="w-full !px-[6vw]">

        <h2 className="font-[Georgia,serif] text-[40px] font-bold text-black mb-[45px]">
          Products Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[25px]">

          {categories.map((category) => (
            <div
              key={category.name}
              className="w-full min-h-[260px] bg-[#f5f5f5] flex flex-col items-center justify-center gap-[20px] rounded-[4px] cursor-pointer hover:shadow-lg transition-all duration-300"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-[140px] h-[140px] rounded-full object-cover"
              />

              <h3 className="font-[Georgia,serif] text-[18px] font-bold text-[#444444] text-center">
                {category.name}
              </h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default ProductCategory

