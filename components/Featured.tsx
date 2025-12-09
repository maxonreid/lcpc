export default function Featured({ t }: { t: any }) {
  const images = [
    'https://scontent.fvte5-1.fna.fbcdn.net/v/t1.6435-9/123351380_3395272433884423_8817696586250132504_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeF6kZmHray93--cJ3NYqnohQBsE3Cf7AqVAGwTcJ_sCpSATfY15nTlT8WGCCdOJPJY_EFIPqeBtlDDegGaqVWsE&_nc_ohc=ospKqLN3kJoQ7kNvwHC2IK9&_nc_oc=AdkRwakHu3icguLTkhohoQhUVI9Umcik10eCN07c6BFs9NM3klsfme8L8NY1MioZMCY&_nc_zt=23&_nc_ht=scontent.fvte5-1.fna&_nc_gid=yfjshJUy3d_VQJNBNOV0Mw&oh=00_AfllF4ppY_mWCWpE7gftR2bXTzEwY0IJlOmSLAYNl3ogng&oe=695F4005',
    'https://www.traveladventures.org/countries/laos/images/laos-buddha-statues02.jpg',
    'https://www.vietvisiontravel.com/wp-content/uploads/2017/10/Laos-ceramics.jpg',
  ]

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-[#E8F0E5] rounded-full text-sm font-semibold text-[#4B2E16] uppercase tracking-wider">
              Showcase
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A223D] mb-6">
            {t.featured.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#C8A45A] to-[#7C1E1E] mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {t.featured.items.map((item: any, index: number) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#C8A45A]/10 hover:border-[#C8A45A]/30"
            >
              <div className="relative overflow-hidden">
                <div 
                  className="h-80 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url('${images[index]}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A223D]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 text-[#1A223D] group-hover:text-[#C8A45A] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#4B2E16]/80 leading-relaxed">{item.description}</p>
                <div className="mt-4 flex items-center text-[#C8A45A] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm">View Details</span>
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
