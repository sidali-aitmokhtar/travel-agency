# Travel Agency Website

A modern, responsive static website for a travel agency built with React, TypeScript, and Tailwind CSS.

## Features

- ✈️ **Multiple Pages**: Home, About, Destinations, Tours, and Contact
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- 🔍 **SEO Optimized**: Meta tags, structured data, sitemap, and robots.txt
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- 🛠️ **Simple CMS**: Admin panel for managing content (destinations, tours, testimonials)
- ⚡ **Fast Performance**: Built with Vite for optimal loading times

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Tailwind CSS 4** - Styling
- **Vite** - Build tool

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── Header.tsx    # Navigation header
│   ├── Footer.tsx    # Site footer
│   ├── Layout.tsx    # Main layout wrapper
│   ├── SEO.tsx       # SEO component for meta tags
│   └── CMSAdmin.tsx  # CMS admin panel
├── pages/            # Page components
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Destinations.tsx
│   ├── Tours.tsx
│   ├── Contact.tsx
│   └── Admin.tsx
├── data/             # CMS data
│   └── cms.ts        # Content data structure
├── App.tsx           # Main app with routing
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## Pages

- **/** - Homepage with featured destinations and tours
- **/about** - About us page
- **/destinations** - Browse all travel destinations
- **/tours** - View tour packages
- **/contact** - Contact form and information
- **/admin** - CMS admin panel for content management

## SEO Features

- Dynamic meta tags per page
- Open Graph tags for social sharing
- Twitter Card support
- Structured data (JSON-LD)
- Sitemap.xml
- Robots.txt
- Semantic HTML

## CMS Admin Panel

Access the CMS admin panel at `/admin` to:
- View and manage destinations
- View and manage tours
- View and manage testimonials
- Update company settings
- Export data as JSON

*Note: In a production environment, this would connect to a backend API for persistent storage.*

## Customization

### Adding New Destinations

Edit `src/data/cms.ts` to add new destinations, tours, or testimonials.

### Styling

The project uses Tailwind CSS. Customize colors and styles in `src/index.css` or by modifying Tailwind classes in components.

### SEO

Update SEO information in:
- `index.html` - Base meta tags and structured data
- Individual page components - Page-specific SEO via the `SEO` component

## License

MIT
