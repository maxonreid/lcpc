import type { Metadata } from 'next'
import { getTranslations, defaultLocale, type Locale } from '@/lib/i18n'
import { playfairDisplay, lato, notoSerifLao, notoSansLao } from '@/lib/fonts'
import '../globals.css'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang?: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const locale = (lang || defaultLocale) as Locale
  const t = getTranslations(locale)

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      languages: {
        en: '/en',
        lo: '/lo',
      },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      locale: locale === 'lo' ? 'lo_LA' : 'en_US',
    },
  }
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang?: string }>
}) {
  const { lang } = await params
  const locale = (lang || defaultLocale) as Locale

  return (
    <html 
      lang={locale} 
      className={`
        ${locale === 'lo' ? notoSerifLao.variable : playfairDisplay.variable}
        ${locale === 'lo' ? notoSansLao.variable : lato.variable}
      `}
    >
      <body className="antialiased font-body">
        {children}
      </body>
    </html>
  )
}
