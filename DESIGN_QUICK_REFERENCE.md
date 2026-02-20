# Premium Design System - Quick Reference

## 🎨 Color Palette Cheat Sheet

### Primary Colors
```html
Dark Slate    #0f172a  ■ Main brand color
Medium Slate  #1e293b  ■ Dark accents
Gold Accent   #d4af37  ■ Premium highlights
Stone 50      #fafaf9  ■ Light background
```

### Use Cases
```
✓ Trust/Authority       → Use Dark Slate (#0f172a)
✓ Premium/Highlights   → Use Gold (#d4af37)
✓ Success/Complete     → Use #10b981
✓ Warnings             → Use #f59e0b
✓ Errors               → Use #ef4444
✓ Background           → Use Stone 50 (#fafaf9)
```

---

## 📐 Grid System Quick Guide

### Common Grid Classes
```html
<div class="grid-2">     <!-- 2 columns on desktop, responsive -->
<div class="grid-3">     <!-- 3 columns on desktop -->
<div class="grid-4">     <!-- 4 columns on desktop -->
<div class="grid-auto">  <!-- Auto-fit based on content -->
```

### Specialized Grids
```html
<div class="feature-grid">      <!-- Feature showcase -->
<div class="testimonial-grid">  <!-- Client testimonials -->
<div class="pricing-grid">      <!-- Pricing tiers -->
<div class="course-grid">       <!-- Course cards -->
<div class="team-grid">         <!-- Team members -->
<div class="stat-showcase">     <!-- Statistics -->
```

### Responsive Behavior
- **Desktop (1200px+)**: Full grid layout
- **Tablet (768-1024px)**: 2-column or reduced
- **Mobile (< 768px)**: Single column

---

## 🔘 Button Components

### Button Classes
```html
<!-- Primary action (dark slate) -->
<button class="btn btn-primary">Click me</button>

<!-- Premium action (gold) -->
<button class="btn btn-gold">Premium Feature</button>

<!-- Secondary (light stone) -->
<button class="btn btn-secondary">Learn More</button>

<!-- Outline (minimal) -->
<button class="btn btn-outline">Explore</button>

<!-- Danger (red) -->
<button class="btn btn-danger">Delete</button>
```

### Button Sizes
```html
<button class="btn btn-primary btn-sm">Small</button>
<button class="btn btn-primary">Normal</button>
<button class="btn btn-primary btn-lg">Large</button>
<button class="btn btn-primary btn-full">Full Width</button>
```

### With Icons
```html
<button class="btn btn-gold">
  <i class="fas fa-star"></i> Add to Favorites
</button>
```

---

## 🃏 Card Components

### Premium Card
```html
<div class="premium-card hover-lift-sm">
  <div class="premium-card-header">
    <h3 class="premium-card-title">Card Title</h3>
  </div>
  <p class="premium-card-subtitle">Subtitle</p>
  <p>Your content here...</p>
</div>
```

### Feature Item
```html
<div class="feature-item">
  <div class="feature-item-icon">
    <i class="fas fa-brain"></i>
  </div>
  <h3 class="feature-item-title">AI-Powered</h3>
  <p class="feature-item-description">Description text</p>
</div>
```

### Course Card (with progress)
```html
<div class="course-card hover-lift-sm">
  <div class="course-image">
    <i class="fas fa-graduation-cap"></i>
  </div>
  <div class="course-content">
    <h3 class="course-title">Course Name</h3>
    <p class="course-description">Description...</p>
    <div class="premium-progress">
      <div class="premium-progress-bar" style="width: 65%"></div>
    </div>
  </div>
</div>
```

---

## 📝 Form Elements

### Input Field
```html
<div class="premium-form-group">
  <label class="premium-form-label">Email Address</label>
  <input type="email" class="premium-input" 
         placeholder="your@email.com">
  <div class="premium-form-note">Helper text</div>
</div>
```

### Textarea
```html
<div class="premium-form-group">
  <label class="premium-form-label">Message</label>
  <textarea class="premium-textarea" 
            placeholder="Your message..."></textarea>
</div>
```

