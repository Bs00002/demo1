# Enterprise IT Company Website

A premium, production-ready enterprise technology company website built with React, Tailwind CSS, and Motion. Featuring sophisticated animations, professional content, refined UI/UX, and a fully functional admin panel with localStorage support.

## 🎨 Design Features

- **Professional Dark Theme**: Sophisticated slate-950 backgrounds with blue/purple gradients
- **Premium Animations**: Animated gradient orbs, hover effects, and smooth transitions
- **Enhanced Typography**: Carefully balanced hierarchy with improved spacing and readability
- **Responsive Design**: Mobile-first approach optimized for all devices
- **Enterprise Polish**: Clean, minimal design language with premium hover effects
- **Realistic Content**: Industry-specific copy for FinTech, Healthcare, Retail, and SaaS

## 📋 Project Overview

This is a **production-ready enterprise website** with realistic content and professional polish:

### Homepage Sections

1. **Hero Section** - Premium hero with animated gradients, key metrics, and dual CTAs
2. **Services** - 6 detailed service offerings with enhanced hover effects
3. **Solutions** - Enterprise and growth-stage solutions with SLAs
4. **About Us** - Company story with animated statistics
5. **Case Studies** - 4 real-world scenarios (FinTech, Healthcare, Retail, SaaS)
6. **Careers** - Open positions, benefits, and company culture
7. **Contact** - Professional contact form with channels
8. **Footer** - Comprehensive footer with compliance info
9. **Navigation** - Smart navbar with scroll-based transparency
10. **Admin Panel** - Full CRUD operations with localStorage persistence

## 🚀 Tech Stack

### Frontend
- **React 18.3.1** - UI library
- **Tailwind CSS 4.1** - Utility-first CSS framework
- **Motion (Framer Motion) 12.23** - Animation library
- **Lucide React** - Icon library
- **TypeScript** - Type safety

### Backend (Optional)
- **Node.js + Express** - Backend server
- **SQLite** - Database

### Build Tools
- **Vite 6.3** - Build tool and dev server
- **npm** - Package manager (npm only, no pnpm)

## 📦 Installation & Setup

### Prerequisites
- **Node.js 18 or higher**
- **npm** (no pnpm)

### Quick Start (Frontend Only)

```bash
# 1. Clone the repository
git clone <repository-url>
cd <project-folder>

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The frontend will run on **http://localhost:5173**

### Full Stack Setup (Frontend + Backend)

```bash
# 1. Clone and install
git clone <repository-url>
cd <project-folder>
npm install

# 2. Run both frontend and backend concurrently
npm run dev:full
```

This will start:
- **Backend**: http://localhost:3001
- **Frontend**: http://localhost:5173 or http://localhost:5174

### Running Services Separately

```bash
# Terminal 1: Backend
npm run server

# Terminal 2: Frontend
npm run dev
```

### Production Build

```bash
# Build frontend for production
npm run build

# Preview production build
npm run preview
```

### Admin Panel Access

- **URL**: http://localhost:5173 (navigate to #/admin)
- **Email**: admin@astracore.io
- **Password**: demo123

**Note**: Admin data is stored in browser **localStorage** and persists across sessions. This is perfect for demos and prototypes without backend infrastructure.

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── Hero.tsx              # Premium hero section
│   │   │   ├── Services.tsx          # 6 services with hover effects
│   │   │   ├── CaseStudies.tsx       # Case studies section
│   │   │   ├── Navbar.tsx            # Navigation bar
│   │   │   ├── Footer.tsx            # Footer component
│   │   │   └── ui/                   # Shadcn UI components
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── ServicesPage.tsx
│   │   │   ├── CaseStudiesPage.tsx
│   │   │   ├── AdminPage.tsx         # Main admin dashboard
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.tsx
│   │   │       ├── AdminServices.tsx # Add/Edit/Delete services
│   │   │       ├── AdminLogin.tsx
│   │   │       └── AdminPages.tsx
│   │   ├── lib/
│   │   │   └── api.ts                # API client
│   │   └── App.tsx                   # Main app component
│   ├── config/
│   │   ├── brand.config.ts           # Brand configuration
│   │   └── pageTitles.ts             # SEO page titles
│   └── styles/
│       ├── globals.css
│       ├── theme.css
│       └── tailwind.css
├── server/
│   ├── index.js                      # Express server
│   ├── db/
│   │   └── init.js                   # Database initialization
│   ├── routes/                       # API routes
│   └── middleware/                   # Express middleware
├── package.json                      # Dependencies
├── vite.config.ts                    # Vite configuration
└── README.md                         # This file
```

## 🎯 Key Features

### Admin Panel
- ✅ Add, Edit, Delete services (stored in localStorage)
- ✅ Publish/Draft status management
- ✅ Tag management for services
- ✅ Real-time UI updates
- ✅ Beautiful modal forms
- ✅ Confirmation dialogs

### Design & UX
- ✅ Premium, enterprise-grade visual design
- ✅ Animated gradient orbs and floating elements
- ✅ Smooth hover transitions with scale and color effects
- ✅ Professional elevation and shadow effects
- ✅ Refined typography with proper hierarchy
- ✅ Realistic, industry-appropriate content
- ✅ Consistent color palette

