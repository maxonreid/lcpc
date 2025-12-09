import Link from 'next/link'
import Image from 'next/image'
import type { Locale } from '@/lib/i18n'

export default function Header({ t, locale }: { t: any; locale: Locale }) {
  const otherLocale = locale === 'en' ? 'lo' : 'en'

  return (
    <header className="sticky top-0 z-50 bg-[#4B2E16] text-white shadow-lg backdrop-blur-sm bg-opacity-95">
      <nav className="container mx-auto px-4 py-5 flex items-center justify-between">
        <Link href={`/${locale}`} className="flex items-center gap-3 group">
          <div className="w-12 h-12 relative overflow-hidden rounded-lg transform group-hover:scale-110 transition-transform">
            <Image 
              src="/images/logo.png" 
              alt="Lao Crafts Logo"
              width={48}
              height={48}
              className="object-contain"
            />
          </div>
          <span className="text-2xl font-bold text-[#C8A45A]">Lao Crafts</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="hover:text-[#C8A45A] transition-colors relative group">
            {t.nav.about}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C8A45A] group-hover:w-full transition-all"></span>
          </a>
          <a href="#portfolio" className="hover:text-[#C8A45A] transition-colors relative group">
            {t.nav.portfolio}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C8A45A] group-hover:w-full transition-all"></span>
          </a>
          <a href="#services" className="hover:text-[#C8A45A] transition-colors relative group">
            {t.nav.services}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C8A45A] group-hover:w-full transition-all"></span>
          </a>
          <a href="#contact" className="hover:text-[#C8A45A] transition-colors relative group">
            {t.nav.contact}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C8A45A] group-hover:w-full transition-all"></span>
          </a>
          <Link
            href={`/${otherLocale}`}
            className="px-4 py-2 border-2 border-[#C8A45A] text-[#C8A45A] rounded-lg hover:bg-[#C8A45A] hover:text-[#4B2E16] transition-all font-semibold"
          >
            {otherLocale.toUpperCase()}
          </Link>
        </div>
      </nav>
    </header>
  )
}
