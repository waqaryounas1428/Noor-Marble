# 🏛️ Noor Marble - Premium Marble Factory Website

<div align="center">

![Marble Factory](https://img.shields.io/badge/Business-Marble%20Factory-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Mobile%20First-green)

**A modern, professional single-page website for Noor Marble and Granite Factory**

[View Demo](#) • [Report Bug](#) • [Request Feature](#)

</div>

---

## 📋 Table of Contents

- [About The Project](#about-the-project)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customization Guide](#customization-guide)
- [Sections Overview](#sections-overview)
- [Color Scheme](#color-scheme)
- [Responsive Design](#responsive-design)
- [Browser Support](#browser-support)
- [Contact](#contact)

---

## 🎯 About The Project

A complete, production-ready website built for **Noor Marble and Granite Factory** located in Bhakkar, Pakistan. This single-page application showcases premium marble and granite products with a modern, vibrant design that emphasizes quality and professionalism.

### Why This Project?

- ✅ **Professional Business Presence** - Establish credibility online
- ✅ **Showcase Products** - Display marble and granite offerings
- ✅ **Generate Leads** - Contact forms and call-to-action buttons
- ✅ **Mobile-Friendly** - Reach customers on any device
- ✅ **SEO Optimized** - Semantic HTML for better search rankings

---

## ✨ Features

### 🎨 Design & UI/UX

- **Modern Vibrant Design** - Professional color scheme with gradients
- **Single-Page Layout** - Smooth scrolling navigation
- **Mobile-First Approach** - Fully responsive across all devices
- **Premium Aesthetics** - Luxury feel suitable for marble industry
- **Interactive Elements** - Hover effects, animations, transitions

### 🛠️ Functionality

- **Smooth Scroll Navigation** - Seamless section transitions
- **Animated Statistics** - Counter animations on scroll
- **FAQ Accordion** - Expandable/collapsible questions
- **Mobile Menu** - Hamburger navigation for small screens
- **Contact Form** - Ready for backend integration
- **Google Maps Integration** - Interactive location map
- **Scroll-to-Top Button** - Easy navigation back to top
- **Social Media Links** - Connect with customers

### 📱 Responsive Features

- **Desktop Optimized** - Full-width layouts with grid systems
- **Tablet Friendly** - Adjusted layouts for medium screens
- **Mobile Optimized** - Touch-friendly, single-column layouts
- **Cross-Browser Compatible** - Works on all modern browsers

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup structure |
| **CSS3** | Modern styling with Flexbox & Grid |
| **JavaScript (Vanilla)** | Interactive functionality |
| **Font Awesome 6.4.0** | Icon library |
| **Google Fonts** | Playfair Display & Poppins typography |

**No frameworks or dependencies required!** Pure HTML, CSS, and JavaScript for maximum performance and easy customization.

---

## 📁 Project Structure

```
noor-marble/
│
├── 📄 index.html                      # Main website (with real images)
├── 📄 index-with-placeholders.html    # Demo version (placeholder images)
│
├── 📁 css/
│   └── style.css                      # All styles (organized by sections)
│
├── 📁 js/
│   └── script.js                      # All JavaScript functionality
│
├── 📁 image/                          # Image assets
│   ├── home.webp                      # Hero background (1920x1080)
│   ├── baner.jpg                      # About section image
│   ├── download (1-3).jpg             # Product images
│   ├── download.jpg                   # Product image 4
│   └── images (1-6).jpg               # Gallery images
│
├── 📁 docs/                           # Documentation
│   ├── COLOR_SCHEME_GUIDE.md          # Color palette guide
│   ├── IMAGE_PLACEHOLDER_GUIDE.md     # Image setup instructions
│   ├── HERO_BACKGROUND_SETUP.md       # Hero section guide
│   ├── CONTACT_INFO_UPDATED.md        # Contact info documentation
│   └── ADDRESS_UPDATED.md             # Address setup guide
│
├── 📄 README.md                       # This file
├── 📄 .gitignore                      # Git ignore rules
└── 📄 check-images.html               # Image verification tool
```

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime Text, etc.)
- Optional: Local server for testing

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/noor-marble.git
   cd noor-marble
   ```

2. **Open in browser**
   
   **Option A: Direct Open**
   ```bash
   # Simply double-click index.html
   # Or right-click → Open with → Your Browser
   ```

   **Option B: Local Server (Recommended)**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   
   # Node.js (with http-server)
   npx http-server
   
   # PHP
   php -S localhost:8000
   ```

3. **View in browser**
   ```
   http://localhost:8000
   ```

### Quick Customization

1. **Update Contact Info** - Edit phone, email, address in `index.html`
2. **Replace Images** - Add your images to `image/` folder
3. **Change Colors** - Modify CSS variables in `css/style.css`
4. **Edit Content** - Update text directly in `index.html`

---

## 📝 Customization Guide

### 1️⃣ Update Contact Information

**Location:** `index.html` (3 places: Contact Section, CTA Section, Footer)

```html
<!-- Phone Numbers -->
<p>0333-9946999</p>
<p>0344-0559044</p>

<!-- Email -->
<p>info@noormarble.com</p>

<!-- Address -->
<p>Noor Marble and Granite Factory</p>
<p>J422+V6V, Jhang Road, Bhakkar</p>
<p>Punjab, Pakistan</p>
```

### 2️⃣ Change Color Scheme

**Location:** `css/style.css` (top of file)

```css
:root {
    /* Primary Colors */
    --primary-color: #1e3a8a;      /* Deep Blue - Headers, Nav */
    --secondary-color: #f59e0b;    /* Vibrant Amber - CTAs */
    --accent-color: #06b6d4;       /* Cyan - Highlights */
    --success-color: #10b981;      /* Emerald - Success States */
    
    /* Neutral Colors */
    --dark-color: #1e293b;         /* Text */
    --light-bg: #f8fafc;           /* Background */
    --white: #ffffff;              /* Cards, Sections */
}
```

### 3️⃣ Replace Images

**Required Images:**

| File Name | Section | Recommended Size | Format |
|-----------|---------|------------------|--------|
| `home.webp` | Hero Background | 1920x1080px | WebP/JPG |
| `baner.jpg` | About Section | 800x600px | JPG |
| `download (1).jpg` | Product 1 | 600x400px | JPG |
| `download (2).jpg` | Product 2 | 600x400px | JPG |
| `download (3).jpg` | Product 3 | 600x400px | JPG |
| `download.jpg` | Product 4 | 600x400px | JPG |
| `images (1-6).jpg` | Gallery | 800x600px | JPG |

**Steps:**
1. Place images in `image/` folder
2. Use exact file names above, OR
3. Update image paths in `index.html`

### 4️⃣ Modify Content

**Edit text directly in `index.html`:**

- Company name and tagline (Hero section)
- About us description
- Product names and descriptions
- Service offerings
- Testimonials
- FAQ questions and answers

### 5️⃣ Update Google Maps

**Location:** `index.html` - Contact Section

```html
<!-- Find the iframe and update the src with your location -->
<iframe 
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%" 
    height="450" 
    style="border:0;" 
    allowfullscreen="" 
    loading="lazy">
</iframe>
```

**Get your embed code:**
1. Go to [Google Maps](https://maps.google.com)
2. Search your location
3. Click "Share" → "Embed a map"
4. Copy the iframe code

---

## 📑 Sections Overview

### 1. 🏠 Hero Section
- Full-screen background image
- Company name and tagline
- Call-to-action buttons
- Scroll indicator

### 2. 📖 About Section
- Company introduction
- Experience badge
- Feature highlights
- About image

### 3. 🛍️ Products Section
- 4 product categories
- Product cards with images
- Feature lists
- "Inquire Now" buttons

### 4. 🖼️ Gallery Section
- Masonry-style grid layout
- 6 project images
- Hover effects
- Responsive grid

### 5. ⚙️ Services Section
- 4 core services
- Icon-based cards
- Service descriptions
- Hover animations

### 6. 📊 Statistics Section
- Animated counters
- 4 key metrics
- Icon representations
- Scroll-triggered animations

### 7. 🔄 Process Section
- 6-step timeline
- Process descriptions
- Icon-based steps
- Numbered progression

### 8. 💬 Testimonials Section
- Customer reviews
- Star ratings
- Client information
- 3-column layout

### 9. ❓ FAQ Section
- Accordion functionality
- 6 common questions
- Expandable answers
- Smooth transitions

### 10. 📢 CTA Section
- Call-to-action message
- "Get Quote" button
- "Call Now" button
- Gradient background

### 11. ⭐ Why Choose Us Section
- Key differentiators
- Icon-based features
- 6 unique selling points
- Grid layout

### 12. 📞 Contact Section
- Contact form
- Contact information cards
- Google Maps integration
- Social media links

### 13. 🔗 Footer
- Quick links
- Product links
- Contact information
- Copyright notice

---

## 🎨 Color Scheme

### Primary Palette

```css
Deep Blue (#1e3a8a)     ████████  Navigation, Headers, Primary Elements
Vibrant Amber (#f59e0b) ████████  CTAs, Buttons, Accents
Cyan (#06b6d4)          ████████  Icons, Highlights, Links
Emerald Green (#10b981) ████████  Success States, Positive Actions
```

### Neutral Palette

```css
Dark Slate (#1e293b)    ████████  Body Text, Headings
Light Gray (#f8fafc)    ████████  Background, Sections
White (#ffffff)         ████████  Cards, Overlays
```

### Gradient Effects

- **Primary Gradient:** Blue to Cyan
- **Secondary Gradient:** Amber to Orange
- **Accent Gradient:** Cyan to Blue

---

## 📱 Responsive Design

### Breakpoints

| Device | Width | Layout Changes |
|--------|-------|----------------|
| **Desktop** | ≥1200px | 3-4 column grids, full navigation |
| **Laptop** | 992-1199px | 2-3 column grids, adjusted spacing |
| **Tablet** | 768-991px | 2 column grids, stacked sections |
| **Mobile** | <768px | Single column, hamburger menu |

### Mobile Optimizations

- ✅ Touch-friendly buttons (min 44x44px)
- ✅ Hamburger navigation menu
- ✅ Stacked layouts
- ✅ Optimized images
- ✅ Readable font sizes (16px minimum)
- ✅ Clickable phone numbers and emails

---

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✅ Fully Supported |
| Firefox | Latest | ✅ Fully Supported |
| Safari | Latest | ✅ Fully Supported |
| Edge | Latest | ✅ Fully Supported |
| Opera | Latest | ✅ Fully Supported |
| Mobile Safari | iOS 12+ | ✅ Fully Supported |
| Chrome Mobile | Latest | ✅ Fully Supported |

---

## 📞 Contact

**Noor Marble and Granite Factory**

- 📱 **Phone:** 0333-9946999 | 0344-0559044
- ✉️ **Email:** info@noormarble.com
- 📍 **Address:** J422+V6V, Jhang Road, Bhakkar, Punjab, Pakistan
- 🗺️ **Google Maps:** [Get Directions](https://www.google.com/maps/dir//J422+V6V,+Jhang+Rd,+Bhakkar,+Pakistan)

---

## 📄 License

This project is created for Noor Marble and Granite Factory. All rights reserved.

---

## 🙏 Acknowledgments

- **Font Awesome** - Icon library
- **Google Fonts** - Typography
- **Unsplash** - Placeholder images (demo version)

---

<div align="center">

**Built with ❤️ for Noor Marble**

*Premium Quality Marble & Granite Since Excellence*

⭐ Star this repo if you find it helpful!

</div>
