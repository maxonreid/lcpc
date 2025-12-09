export default function Gallery({ t }: { t: any }) {
  const galleryImages = [
    'https://images.unsplash.com/photo-1605883705077-8d3d3cebe78c?w=600&q=80',
    'https://images.unsplash.com/photo-1604608672516-f1b3f4abf0dc?w=600&q=80',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80',
    'https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?w=600&q=80',
    'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&q=80',
    'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=600&q=80',
    'https://images.unsplash.com/photo-1609554496796-c345a5335ceb?w=600&q=80',
    'https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=600&q=80',
  ]

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-[#E8F0E5] rounded-full text-sm font-semibold text-[#4B2E16] uppercase tracking-wider">
              Portfolio
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A223D] mb-6">
            {t.gallery.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#C8A45A] to-[#7C1E1E] mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="group relative aspect-square bg-cover bg-center rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
              style={{ backgroundImage: `url('${img}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A223D] via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-end justify-center pb-6">
                <button className="bg-white text-[#4B2E16] px-6 py-2 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform opacity-0 group-hover:opacity-100">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-gradient-to-r from-[#4B2E16] to-[#7C1E1E] text-white rounded-lg hover:shadow-xl transition-all font-semibold">
            View Full Portfolio
          </button>
        </div>
      </div>
    </section>
  )
}
