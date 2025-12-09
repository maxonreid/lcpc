import { Noto_Sans_Lao, Noto_Serif_Lao, Lato, Playfair_Display } from 'next/font/google'

export const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const lato = Lato({
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
  weight: ['300', '400', '700', '900'],
})

export const notoSerifLao = Noto_Serif_Lao({
  subsets: ['lao'],
  variable: '--font-noto-serif-lao',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const notoSansLao = Noto_Sans_Lao({
  subsets: ['lao'],
  variable: '--font-noto-lao',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})
