export default function Process({ t }: { t: any }) {
  return (
    <section className="py-24 bg-[#F7F7F0] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#C8A45A]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#7C1E1E]/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-[#4B2E16] uppercase tracking-wider shadow-sm">
              Our Process
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A223D] mb-6">
            {t.process.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#C8A45A] to-[#7C1E1E] mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {t.process.steps.map((step: any, index: number) => (
            <div key={index} className="relative">
              {/* Connecting line */}
              {index < 3 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-gradient-to-r from-[#C8A45A] to-transparent"></div>
              )}
              
              <div className="text-center relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-[#4B2E16] to-[#7C1E1E] text-[#C8A45A] rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-xl transform hover:scale-110 transition-transform">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#1A223D]">{step.title}</h3>
                <p className="text-[#4B2E16]/80 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <div className="inline-block bg-white px-8 py-4 rounded-full shadow-lg border border-[#C8A45A]/20">
            <p className="text-sm text-[#4B2E16] italic flex items-center gap-2">
              <svg className="w-5 h-5 text-[#C8A45A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {t.process.lead_time}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
