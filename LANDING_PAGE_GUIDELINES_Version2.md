# Landing Page (Front / Brochure) Design Guidelines

Purpose
- Communicate the brand, craftsmanship, and services at a glance.
- Serve as an online brochure that converts visitors into contacts, quotes, or customers.
- Provide localized content (English + Lao) and scaleable support for additional languages.
- Be fast, accessible, and SEO-friendly.

Page goals (prioritized)
1. Immediate visual storytelling: show artisans and finished work.
2. Clear value proposition: who you are and what you do.
3. Showcase curated work or products (trust and quality).
4. Make it easy for visitors to contact/request a quote.
5. Support both Lao and English visitors with correct localization and SEO.

Top-level page structure (order of blocks)
1. Header (logo, nav, language switcher, contact)
2. Hero (large image, headline, short subhead, 1–2 CTAs)
3. Short About / Brand statement
4. Featured work / product highlights (3–6 items)
5. Process / How we work (3–4 steps with icons)
6. Portfolio / Gallery (grid + lightbox)
7. Services / Use cases (temples, architects, collectors)
8. Testimonials / Social proof (optional)
9. Primary CTA / Contact strip (sticky or near bottom)
10. Footer (contact details, address, social, sitemap)

Hero section — details
- Purpose: instant recognition and primary conversion (Request Quote / View Portfolio).
- Visual: full-width hero photo — artisan at work or a finished temple piece. Prefer real, high-quality photos.
- Text: concise headline (6–10 words), 1 short sentence subhead.
- CTAs:
  - Primary: “Request a Quote” (opens modal or contact page)
  - Secondary: “View Portfolio” (anchor to portfolio)
- Language: headline, subhead, and CTA labels must be localized.
- Mobile: shorter headline, optimized crop for focal point.

Recommended hero copy (examples)
- English:
  - Headline: "Preserving Lao Craftsmanship"
  - Subhead: "Hand-carved wood, sculpture, and pottery using classical Lao techniques."
  - CTA1: "Request a Quote" • CTA2: "View Portfolio"
- Lao (retain for native review):
  - Headline: "ຮັກສາມະຫັນທຸລະກຳລາວ"
  - Subhead: "ງານແກັກໄມ້, ປະຕິບັດ, ແລະ ດິນເຜີຍ ດ້ວຍວິທີດັ່ງເກົ່າ."
  - CTA1: "ຂໍໃບລາຄາ" • CTA2: "ເບິ່ງຜົນງານ"

Brand / Short intro
- 1–2 short paragraphs: mission + target customers (temples, architects, collectors).
- One sentence highlighting unique selling points: heritage, hand-made skill, export/commission capability, materials.

Featured work / product highlights
- Show 3–6 curated cards (image, title, 1-line description, link).
- Titles/descriptions localized.
- Cards should be selectable in admin to control order.

Process / Craftsmanship
- 3–4 step visual pipeline (e.g., Design → Hand-sculpt → Finish & Gild → Install).
- Use icons + 1–2 line descriptions per step.
- Mention typical lead time for commissions.

Portfolio / Gallery
- Responsive image grid with consistent aspect ratio.
- Click opens lightbox carousel with localized captions and metadata (material, size, year).
- Lazy-load images and use responsive formats.

Services / Who we serve
- List core services:
  - Temple decoration & restoration
  - Custom architectural elements (doors, panels)
  - Sculptures & statues (religious & decorative)
  - Restoration & conservation
- Short bullets per item; consider download link for PDF catalog (per-language).

Contact / Primary CTA
- Prominent form or contact modal:
  - Fields: name, contact method (phone/email/WhatsApp), project type, brief description, locale.
  - Optional file upload for references (images).
- Provide alternate quick-contact options: telephone (click-to-call), WhatsApp, email, visit workshop (map).
- Show estimated response time (e.g., "We reply within 48 hours").

Footer
- Address, phone, email, opening hours.
- Language switcher (persisting locale).
- Small sitemap and social links.
- Copyright and legal.

Localization (English + Lao + future languages)
- Use path-based locales for SEO: /en, /lo (or subdomains).
- Localize:
  - All UI strings
  - Hero/headlines and metadata (title, description)
  - Product/portfolio captions and image alt text
  - Contact form labels and validation messages
- Workflow:
  - Start with locale JSON files + translations stored in CMS or product records
  - For scale, integrate localization platform (Lokalise, Crowdin)
- Fallbacks: if a translation is missing, fall back to the primary language and mark the content as untranslated to editors.

SEO & metadata
- Per-locale meta title and meta description.
- Use hreflang tags linking to alternate locales.
- Include Open Graph tags (og:title, og:description, og:image) per locale.
- Include structured data:
  - Organization (local business data)
  - Product or CreativeWork for key portfolio pieces
- Generate sitemap.xml with locale alternates.
- Pre-render critical pages (SSG) and use incremental revalidation for updates.

Performance & images
- Store originals in S3/Cloudinary; serve via CDN with automatic resizing and format conversion (WebP/AVIF).
- Use responsive srcset/sizes or Next.js <Image> with loader.
- Lazy-load non-critical images.
- Aim Lighthouse Perf >= 90:
  - Optimize largest contentful paint (LCP) — compress hero image and serve appropriate sizes
  - Minimize render-blocking CSS/JS
  - Use caching and CDN

Accessibility (A11y)
- Semantic HTML: header, nav, main, footer, headings in order.
- Keyboard-accessible navigation, modal, and lightbox.
- Alt text for every image—localize alt text.
- Color contrast ≥ 4.5:1 for body text.
- Focus indicators visible for interactive elements.
- Forms with labels and error messages (localized).

