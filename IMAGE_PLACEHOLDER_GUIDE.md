# Noor Marble Website - Image Placeholder Guide

## 📸 All Images Used in Your Website

Your website currently references these images. They're already properly structured with semantic `<img>` tags and descriptive alt text.

---

## 🎯 Image Locations & Details

### 1. Hero Section Background
**Location:** Hero section (CSS background)
**Current Code:**
```css
.hero {
    background-image: url('../images/hero-bg.jpg');
}
```
**File:** `images/hero-bg.jpg`
**Recommended Size:** 1920x1080px (Full HD)
**Alt Text:** N/A (CSS background)
**Description:** Main hero background showing marble factory or elegant marble texture

---

### 2. About Section Image
**Location:** About section
**Current Code:**
```html
<img src="images/about-marble.jpg" alt="Noor Marble Factory">
```
**File:** `images/about-marble.jpg`
**Recommended Size:** 800x600px
**Alt Text:** "Noor Marble Factory"
**Description:** Factory interior, workshop, or team photo

---

### 3. Product Images (4 images)

#### 3a. Marble Tiles
**Location:** Products section - Card 1
**Current Code:**
```html
<img src="images/marble-tiles.jpg" alt="Marble Tiles">
```
**File:** `images/marble-tiles.jpg`
**Recommended Size:** 600x400px
**Alt Text:** "Marble Tiles"
**Description:** Premium marble tiles in various sizes

#### 3b. Marble Slabs
**Location:** Products section - Card 2
**Current Code:**
```html
<img src="images/marble-slabs.jpg" alt="Marble Slabs">
```
**File:** `images/marble-slabs.jpg`
**Recommended Size:** 600x400px
**Alt Text:** "Marble Slabs"
**Description:** Large format marble slabs

#### 3c. Granite
**Location:** Products section - Card 3
**Current Code:**
```html
<img src="images/granite.jpg" alt="Granite">
```
**File:** `images/granite.jpg`
**Recommended Size:** 600x400px
**Alt Text:** "Granite"
**Description:** High-quality granite products

#### 3d. Custom Design
**Location:** Products section - Card 4
**Current Code:**
```html
<img src="images/custom-design.jpg" alt="Custom Design">
```
**File:** `images/custom-design.jpg`
**Recommended Size:** 600x400px
**Alt Text:** "Custom Design"
**Description:** Bespoke marble creations

---

### 4. Gallery Images (6 images)

#### 4a. Gallery Image 1
**Location:** Gallery section - Featured
**Current Code:**
```html
<img src="images/gallery-1.jpg" alt="Marble Project 1">
```
**File:** `images/gallery-1.jpg`
**Recommended Size:** 800x600px
**Alt Text:** "Luxury Villa Flooring - Premium Italian Marble Installation"
**Description:** Featured project - Luxury villa flooring

#### 4b. Gallery Image 2
**Location:** Gallery section
**Current Code:**
```html
<img src="images/gallery-2.jpg" alt="Marble Project 2">
```
**File:** `images/gallery-2.jpg`
**Recommended Size:** 800x600px
**Alt Text:** "Modern Kitchen - Granite Countertops and Backsplash"
**Description:** Modern kitchen with granite

#### 4c. Gallery Image 3
**Location:** Gallery section
**Current Code:**
```html
<img src="images/gallery-3.jpg" alt="Marble Project 3">
```
**File:** `images/gallery-3.jpg`
**Recommended Size:** 800x600px
**Alt Text:** "Hotel Lobby - Elegant Marble Wall Cladding"
**Description:** Commercial hotel lobby project

#### 4d. Gallery Image 4
**Location:** Gallery section
**Current Code:**
```html
<img src="images/gallery-4.jpg" alt="Marble Project 4">
```
**File:** `images/gallery-4.jpg`
**Recommended Size:** 800x600px
**Alt Text:** "Spa Bathroom - Luxury Marble Tiles and Vanity"
**Description:** Spa bathroom installation

#### 4e. Gallery Image 5
**Location:** Gallery section
**Current Code:**
```html
<img src="images/gallery-5.jpg" alt="Marble Project 5">
```
**File:** `images/gallery-5.jpg`
**Recommended Size:** 800x600px
**Alt Text:** "Garden Pathway - Durable Granite Pavers"
**Description:** Outdoor garden pathway

#### 4f. Gallery Image 6
**Location:** Gallery section
**Current Code:**
```html
<img src="images/gallery-6.jpg" alt="Marble Project 6">
```
**File:** `images/gallery-6.jpg`
**Recommended Size:** 800x600px
**Alt Text:** "Feature Wall - Bespoke Marble Art Installation"
**Description:** Custom marble feature wall

