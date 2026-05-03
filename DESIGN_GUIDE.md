# Design Guide & Customization

## 🎨 Color Palette

### Primary Colors
```css
Blue: #3B82F6 (rgb: 59, 130, 246)
Purple: #8B5CF6 (rgb: 139, 92, 246)
Cyan: #06B6D4 (rgb: 6, 182, 212)
Pink: #EC4899 (rgb: 236, 72, 153)
```

### Background Colors
```css
Slate-900: #0f172a
Slate-800: #1e293b
Black: #000000
```

### Text Colors
```css
White: #ffffff
Gray-300: #d1d5db
Gray-400: #9ca3af
```

### Gradient Combinations

**Primary Gradient** (Buttons, Headers)
```css
from-blue-600 to-purple-600
```

**Text Gradient** (Headlines)
```css
from-white via-blue-100 to-purple-200
from-white to-gray-400
from-blue-400 to-purple-400
```

**Background Gradients**
```css
from-slate-900 via-purple-900 to-slate-900
from-slate-900 to-slate-800
```

## 📐 Spacing System

### Container Max Width
```css
max-w-7xl (1280px)
```

### Section Padding
```css
py-32 (128px vertical)
px-6 lg:px-8 (24px mobile, 32px desktop horizontal)
```

### Component Spacing
```css
gap-6 (24px) - Grid gaps
gap-8 (32px) - Larger spacing
gap-12 (48px) - Section spacing
mb-16 (64px) - Section title margin
```

## 🎭 Typography

### Font Sizes (Tailwind Classes)
```css
Hero Headline: text-5xl md:text-7xl lg:text-8xl
Section Titles: text-4xl md:text-6xl
Card Titles: text-2xl md:text-3xl
Body Large: text-xl md:text-2xl
Body Regular: text-lg
Small Text: text-sm
```

### Font Weights
```css
Normal: 400
Medium: 500
```

## ✨ Effects & Styling

### Glassmorphism
```css
bg-slate-800/50 backdrop-blur-sm border border-white/10
```

### Glow Effect (Hover)
```css
hover:shadow-[0_0_40px_rgba(139,92,246,0.6)]
```

### Border Radius
```css
Cards: rounded-2xl (16px)
Buttons: rounded-full
Icons: rounded-xl (12px)
Inputs: rounded-xl (12px)
```

### Transitions
```css
Standard: transition-all duration-300
Smooth: transition-colors duration-300
Slow: transition-opacity duration-500
```

## 🎬 Animation Guidelines

### Scroll Animations
All sections use `useInView` from Motion with:
```tsx
const ref = useRef(null);
const isInView = useInView(ref, { once: true, margin: "-100px" });
```

### Animation Variants

**Fade Up**
```tsx
initial={{ opacity: 0, y: 20 }}
animate={isInView ? { opacity: 1, y: 0 } : {}}
transition={{ duration: 0.6 }}
```

**Slide In (Left)**
```tsx
initial={{ opacity: 0, x: -20 }}
animate={isInView ? { opacity: 1, x: 0 } : {}}
transition={{ duration: 0.6 }}
```

**Stagger Effect**
```tsx
transition={{ duration: 0.6, delay: index * 0.1 }}
```

### Hover Animations

**Card Lift**
```css
hover:-translate-y-2
```

**Icon Scale**
```css
group-hover:scale-110
```

**Button Arrow**
```css
group-hover:translate-x-1
```

## 📱 Responsive Breakpoints

### Mobile First Approach
```css
Default: Mobile (< 768px)
md: Tablet (768px+)
lg: Desktop (1024px+)
```

### Responsive Grid
```css
grid-cols-1 md:grid-cols-2 lg:grid-cols-3
```

## 🎯 Component Patterns

### Service Card Structure
```tsx
<div className="group relative">
  {/* Glow effect */}
  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-20" />
  
  {/* Card content */}
  <div className="relative p-8 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300 group-hover:-translate-y-2">
    {/* Icon */}
    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
      <Icon className="w-7 h-7 text-white" />
    </div>
    
    {/* Content */}
    <h3 className="text-2xl mb-4 text-white">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
</div>
```

### Button Styles

**Primary CTA**
```tsx
<button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] transition-all duration-300">
  Button Text
</button>
```

**Secondary CTA**
```tsx
<button className="px-8 py-4 border border-white/20 rounded-full backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
  Button Text
</button>
```

### Form Input
```tsx
<input
  type="text"
  className="w-full px-6 py-4 rounded-xl bg-slate-800/50 border border-white/10 focus:border-purple-500/50 outline-none text-white placeholder-gray-500 backdrop-blur-sm transition-all"
/>
```

## 🔄 Customization Guide

### Changing Brand Colors

1. **Update Gradient Colors** in components:
   - Replace `from-blue-600 to-purple-600` with your colors
   - Update `from-blue-400 to-purple-400` in text gradients

2. **Update Icon Container Colors**:
   - Change individual gradient combinations for variety

3. **Update Hover Effects**:
   - Modify glow colors in `shadow-[0_0_40px_rgba(...)]`

### Changing Content

1. **Company Name**: Search for "YourCompany" and replace
2. **Contact Info**: Update in `Contact.tsx` component
3. **Services**: Modify the `services` array in `Services.tsx`
4. **Statistics**: Update counter values in `About.tsx`
5. **Case Studies**: Edit `caseStudies` array in `CaseStudies.tsx`

### Adding New Sections

1. Create component in `src/app/components/`
2. Import in `App.tsx`
3. Add navigation link in `Navbar.tsx`
4. Add section ID for scroll navigation

### Modifying Animations

**Speed Up Animations**
```tsx
transition={{ duration: 0.3 }} // Faster
```

**Disable Animations**
```tsx
// Remove initial/animate props or set to same values
initial={{ opacity: 1, y: 0 }}
animate={{ opacity: 1, y: 0 }}
```

**Change Animation Trigger Point**
```tsx
useInView(ref, { once: true, margin: "-200px" }) // Trigger later
useInView(ref, { once: true, margin: "0px" }) // Trigger at viewport edge
```

## 🎨 Icon Library

Using **Lucide React** for all icons:

**Installation** (already installed)
```bash
npm install lucide-react
```

**Usage**
```tsx
import { IconName } from "lucide-react";

<IconName className="w-6 h-6 text-white" />
```

**Available Icons Used**:
- ArrowRight, Sparkles, Code2, Cloud, Database
- Shield, Smartphone, Zap, CheckCircle2, Briefcase
- Users, TrendingUp, Mail, Phone, MapPin
- Send, Github, Linkedin, Twitter, Instagram
- Menu, X, ArrowUpRight

## 🚀 Performance Tips

1. **Lazy Load Images** (when adding real images)
2. **Optimize Animation Performance**: Use `transform` and `opacity` only
3. **Reduce Particle Count**: Lower from 50 to 20 for slower devices
4. **Use `once: true`**: Prevents re-triggering animations on scroll

## 📦 Adding Real Images

Replace placeholder with real images:

```tsx
// Using imported images
import heroImage from "../assets/hero.png";

<img src={heroImage} alt="Description" className="..." />
```

## 🎯 Best Practices

1. **Keep Gradients Consistent**: Use the same color combinations
2. **Maintain Spacing**: Use Tailwind's spacing scale
3. **Test Responsiveness**: Check all breakpoints
4. **Optimize Animations**: Don't overuse, keep subtle
5. **Accessibility**: Ensure sufficient color contrast
6. **Performance**: Monitor bundle size when adding packages

---

**Last Updated**: May 2, 2026
**Version**: 1.0
