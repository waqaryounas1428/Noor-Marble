# Noor Marble Website - Setup Guide

## Quick Start (5 Minutes)

### Step 1: Verify File Structure
Make sure you have this structure:
```
noor-marble-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── IMAGE_GUIDE.txt
├── README.md
└── SETUP_GUIDE.md
```

### Step 2: Add Images
1. Open the `images/` folder
2. Read `IMAGE_GUIDE.txt` for image requirements
3. Add your marble images with these exact names:
   - hero-bg.jpg
   - about-marble.jpg
   - marble-tiles.jpg
   - marble-slabs.jpg
   - granite.jpg
   - custom-design.jpg
   - gallery-1.jpg through gallery-6.jpg

**Don't have images yet?** Use the placeholder URLs from IMAGE_GUIDE.txt temporarily.

### Step 3: Open the Website
1. Double-click `index.html` to open in your browser
2. Or right-click → Open with → Your preferred browser

### Step 4: Test Responsiveness
1. Press F12 to open Developer Tools
2. Click the device toggle icon (or press Ctrl+Shift+M)
3. Test different screen sizes

---

## Customization Guide

### 1. Update Company Information

**In index.html, find and update:**

#### Contact Details (Line ~450)
```html
<p>0338-2014280</p>
<p>0344-0559044</p>
```
Change to your actual phone numbers.

#### Email Addresses (Line ~460)
```html
<p>info@noormarble.com</p>
<p>sales@noormarble.com</p>
```
Change to your actual email addresses.

#### Location (Line ~470)
```html
<p>Marble Industrial Area</p>
<p>Pakistan</p>
```
Update with your actual address.

#### Social Media Links (Line ~485)
```html
<a href="#" class="social-link"><i class="fab fa-facebook-f"></i></a>
```
Replace `#` with your actual social media URLs.

### 2. Customize Colors

**In css/style.css (Lines 10-20):**

```css
:root {
    --primary-color: #2c3e50;      /* Main color */
    --secondary-color: #c0a062;    /* Accent color */
    --accent-color: #8b7355;       /* Secondary accent */
}
```

**Popular Color Schemes for Marble Websites:**

**Option 1: Classic Elegance**
```css
--primary-color: #2c3e50;
--secondary-color: #c0a062;
--accent-color: #8b7355;
```

**Option 2: Modern Luxury**
```css
--primary-color: #1a1a1a;
--secondary-color: #d4af37;
--accent-color: #8b7355;
```

**Option 3: Contemporary**
```css
--primary-color: #34495e;
--secondary-color: #95a5a6;
--accent-color: #7f8c8d;
```

### 3. Update Text Content

**Hero Section (Line ~50):**
```html
<h1 class="hero-title">Noor Marble</h1>
<p class="hero-tagline">Crafting Elegance in Stone Since Excellence</p>
```

**About Section (Line ~90):**
Update the company description and history.

**Products Section (Line ~130):**
Update product names, descriptions, and features.

### 4. Google Maps Integration

**In index.html (Line ~520):**

Replace the map iframe with your actual location:

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your business location
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace the existing iframe in index.html

### 5. Contact Form Setup

The form currently shows a success message. To make it functional:

