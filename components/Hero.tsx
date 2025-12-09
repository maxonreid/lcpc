export default function Hero({ t }: { t: any }) {
  return (
    <section className="relative min-h-[700px] flex items-center justify-center bg-[#F7F7F0]">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero.jpg')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A223D]/60 via-[#1A223D]/50 to-[#F7F7F0]" />
      
      <div className="relative z-10 container mx-auto px-4 text-center py-20">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-[#C8A45A]/20 backdrop-blur-sm border border-[#C8A45A]/40 rounded-full text-sm font-medium text-white">
              Traditional Lao Craftsmanship
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            {t.hero.headline}
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-10 max-w-3xl mx-auto drop-shadow-md leading-relaxed">
            {t.hero.subhead}
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="#contact"
              className="px-10 py-4 bg-[#7C1E1E] text-white rounded-lg hover:bg-[#7C1E1E]/90 transition-all font-semibold shadow-xl hover:shadow-2xl hover:scale-105"
            >
              {t.hero.cta_primary}
            </a>
            <a
              href="#portfolio"
              className="px-10 py-4 bg-white/95 backdrop-blur-sm text-[#4B2E16] rounded-lg hover:bg-white transition-all font-semibold shadow-xl hover:shadow-2xl hover:scale-105"
            >
              {t.hero.cta_secondary}
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
