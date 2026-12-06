This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

```
website
├─ AGENTS.md
├─ app
│  ├─ (services)
│  │  ├─ apartment-movers-in-dubai
│  │  │  └─ page.tsx
│  │  ├─ furniture-movers-in-dubai
│  │  │  └─ page.tsx
│  │  ├─ furniture-storage-in-dubai
│  │  │  └─ page.tsx
│  │  ├─ house-movers-in-dubai
│  │  │  └─ page.tsx
│  │  ├─ local-movers-in-dubai
│  │  │  └─ page.tsx
│  │  ├─ office-movers-in-dubai
│  │  │  └─ page.tsx
│  │  └─ villa-movers-in-dubai
│  │     └─ page.tsx
│  ├─ favicon.ico
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ template.tsx
├─ components
│  ├─ blog
│  │  ├─ blog-cards.tsx
│  │  ├─ blog-parts.tsx
│  │  └─ types.ts
│  ├─ contact
│  │  ├─ contact-illustration.tsx
│  │  ├─ contact-section.tsx
│  │  └─ types.ts
│  ├─ content-section
│  │  ├─ content-grid.tsx
│  │  └─ types.ts
│  ├─ faq
│  │  ├─ faq-accordion.tsx
│  │  ├─ faq-schema.tsx
│  │  └─ types.ts
│  ├─ GoogleReviewCard.tsx
│  ├─ icons
│  │  └─ social.tsx
│  ├─ image-text
│  │  ├─ image-text-overlap.tsx
│  │  └─ types.ts
│  ├─ included
│  │  ├─ included-content.tsx
│  │  ├─ included-icons.tsx
│  │  └─ included-illustrated.tsx
│  ├─ layout
│  │  ├─ desktop-nav.tsx
│  │  ├─ footer.tsx
│  │  ├─ header.tsx
│  │  ├─ logo.tsx
│  │  ├─ mobile-menu.tsx
│  │  ├─ nav-link.tsx
│  │  └─ social-links.tsx
│  ├─ pricing
│  │  ├─ pricing-list.tsx
│  │  └─ types.ts
│  ├─ process
│  │  ├─ process-icons.tsx
│  │  ├─ process-route.tsx
│  │  └─ types.ts
│  ├─ quote
│  │  ├─ quote-form.tsx
│  │  └─ quote-v2.tsx
│  ├─ ReviewsSection.tsx
│  ├─ service
│  │  └─ blocks.tsx
│  ├─ services
│  │  ├─ service-card.tsx
│  │  └─ services-section.tsx
│  ├─ trust
│  │  ├─ trust-bar-marquee.tsx
│  │  └─ trust-items.tsx
│  ├─ ui
│  │  ├─ button.tsx
│  │  └─ media-box.tsx
│  └─ why-choose-us
│     ├─ types.ts
│     └─ why-split.tsx
├─ content
│  ├─ about-us.md
│  ├─ al-ain-final-page.md
│  ├─ contact-us.md
│  ├─ Fujairah-final-content.md
│  ├─ movers-in-ajman-final-content.md
│  ├─ privacy-policy.md
│  ├─ SHOO-Abu-Dhabi-Final-Page-Content.md
│  ├─ SHOO-Ras-Al-Khaimah-Final-Content.md
│  └─ SHOO-Sharjah-Page-Annotated.md
├─ eslint.config.mjs
├─ lib
│  ├─ blog.ts
│  ├─ ConvertFaqsInRaw.tsx
│  ├─ furniture-movers-in-dubai-final.md
│  ├─ furniture_storage_in_dubai_final_content.md
│  ├─ GenerateFaqSchema.ts
│  ├─ local-movers-in-dubai-final.md
│  ├─ navigation.ts
│  ├─ shoo-apartment-movers-dubai-final-content.md
│  ├─ SHOO-House-Movers-Dubai-Final.md
│  ├─ SHOO-Office-Movers-Dubai-FINAL copy.md
│  ├─ SHOO-Office-Movers-Dubai-FINAL.md
│  ├─ site.ts
│  ├─ utils.ts
│  └─ villa-movers-in-dubai-FINAL.md
├─ next.config.ts
├─ package.json
├─ pnpm-lock.yaml
├─ pnpm-workspace.yaml
├─ public
│  ├─ ava
│  │  ├─ 11.jpg
│  │  ├─ 19.jpg
│  │  ├─ 22.jpg
│  │  ├─ 29.jpg
│  │  ├─ 32.jpg
│  │  ├─ 44.jpg
│  │  ├─ 54.jpg
│  │  ├─ 68.jpg
│  │  ├─ 86.jpg
│  │  └─ 90.jpg
│  ├─ design
│  │  ├─ colors.png
│  │  ├─ header & footer.png
│  │  └─ typography.png
│  ├─ file.svg
│  ├─ fonts
│  │  ├─ GoogleSansFlex-Black.woff2
│  │  ├─ GoogleSansFlex-Bold.woff2
│  │  ├─ GoogleSansFlex-Regular.woff2
│  │  └─ GoogleSansFlex-SemiBold.woff2
│  ├─ globe.svg
│  ├─ google-icon.svg
│  ├─ hero
│  │  ├─ hero-1.jpg
│  │  ├─ hero-2.jpg
│  │  ├─ hero-3.jpg
│  │  └─ hero-4.jpg
│  ├─ movers-and-packers-background.svg
│  ├─ movers-in-dubai-shoo-movers-and-packers.jpg
│  ├─ next.svg
│  ├─ shoo-movers-and-packers-in-dubai-truck.jpg
│  ├─ shoo-movers-and-packers-logo-white.svg
│  ├─ shoo-movers-and-packers-logo.svg
│  ├─ shoo-movers-truck.webp
│  ├─ vercel.svg
│  └─ window.svg
├─ README.md
└─ tsconfig.json

```