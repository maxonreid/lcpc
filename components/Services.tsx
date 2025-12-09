export default function Services({ t }: { t: any }) {
  const icons = ['🏛️', '🎨', '🗿', '⚱️']
  
  return (
    <section id="services" className="py-24 bg-[#F7F7F0]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-[#4B2E16] uppercase tracking-wider shadow-sm">
              What We Do
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A223D] mb-6">
            {t.services.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#C8A45A] to-[#7C1E1E] mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {t.services.list.map((service: any, index: number) => (
            <div 
              key={index} 
              className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#C8A45A]/10 hover:border-[#C8A45A]/30 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#C8A45A]/10 to-transparent rounded-bl-full transform translate-x-8 -translate-y-8"></div>
              
              <div className="relative z-10">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#C8A45A]/20 to-[#7C1E1E]/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform text-3xl">
                    {icons[index]}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-[#1A223D] group-hover:text-[#C8A45A] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[#4B2E16]/80 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