### Form Error
```html
<div class="premium-form-group">
  <label class="premium-form-label">Password</label>
  <input type="password" class="premium-input">
  <div class="premium-form-error">Password is required</div>
</div>
```

---

## 🎯 Badges & Labels

### Badge Types
```html
<span class="premium-badge premium-badge-primary">Primary</span>
<span class="premium-badge premium-badge-gold">FEATURED</span>
<span class="premium-badge premium-badge-success">Active</span>
<span class="premium-badge premium-badge-warning">Pending</span>
<span class="premium-badge premium-badge-danger">Error</span>
<span class="premium-badge premium-badge-info">Info</span>
```

---

## ⚠️ Alert Messages

### Alert Variants
```html
<!-- Success Alert -->
<div class="premium-alert premium-alert-success">
  <i class="fas fa-check-circle premium-alert-icon"></i>
  <div class="premium-alert-content">Success message</div>
  <button class="premium-alert-close">×</button>
</div>

<!-- Warning Alert -->
<div class="premium-alert premium-alert-warning">
  <i class="fas fa-exclamation-triangle premium-alert-icon"></i>
  <div class="premium-alert-content">Warning message</div>
</div>

<!-- Error Alert -->
<div class="premium-alert premium-alert-danger">
  <i class="fas fa-times-circle premium-alert-icon"></i>
  <div class="premium-alert-content">Error message</div>
</div>

<!-- Info Alert -->
<div class="premium-alert premium-alert-info">
  <i class="fas fa-info-circle premium-alert-icon"></i>
  <div class="premium-alert-content">Info message</div>
</div>
```

---

## ✨ Animations & Hover Effects

### Animation Classes (on element)
```html
<div class="animate-fadeIn">Fades in smoothly</div>
<div class="animate-slideInLeft">Slides from left</div>
<div class="animate-slideInRight">Slides from right</div>
<div class="animate-slideInUp">Slides from bottom</div>
<div class="animate-scaleIn">Scales in</div>
<div class="animate-float">Floating animation</div>
<div class="animate-pulse">Pulsing effect</div>
<div class="animate-glow">Glowing effect</div>
<div class="animate-spin">Loading spinner</div>
```

### Hover Effects
```html
<!-- Lift on hover (cards, buttons) -->
<div class="hover-lift-sm">Lifts on hover</div>

<!-- Glow on hover -->
<div class="hover-glow">Glows on hover</div>

<!-- Scale on hover -->
<button class="hover-scale">Scales on hover</button>

<!-- Text color change -->
<a class="hover-text-gold">Gold on hover</a>
```

---

## 📊 Progress & Stats

### Progress Bar
```html
<div class="premium-progress">
  <div class="premium-progress-bar" style="width: 75%"></div>
</div>
```

### Stat Item
```html
<div class="stat-item">
  <div class="stat-item-number">50K+</div>
  <div class="stat-item-label">Active Users</div>
  <div class="stat-item-subtitle">Worldwide</div>
</div>
```

### Stat Showcase (multiple stats)
```html
<div class="stat-showcase">
  <!-- Multiple stat-item elements -->
</div>
```

---

## 🎬 Typography

### Headings
```html
<h1>Page Title (3.5rem, Playfair)</h1>
<h2>Section Header (2.5rem, Playfair)</h2>
<h3>Subsection (1.875rem, Playfair)</h3>

<!-- Custom text styling -->
<p class="text-display">Display text (Playfair)</p>
<p class="text-body">Body text (Inter)</p>
<p class="text-muted">Muted text (stone-500)</p>
<p class="text-subtle">Subtle text (stone-400)</p>
```

---

## 🎨 Spacing & Layout Utilities

### Spacing Classes
```html
<!-- Gaps between items -->
<div class="space-y-4">Text row 1</div>  <!-- 1rem gap -->
<div class="space-y-6">Text row 2</div>  <!-- 1.5rem gap -->
<div class="space-x-4">Item 1</div>      <!-- Horizontal 1rem -->
<div class="space-x-6">Item 2</div>      <!-- Horizontal 1.5rem -->
```