#### Option A: Using FormSpree (Easiest)
1. Go to [FormSpree.io](https://formspree.io/)
2. Sign up for free
3. Create a new form
4. Get your form endpoint
5. In index.html, update the form:
```html
<form class="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

#### Option B: Using EmailJS
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up and create a service
3. Add their script to your HTML
4. Update the JavaScript in script.js

#### Option C: Custom Backend
Create your own backend using:
- PHP (contact.php)
- Node.js + Express
- Python + Flask
- Any backend framework

---

## Testing Checklist

### Desktop Testing
- [ ] All sections load correctly
- [ ] Navigation works smoothly
- [ ] All links work
- [ ] Images display properly
- [ ] Contact form validates input
- [ ] Hover effects work
- [ ] Scroll animations work

### Mobile Testing
- [ ] Hamburger menu opens/closes
- [ ] All sections are readable
- [ ] Images scale properly
- [ ] Buttons are clickable
- [ ] Form is usable
- [ ] No horizontal scrolling

### Browser Testing
Test in:
- [ ] Google Chrome
- [ ] Mozilla Firefox
- [ ] Safari (if on Mac)
- [ ] Microsoft Edge

---

## Deployment Options

### Option 1: Free Hosting (Recommended for Testing)

**Netlify (Easiest):**
1. Go to [Netlify.com](https://www.netlify.com/)
2. Sign up for free
3. Drag and drop your project folder
4. Get instant live URL

**GitHub Pages:**
1. Create a GitHub account
2. Create a new repository
3. Upload your files
4. Enable GitHub Pages in settings

**Vercel:**
1. Go to [Vercel.com](https://vercel.com/)
2. Sign up with GitHub
3. Import your project
4. Deploy

### Option 2: Paid Hosting (For Production)

**Shared Hosting (Budget-friendly):**
- Hostinger
- Bluehost
- SiteGround
- Namecheap

**Steps:**
1. Purchase hosting plan
2. Get a domain name (noormarble.com)
3. Upload files via FTP or cPanel File Manager
4. Point domain to hosting

### Option 3: VPS (Advanced)
- DigitalOcean
- Linode
- Vultr
- AWS Lightsail

---

## Performance Optimization

### 1. Image Optimization
Before uploading images:
1. Resize to recommended dimensions
2. Compress using [TinyPNG.com](https://tinypng.com/)
3. Convert to WebP format (optional)

### 2. Minify Code (Optional)
For production, minify your CSS and JS:
- Use [CSS Minifier](https://cssminifier.com/)
- Use [JavaScript Minifier](https://javascript-minifier.com/)

### 3. Enable Caching
Add to your .htaccess file (if using Apache):
```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

---

## SEO Optimization

### 1. Update Meta Tags
In index.html `<head>` section, update:
```html
<meta name="description" content="Your custom description">
<meta name="keywords" content="marble, granite, your city, etc">
```

### 2. Add Structured Data
Add JSON-LD schema for local business (optional but recommended).

### 3. Create Sitemap
Use [XML-Sitemaps.com](https://www.xml-sitemaps.com/) to generate a sitemap.

### 4. Submit to Google
1. Create [Google Search Console](https://search.google.com/search-console) account
2. Verify your website
3. Submit your sitemap

---

## Troubleshooting

### Images Not Showing?
- Check file names match exactly (case-sensitive)
- Verify images are in the `images/` folder
- Check file extensions (.jpg, not .jpeg)

### Navigation Not Working?
- Clear browser cache (Ctrl+Shift+Delete)
- Check JavaScript console for errors (F12)

### Mobile Menu Not Opening?
- Ensure script.js is loaded
- Check browser console for errors

### Form Not Submitting?
- Check if you've set up a form handler
- Look at browser console for errors
- Verify email validation

---

## Support & Resources

### Learning Resources
- [MDN Web Docs](https://developer.mozilla.org/)
- [W3Schools](https://www.w3schools.com/)
- [CSS-Tricks](https://css-tricks.com/)

### Tools
- [Can I Use](https://caniuse.com/) - Browser compatibility
- [Google PageSpeed Insights](https://pagespeed.web.dev/) - Performance testing
- [GTmetrix](https://gtmetrix.com/) - Speed analysis

### Need Help?
- Check README.md for detailed documentation
- Review IMAGE_GUIDE.txt for image requirements
- Test in different browsers
- Check browser console for errors

---

## Next Steps

1. ✅ Add your images
2. ✅ Update contact information
3. ✅ Customize colors and text
4. ✅ Test on mobile devices
5. ✅ Set up contact form
6. ✅ Optimize images
7. ✅ Deploy to hosting
8. ✅ Set up domain name
9. ✅ Submit to Google
10. ✅ Share with customers!

---

**Congratulations! Your Noor Marble website is ready to launch! 🎉**

For questions or support, refer to the contact information in README.md.
