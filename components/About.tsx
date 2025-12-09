export default function About({ t }: { t: any }) {
  return (
    <section id="about" className="py-24 bg-[#F7F7F0]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-[#E8F0E5] rounded-full text-sm font-semibold text-[#4B2E16] uppercase tracking-wider">
              Our Story
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A223D] mb-6">
            {t.about.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#C8A45A] to-[#7C1E1E] mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-[#4B2E16] leading-relaxed">
            <p className="text-xl first-letter:text-6xl first-letter:font-bold first-letter:text-[#C8A45A] first-letter:mr-2 first-letter:float-left">
              {t.about.paragraph1}
            </p>
            <p>{t.about.paragraph2}</p>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#C8A45A]/20 to-[#7C1E1E]/20 rounded-2xl blur-xl"></div>
            <div className="relative rounded-2xl shadow-xl overflow-hidden border-4 border-white">
              <img 
                src="/images/about.jpg" 
                alt="Lao Crafts - Traditional weaving and craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-lg shadow-md border border-[#C8A45A]/20">
                <div className="text-3xl mb-2">🏛️</div>
                <h3 className="font-bold text-sm text-[#1A223D] mb-1">Temple Restoration</h3>
                <p className="text-xs text-[#4B2E16]/70">Preserving heritage</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md border border-[#C8A45A]/20">
                <div className="text-3xl mb-2">✋</div>
                <h3 className="font-bold text-sm text-[#1A223D] mb-1">Handcrafted</h3>
                <p className="text-xs text-[#4B2E16]/70">Traditional techniques</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-md border border-[#C8A45A]/20">
                <div className="text-3xl mb-2">🌍</div>
                <h3 className="font-bold text-sm text-[#1A223D] mb-1">Global Reach</h3>
                <p className="text-xs text-[#4B2E16]/70">Worldwide service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