### Technical
- ✅ Fully responsive (mobile-first approach)
- ✅ SEO-optimized with meta tags and structured data
- ✅ Dynamic page titles based on route
- ✅ localStorage persistence for admin data
- ✅ Performance-optimized animations
- ✅ Reusable component architecture
- ✅ TypeScript for type safety
- ✅ Smooth scroll behavior

## 🎨 Color Palette

- **Primary**: Blue-600 (#2563EB) - Main CTAs and accents
- **Background**: Slate-950 (#020617) - Primary background
- **Surface**: Slate-900 (#0f172a) - Cards and surfaces
- **Text**: White (#ffffff) - Headings, Gray-400 - Body text
- **Accents**: Blue-400 (#60A5FA) - Highlights and links
- **Gradients**: Blue-500 to Purple-500 - Premium effects

## 📱 Responsive Design

- **Mobile**: < 640px - Single column, optimized touch targets
- **Tablet**: 640px - 1024px - Two column layouts
- **Desktop**: > 1024px - Full three column layouts

Tested on:
- ✅ iPhone SE, 12, 14, 15 Pro
- ✅ iPad and iPad Pro
- ✅ Android devices (Chrome, Firefox)
- ✅ Desktop (Chrome, Firefox, Safari, Edge)

## 🔄 Animation Details

All animations use Motion (Framer Motion) with:
- Fade-up effects on scroll (using `useInView`)
- Stagger animations for lists
- Hover micro-interactions
- Scale and translate transforms
- Duration: 300-600ms
- Easing: ease-in-out

## 💾 Data Persistence

**Services Admin Panel** uses browser localStorage for demo purposes:
- Data key: `admin_services`
- Persists across browser sessions
- No backend required for demo
- Perfect for client presentations

To switch to API backend, update `AdminServices.tsx` to use API calls.

## 🚀 Deployment

### Vercel (Recommended for Frontend Only)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

## 📝 Environment Variables

Create a `.env` file in the project root (optional):

```env
VITE_API_URL=http://localhost:3001/api
NODE_ENV=development
```

## 🤝 Contributing

Feel free to customize:
- Colors in `default_shadcn_theme.css`
- Branding in `src/config/brand.config.ts`
- Content in component files
- Page titles in `src/config/pageTitles.ts`

## 📞 Support & Contact

For questions or customization, contact: sales@astracore.io

## 📄 License

This project is provided as-is for demonstration purposes.

### Admin Login
- URL: http://localhost:5174/admin/login
- Email: admin@astracore.io
- Password: demo123

## 📁 Folder Structure

```
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── Hero.tsx          # Hero section
│   │   │   ├── Services.tsx      # Services section
│   │   │   ├── Solutions.tsx     # Solutions section
│   │   │   ├── About.tsx         # About section with counters
│   │   │   ├── CaseStudies.tsx   # Case studies section
│   │   │   ├── Careers.tsx       # Careers section
│   │   │   ├── Contact.tsx       # Contact form section
│   │   │   └── Footer.tsx        # Footer component
│   │   └── App.tsx               # Main app component
│   └── styles/
│       └── theme.css             # Theme variables and base styles
├── package.json                  # Dependencies
└── README.md                     # This file
```

## 🎯 Features

### Design & UX
- ✅ Premium, enterprise-grade visual design
- ✅ Refined typography hierarchy with proper weight and spacing
- ✅ Subtle, performance-optimized animations
- ✅ Consistent color palette with professional restraint
- ✅ Realistic, industry-appropriate content
- ✅ Professional hover states and micro-interactions

### Technical
- ✅ Fully responsive (mobile-first approach)
- ✅ SEO-friendly semantic HTML structure
- ✅ Optimized performance and fast loading
- ✅ Reusable component architecture
- ✅ Clean, maintainable code with TypeScript
- ✅ Smooth scroll behavior with smart navbar
- ✅ Animated counters with intersection observers
- ✅ Accessible markup and focus states

## 🎨 Color Palette

- **Primary**: Blue-600 (#2563EB) for CTAs and accents
- **Background**: Slate-950 (#020617) and Slate-900 (#0f172a)
- **Surface**: Slate-900/50 with subtle borders (white/5)
- **Text**: White (#ffffff) for headings, Gray-400 for body
- **Accents**: Blue-400 (#60A5FA) for links and highlights
- **Subtle Effects**: Blue-500/5 to Blue-500/10 for glows and backgrounds

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔄 Animation Details

All animations use Motion (Framer Motion) with:
- Fade-up effects on scroll (using `useInView`)
- Stagger animations for lists
- Hover micro-interactions
- Smooth transitions (300ms duration)

## 🛠️ Customization

### Changing Colors
Edit the gradient colors in component files or add custom CSS variables in `src/styles/theme.css`

### Adding Sections
Create new components in `src/app/components/` and import them in `App.tsx`

### Modifying Content
Update text, images, and data arrays within each component file

## 📄 License

This project is proprietary. All rights reserved.

## 👨‍💻 Developer

Developed by [Your Name/Company]

## 🚀 Phase 2 (Upcoming)

Phase 2 will include:
- Backend with PHP
- MySQL Database
- Admin Dashboard
- CRUD operations for:
  - Services
  - Pages
  - Blog posts
  - Case studies
- Secure authentication system
- White-label capabilities

## 📞 Support

For questions or support, contact: contact@yourcompany.com

---

**Note**: This is a demo version (Phase 1). Full production version with backend will be delivered in Phase 2 after approval.