---

## 📋 Complete Image Checklist

- [ ] `images/hero-bg.jpg` (1920x1080px) - Hero background
- [ ] `images/about-marble.jpg` (800x600px) - About section
- [ ] `images/marble-tiles.jpg` (600x400px) - Product 1
- [ ] `images/marble-slabs.jpg` (600x400px) - Product 2
- [ ] `images/granite.jpg` (600x400px) - Product 3
- [ ] `images/custom-design.jpg` (600x400px) - Product 4
- [ ] `images/gallery-1.jpg` (800x600px) - Gallery featured
- [ ] `images/gallery-2.jpg` (800x600px) - Gallery 2
- [ ] `images/gallery-3.jpg` (800x600px) - Gallery 3
- [ ] `images/gallery-4.jpg` (800x600px) - Gallery 4
- [ ] `images/gallery-5.jpg` (800x600px) - Gallery 5
- [ ] `images/gallery-6.jpg` (800x600px) - Gallery 6

**Total: 12 images needed**

---

## 🎨 Creating Placeholder Images

### Option 1: Use Online Placeholder Services

Replace image sources temporarily with:

```html
<!-- Hero Background -->
background-image: url('https://via.placeholder.com/1920x1080/1e3a8a/ffffff?text=Hero+Background');

<!-- About Image -->
<img src="https://via.placeholder.com/800x600/f59e0b/ffffff?text=About+Image" alt="Noor Marble Factory">

<!-- Product Images -->
<img src="https://via.placeholder.com/600x400/06b6d4/ffffff?text=Marble+Tiles" alt="Marble Tiles">
<img src="https://via.placeholder.com/600x400/06b6d4/ffffff?text=Marble+Slabs" alt="Marble Slabs">
<img src="https://via.placeholder.com/600x400/06b6d4/ffffff?text=Granite" alt="Granite">
<img src="https://via.placeholder.com/600x400/06b6d4/ffffff?text=Custom+Design" alt="Custom Design">

<!-- Gallery Images -->
<img src="https://via.placeholder.com/800x600/10b981/ffffff?text=Gallery+1" alt="Gallery Project 1">
<img src="https://via.placeholder.com/800x600/10b981/ffffff?text=Gallery+2" alt="Gallery Project 2">
<!-- etc. -->
```

### Option 2: Use Stock Photos (Recommended)

**Free Stock Photo Websites:**
- Unsplash.com
- Pexels.com
- Pixabay.com

**Search Terms:**
- "marble texture"
- "marble factory"
- "granite countertop"
- "marble tiles"
- "luxury marble"
- "marble installation"

---

## 🔄 How to Replace Images

### Step 1: Prepare Your Images
1. Resize to recommended dimensions
2. Optimize/compress (use TinyPNG.com)
3. Save as JPG format
4. Name exactly as shown above

### Step 2: Add to Project
1. Place all images in `images/` folder
2. Ensure filenames match exactly
3. Check file extensions (.jpg not .jpeg)

### Step 3: Verify
1. Open `check-images.html` in browser
2. Confirm all images show green checkmarks
3. Open `index.html` to see your website

---

## 💡 Your Images Are Already Properly Structured!

**Good news:** Your HTML already has:
✅ Semantic `<img>` tags
✅ Descriptive alt text
✅ Proper file paths
✅ Responsive design
✅ SEO-friendly structure

**All you need to do is:**
1. Add your actual image files to the `images/` folder
2. Name them exactly as listed above
3. Your website will automatically display them!

---

## 📱 Responsive Image Notes

Your images are already fully responsive thanks to CSS:

```css
img {
    max-width: 100%;
    height: auto;
    display: block;
}
```

This ensures images:
- Scale down on smaller screens
- Maintain aspect ratio
- Never overflow containers
- Look perfect on all devices

---

## 🎯 Quick Reference

**Need to replace an image?**
1. Find the image file in `images/` folder
2. Replace with your new image
3. Keep the same filename
4. Refresh browser (Ctrl + F5)

**Example:**
- Old: `images/marble-tiles.jpg`
- New: Your photo → Rename to `marble-tiles.jpg`
- Place in `images/` folder
- Done! ✅

---

## ✨ Summary

Your website is already perfectly set up for images! The structure is:
- ✅ Professional and semantic
- ✅ SEO-optimized with alt text
- ✅ Fully responsive
- ✅ Easy to maintain
- ✅ Ready for your photos

Just add your 12 image files to the `images/` folder with the correct names, and you're done!

---

**Need help?** Use `check-images.html` to verify which images are present and which are missing.