### Background Classes
```html
<div class="bg-white">White background</div>
<div class="bg-light">Light stone background</div>
<div class="bg-dark">Dark slate background</div>
<div class="bg-gradient-dark">Dark gradient</div>
<div class="bg-gradient-gold">Gold gradient</div>
<div class="bg-gradient-success">Success gradient</div>
```

### Text Color Utilities
```html
<span class="text-primary">#0f172a</span>
<span class="text-muted">#78716c</span>
<span class="text-gold">#d4af37</span>
<span class="text-success">#10b981</span>
<span class="text-danger">#ef4444</span>
<span class="text-warning">#f59e0b</span>
<span class="text-info">#06b6d4</span>
```

---

## 🎭 Responsive Classes

### Text Alignment
```html
<div class="text-center">Centered text</div>
```

### Shadow Classes
```html
<div class="shadow-sm">Light shadow</div>
<div class="shadow-md">Medium shadow</div>
<div class="shadow-lg">Large shadow</div>
<div class="shadow-xl">Extra large shadow</div>
```

### Border Radius
```html
<div class="rounded-md">0.75rem radius</div>
<div class="rounded-lg">1rem radius</div>
<div class="rounded-xl">1.5rem radius</div>
```

---

## 🔧 Container Layouts

### Standard Container
```html
<div class="container">
  <!-- Centered content (max-width: 1200px) -->
</div>
```

### Sidebar Layout
```html
<div class="layout-sidebar">
  <div class="sidebar">
    <!-- Navigation, filters -->
  </div>
  <div class="main-content">
    <!-- Main content -->
  </div>
</div>
```

### Hero Layout
```html
<div class="hero-section container">
  <div class="hero-content">
    <h2>Heading</h2>
    <p>Description</p>
    <button class="btn btn-gold">CTA</button>
  </div>
  <div class="hero-image">
    <!-- Image or icon -->
  </div>
</div>
```

---

## 📋 Common Patterns

### Call-to-Action Section
```html
<div class="bg-gradient-dark py-5 rounded-lg text-center">
  <h3 class="text-white mb-3">Ready to get started?</h3>
  <p class="text-white mb-4">Join thousands of successful learners</p>
  <button class="btn btn-gold">Start Free Trial</button>
</div>
```

### Stats Section
```html
<div class="container">
  <div class="stat-showcase">
    <div class="stat-item">
      <div class="stat-item-number">10K+</div>
      <div class="stat-item-label">Courses</div>
    </div>
    <!-- More stats -->
  </div>
</div>
```

### Feature Highlights
```html
<div class="container">
  <div class="feature-grid">
    <div class="feature-item">
      <i class="fas fa-check-circle feature-item-icon"></i>
      <h3 class="feature-item-title">Feature Name</h3>
      <p class="feature-item-description">Description</p>
    </div>
    <!-- More features -->
  </div>
</div>
```

---

## 🎯 CSS Files Reference

| File | Purpose |
|------|---------|
| `premium.css` | Design tokens, animations, core components |
| `style.css` | Additional utilities and legacy components |
| `grid-layouts.css` | Grid system and layout utilities |

---

## ✅ Accessibility Checklist

- [ ] Use semantic HTML (buttons, links, headings)
- [ ] Ensure color contrast ratio ≥ 4.5:1
- [ ] Provide `:focus-visible` states
- [ ] Use alt text for images
- [ ] Test with screen readers
- [ ] Support keyboard navigation
- [ ] Respect `prefers-reduced-motion`

---

## 🚀 Performance Tips

✓ Use CSS classes instead of inline styles
✓ Minimize use of animations on mobile
✓ Use CSS variables for theming
✓ Load fonts efficiently
✓ Optimize images before use
✓ Use CSS Grid for complex layouts
✓ Cache CSS files (304 Not Modified)

---

**Last Updated**: February 13, 2026
**Design Version**: 2.0
**Brand**: AI Learning Platform - Premium Edition
