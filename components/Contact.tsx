export default function Contact({ t }: { t: any }) {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-[#E8F0E5] rounded-full text-sm font-semibold text-[#4B2E16] uppercase tracking-wider">
              Get in Touch
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A223D] mb-6">{t.contact.title}</h2>
          <p className="text-xl text-[#4B2E16]/80 max-w-2xl mx-auto">{t.contact.subtitle}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-[#C8A45A] to-[#7C1E1E] mx-auto mt-6"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-[#F7F7F0] p-8 md:p-10 rounded-2xl shadow-xl">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[#1A223D] mb-2">
                  {t.contact.form.name}
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg bg-white text-[#1A223D] border-2 border-transparent focus:border-[#C8A45A] focus:outline-none transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1A223D] mb-2">
                  {t.contact.form.contact}
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg bg-white text-[#1A223D] border-2 border-transparent focus:border-[#C8A45A] focus:outline-none transition-colors"
                  placeholder="email@example.com or phone"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1A223D] mb-2">
                  {t.contact.form.project_type}
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg bg-white text-[#1A223D] border-2 border-transparent focus:border-[#C8A45A] focus:outline-none transition-colors"
                  placeholder="e.g., Temple restoration"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#1A223D] mb-2">
                  {t.contact.form.message}
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-white text-[#1A223D] border-2 border-transparent focus:border-[#C8A45A] focus:outline-none transition-colors resize-none"
                  placeholder="Describe your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#7C1E1E] to-[#4B2E16] hover:from-[#7C1E1E]/90 hover:to-[#4B2E16]/90 text-white rounded-lg font-semibold transition-all shadow-xl hover:shadow-2xl transform hover:scale-[1.02]"
              >
                {t.contact.form.submit}
              </button>
              <p className="text-sm text-[#4B2E16]/70 text-center flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                {t.contact.response_time}
              </p>
            </form>
          </div>
          
          {/* Quick Contact Options */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#4B2E16] to-[#7C1E1E] p-8 md:p-10 rounded-2xl shadow-xl text-white">
              <h3 className="text-2xl font-bold mb-6 text-[#C8A45A]">Quick Contact</h3>
              <div className="space-y-4">
                <a 
                  href="#" 
                  className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all group"
                >
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{t.contact.whatsapp}</p>
                    <p className="text-sm text-white/70">Instant messaging</p>
                  </div>
                </a>
                
                <a 
                  href="tel:" 
                  className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all group"
                >
                  <div className="w-12 h-12 bg-[#C8A45A] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-[#4B2E16]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{t.contact.call}</p>
                    <p className="text-sm text-white/70">+856 XX XXX XXX</p>
                  </div>
                </a>
                
                <a 
                  href="#" 
                  className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all group"
                >
                  <div className="w-12 h-12 bg-[#C8A45A]/80 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-[#4B2E16]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{t.contact.visit}</p>
                    <p className="text-sm text-white/70">Vientiane, Lao PDR</p>
                  </div>
                </a>
              </div>
            </div>
            
            {/* Info Box */}
            <div className="bg-[#E8F0E5] p-8 rounded-2xl">
              <h4 className="font-bold text-[#1A223D] mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#C8A45A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Business Hours
              </h4>
              <p className="text-[#4B2E16]/80">Monday - Saturday: 8:00 AM - 5:00 PM</p>
              <p className="text-[#4B2E16]/80">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
