import fs from 'fs'
import path from 'path'

export type Locale = 'en' | 'lo'

export const defaultLocale: Locale = 'en'
export const locales: Locale[] = ['en', 'lo']

export function getTranslations(locale: Locale) {
  const filePath = path.join(process.cwd(), 'locales', `${locale}.json`)
  const fileContents = fs.readFileSync(filePath, 'utf8')
  return JSON.parse(fileContents)
}

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale)
}
