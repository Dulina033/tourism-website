# WanderLust - Tourism Website

A modern tourism website built with Next.js, Tailwind CSS, and Framer Motion.

## Features

-  Modern UI/UX design
-  Fully responsive (mobile, tablet, desktop)
-  Smooth animations with Framer Motion
-  Dark mode support
-  SEO optimized
-  Component-based architecture
-  Clean folder structure

## Pages

- **Home** - Hero section, featured destinations, tour packages, testimonials, CTA
- **Destinations** - Grid of popular travel destinations
- **Tour Packages** - List of packages with filter by price
- **Package Details** - Detailed view with image gallery and booking form
- **Contact** - Contact form with Google Maps integration

## Technologies Used

- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React Icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
\`\`\`bash
git clone <your-repo-url>
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. Run the development server
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

\`\`\`
app/
├── components/          # Reusable components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── DestinationCard.tsx
│   ├── PackageCard.tsx
│   └── TestimonialCard.tsx
├── data/               # Mock data
│   └── mockData.ts
├── types/              # TypeScript types
│   └── index.ts
├── destinations/       # Destinations page
│   └── page.tsx
├── packages/           # Packages pages
│   ├── page.tsx
│   └── [id]/          
│       └── page.tsx
├── contact/            # Contact page
│   └── page.tsx
├── page.tsx            # Homepage
|── layout.tsx          # Root layout
└── globals.css         # Global styles
\`\`\`

## Deployment

This project can be deployed on Vercel, Netlify, or GitHub Pages.

### Deploy on Vercel

1. Push code to GitHub
2. Import project on Vercel
3. Deploy

## Author

Dulina Ranasinghe

## License

This project is created for technical assessment purposes.