Design system & visuals
- Color palette (example):
  - Primary: deep teak brown #3B2F2F
  - Accent (gold): #C59A2A
  - Background: off-white #F9F7F4
- Typography:
  - Headings: elegant serif (Playfair Display, Merriweather) with Loa-compatible fallback
  - Body: readable sans (Inter) and Noto Sans Lao for Lao script
- Spacing: generous whitespace around images for gallery feel
- Components: hero, card, gallery grid, modal contact form, language switcher

Content model (homepage editable fields)
- site_name (per-locale)
- hero:
  - image (global or per-locale)
  - headline (per-locale)
  - subhead (per-locale)
  - primary_cta { label per-locale, type, target }
  - secondary_cta { label per-locale, type, target }
- about_block (rich text per-locale)
- featured_items: ordered list of product/portfolio IDs
- process_steps: array [{ icon, title per-locale, description per-locale }]
- gallery_images: array [{ image, caption per-locale, alt per-locale }]
- contact_block: phone, email, address, map_link, opening_hours
- seo: meta_title per-locale, meta_description per-locale, og_image

Design & content handoff checklist
- Copy: hero headline, subhead, CTAs, about paragraphs, step copy, featured items text (EN + LO)
- Images: hero, featured item images (high-res originals), gallery set, team/artisan photos
- Assets: logo SVG, social icons, preferred typefaces or fallbacks
- Metadata: per-locale meta titles, descriptions, og images
- Contact details: phone, WhatsApp, email, address, map link, opening hours

Analytics & tracking
- Track page views and CTA events (Request Quote, View Portfolio, WhatsApp click).
- Suggested tools:
  - Privacy-friendly: Plausible
  - Standard: Google Analytics 4
- Conversion tracking: funnel from landing → contact form submit
- Monitor performance and errors (Sentry) for production.

Legal & privacy
- Provide link to Privacy Policy and Terms (simple documents).
- If using cookies/analytics, show cookie notice and consent options (localized).
- If collecting files in contact form, state retention and usage.

Example HTML meta snippet (per-locale)
```html
<title>Preserving Lao Craftsmanship — [Company Name]</title>
<meta name="description" content="Hand-carved wood, sculpture, and pottery made using classical Lao techniques. Contact us for commissions and temple decoration." />
<link rel="alternate" href="https://example.com/en" hreflang="en" />
<link rel="alternate" href="https://example.com/lo" hreflang="lo" />
<meta property="og:title" content="Preserving Lao Craftsmanship — [Company Name]" />
<meta property="og:description" content="Hand-carved wood, sculpture, and pottery made using classical Lao techniques." />
<meta property="og:image" content="https://cdn.example.com/og-image-en.jpg" />
```

CMS vs Code-managed content
- CMS (recommended when non-technical editors exist):
  - Sanity / Strapi / Contentful: built-in localization, media library, role-based access
  - Pros: editors update copy, reorder featured items, upload images
  - Cons: additional integration and recurring cost
- Code-managed JSON (OK for small teams):
  - Keep content JSON in repo or simple data files
  - Pros: no extra infra, simple
  - Cons: requires developer to update content and translations

Localization workflow suggestion
- Start: admin UI or repo-managed JSON for translations
- Later: add a translation platform (Lokalise/Crowdin) and connect to CI/CD
- Always review Lao copy with a native reviewer to ensure script, diacritics, and tone are correct

Launch checklist (pre-release)
- [ ] Localized meta titles/descriptions present
- [ ] Hero images optimized and responsive
- [ ] Contact form working + spam protection (honeypot / reCAPTCHA optional)
- [ ] Language switcher updates page URL (or persistent locale)
- [ ] Sitemap and hreflang set correctly
- [ ] Analytics installed and CTAs tracked
- [ ] Accessibility basics checked (contrast, keyboard nav, alt text)
- [ ] Performance benchmarked (Lighthouse)
- [ ] Privacy policy and cookie notice deployed

KPIs to monitor after launch
- Bounce rate and time on page
- Click-through rate on primary CTA (Request Quote)
- Number of quote requests or contact submissions
- Organic search queries and traffic for local keywords
- Engagement with gallery / portfolio (lightbox opens)

Implementation options (quick wins)
- Fast MVP: static SSG page in Next.js with localized JSON + admin-managed JSON for content; Hero and featured items editable in admin.
- Better: Next.js + headless CMS (Sanity) with localized content models and media library.
- Pro: same as Better + PostgreSQL + custom admin, path-based localized routes (/en, /lo), CDN media, NextAuth for admin security.

Next steps (actionable)
1. Prepare wireframes for desktop and mobile hero + featured block.
2. Collect/choose hero + portfolio images (high-res originals).
3. Draft localized copy for hero, about, and featured items (EN + LO).
4. Choose implementation: CMS (Sanity) vs JSON in repo.
5. Implement SSG landing page with localized meta tags and language routing.

Notes specific to Lao script and audience
- Use Noto Sans Lao or equivalent for body text on Lao pages for correct rendering.
- Verify text length and layout (Lao may be shorter or longer in some elements).
- Many Lao customers use mobile + WhatsApp — surface phone/WhatsApp prominently.
- Ensure map/address formatting conforms to local conventions.

Contact
- If you’d like, I can:
  - Create a visual wireframe (desktop + mobile).
  - Scaffold a bilingual Next.js landing page (Tailwind CSS or plain CSS).
  - Write the full localized copy for each section (EN + LO).
  - Produce a headless CMS schema (Sanity/Strapi) for homepage content.
Pick the item you want next and I’ll scaffold the files or deliver the asset.
