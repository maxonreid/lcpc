# Fast MVP - Bilingual Landing Page

This is a static Next.js landing page with JSON-based translations for English and Lao.

## Structure

- `/app/[lang]/` - Dynamic locale routing (supports `/en` and `/lo`)
- `/locales/` - JSON translation files
- `/components/` - Reusable UI components
- `/lib/` - Utility functions and fonts

## Running Locally

```bash
npm run dev
```

Visit:
- English: http://localhost:3000/en
- Lao: http://localhost:3000/lo

## Building for Production

```bash
npm run build
npm start
```

## Features

✅ Bilingual support (EN/LO) with path-based routing  
✅ SEO-optimized with localized metadata  
✅ Responsive design with Tailwind CSS  
✅ Static generation for fast performance  
✅ Noto Sans Lao font for proper Lao script rendering  
✅ All sections from guidelines: Hero, About, Featured, Process, Gallery, Services, Contact, Footer

## Editing Content

Edit the translation files in `/locales/`:
- `en.json` - English content
- `lo.json` - Lao content

## Next Steps

1. Replace placeholder images with actual photos
2. Add real contact details (phone, email, WhatsApp)
3. Implement contact form backend
4. Add image lightbox for gallery
5. Deploy to Vercel/Netlify
