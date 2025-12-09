import { getTranslations, type Locale, locales } from '@/lib/i18n'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Featured from '@/components/Featured'
import Process from '@/components/Process'
import Services from '@/components/Services'
import Gallery from '@/components/Gallery'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const locale = lang as Locale
  const t = getTranslations(locale)

  return (
    <main className="min-h-screen">
      <Header t={t} locale={locale} />
      <Hero t={t} />
      <About t={t} />
      <Featured t={t} />
      <Process t={t} />
      <Gallery t={t} />
      <Services t={t} />
      <Contact t={t} />
      <Footer t={t} />
    </main>
  )
}
