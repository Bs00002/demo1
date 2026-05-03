# 🚀 Quick Start Guide - Enterprise IT Website

## Get Running in 2 Minutes

### Prerequisites
- Node.js 18 or higher
- npm (not pnpm)

### Step 1: Install & Run
```bash
npm install
npm run dev
```

### Step 2: Open Browser
- **Frontend**: http://localhost:5173
- **Auto-reload**: File changes refresh automatically

### Step 3: Access Admin Panel
1. Click "Admin" in navigation (top-right)
2. Or go to: http://localhost:5173/#/admin
3. Login with demo credentials:
   - Email: `admin@astracore.io`
   - Password: `demo123`

---

## 🎯 What You Can Do

### As a Visitor
- Browse the premium enterprise website
- View 6 services with hover effects
- Check 4 case studies with real-world scenarios
- Contact form (frontend only, no backend)
- Responsive design works on mobile/tablet/desktop

### As an Admin
- ✅ **Add Services**: Click "Add Service" button
- ✅ **Edit Services**: Click pencil icon on any service
- ✅ **Delete Services**: Click trash icon with confirmation
- ✅ **Manage Status**: Set services as Draft or Published
- ✅ **Add Tags**: Add technology tags (comma-separated)
- ✅ **Persist Data**: All changes saved to browser localStorage

---

## 📂 Key Project Files

```
src/
├── app/
│   ├── components/
│   │   ├── Hero.tsx              ← Premium hero section
│   │   ├── Services.tsx          ← 6 service cards
│   │   └── CaseStudies.tsx       ← Case studies
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AdminPage.tsx         ← Main admin dashboard
│   │   └── admin/
│   │       └── AdminServices.tsx ← Add/Edit/Delete services
│   ├── config/
│   │   └── pageTitles.ts         ← SEO page titles
│   └── App.tsx                   ← Main app with routing
└── styles/
    └── globals.css               ← Global styles
```

---

## 💡 Tips & Tricks

### Admin Panel Data
- **Stored in**: Browser localStorage
- **Key**: `admin_services`
- **Persists**: Across browser sessions
- **Export**: Open DevTools → Application → localStorage → admin_services
- **Reset**: Open DevTools console, run: `localStorage.removeItem('admin_services')`

### Development
- Hot reload enabled by default
- Tailwind classes auto-complete
- TypeScript strict mode enabled
- All console errors are helpful

### Customization
- **Colors**: Edit `default_shadcn_theme.css`
- **Brand**: Edit `src/config/brand.config.ts`
- **Content**: Edit component JSX files
- **Titles**: Edit `src/config/pageTitles.ts`

---

## 📊 Full Stack Setup (Optional)

If you want to run both frontend and backend:

```bash
# Start both together (requires server/index.js)
npm run dev:full

# Or start separately:
# Terminal 1
npm run server

# Terminal 2
npm run dev
```

Backend will run on: http://localhost:3001

---

## 🎨 What's Included

### Premium Design Features
✅ Animated gradient orbs with smooth transitions
✅ Hover effects with scale, glow, and color change
✅ Professional color palette (blue/purple on slate-950)
✅ Smooth animations throughout
✅ Beautiful admin panel
✅ Responsive design (mobile/tablet/desktop)

### Content
✅ Hero section with key metrics
✅ 6 services with tags and descriptions
✅ 4 real-world case studies
✅ Company information
✅ Contact section
✅ Admin dashboard

### Technical
✅ TypeScript for type safety
✅ React 18 with Hooks
✅ Tailwind CSS for styling
✅ Framer Motion for animations
✅ localStorage for admin data
✅ SEO meta tags
✅ Responsive design

---

## ✨ Highlight Features

1. **Admin Panel**: Full CRUD without backend
2. **localStorage**: Data persists across sessions
3. **Premium UI**: Enterprise-grade design
4. **Responsive**: Works on all devices
5. **Fast**: Vite dev server with hot reload
6. **SEO**: Meta tags + structured data

---

## 🐛 Troubleshooting

**Port 5173 already in use?**
```bash
npm run dev -- --port 5174
```

**Want to clear all admin data?**
Open DevTools Console and run:
```javascript
localStorage.removeItem('admin_services');
location.reload();
```

**Animations not smooth?**
- Check Chrome DevTools Performance tab
- Disable extensions (especially ad blockers)
- Try a different browser

---

## 📞 Support

For questions or customization:
- Email: sales@astracore.io
- Check README.md for comprehensive documentation
- See COMPLETION_CHECKLIST.md for all improvements

---

## 🎉 Ready to Impress Clients!

This demo is **client-ready** with:
- Premium design ✨
- Working admin panel 🎛️
- Responsive design 📱
- Fast performance ⚡
- Zero backend required 🚀

Happy presenting! 🙌
