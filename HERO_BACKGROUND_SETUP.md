# Hero Background Image Setup Guide

## ✅ Background Image Added to Home Page!

Your hero section (home page) is now configured to display a background image.

---

## 🎯 How to Add Your Background Image

### Option 1: Use Your Own Image (Recommended)

**Step 1:** Prepare your image
- **Recommended size:** 1920x1080px (Full HD)
- **Format:** JPG or PNG
- **Content:** Marble factory, marble texture, or elegant marble installation
- **Quality:** High resolution, professional

**Step 2:** Name your image
- Rename your image file to: `hero-bg.jpg`

**Step 3:** Add to project
- Place `hero-bg.jpg` in the `images/` folder
- Path should be: `images/hero-bg.jpg`

**Step 4:** View your website
- Open `index.html` in your browser
- Your background image will display automatically!

---

### Option 2: Use a Temporary Placeholder

If you don't have an image yet, you can test with an online placeholder:

**In index.html, find the hero section and add this style:**

```html
<section class="hero" id="home" 
    style="background-image: url('https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=1920&h=1080&fit=crop&q=80');">
```

This will show a temporary marble image while you prepare your own.

---

## 🎨 Current CSS Configuration

Your hero background is configured in `css/style.css`:

```css
.hero {
    /* Fallback gradient (shows if image doesn't load) */
    background: var(--gradient-primary);
    
    /* Your background image */
    background-image: url('../images/hero-bg.jpg');
    
    /* Image settings */
    background-size: cover;          /* Fills entire section */
    background-position: center;     /* Centers the image */
    background-repeat: no-repeat;    /* No tiling */
    background-attachment: fixed;    /* Parallax effect */
}
```

---

## 🔧 Customization Options

### Change Image Position
```css
background-position: center;     /* Default - centered */
background-position: top;        /* Show top of image */
background-position: bottom;     /* Show bottom of image */
background-position: left;       /* Show left side */
background-position: right;      /* Show right side */
```

### Change Image Behavior
```css
background-size: cover;          /* Default - fills section */
background-size: contain;        /* Shows full image */
background-size: 100% 100%;      /* Stretches to fit */
```

### Remove Parallax Effect
```css
background-attachment: scroll;   /* Normal scrolling */
background-attachment: fixed;    /* Parallax effect (default) */
```

### Adjust Overlay Darkness
In `css/style.css`, find `.hero-overlay`:

```css
.hero-overlay {
    background: linear-gradient(135deg, 
        rgba(30, 58, 138, 0.85) 0%,    /* Change 0.85 to adjust darkness */
        rgba(59, 130, 246, 0.75) 100%  /* 0 = transparent, 1 = solid */
    );
}
```

**Examples:**
- `0.5` = Lighter overlay (more image visible)
- `0.85` = Current (balanced)
- `0.95` = Darker overlay (less image visible)

---

## 📱 Responsive Behavior

Your background image is already fully responsive:

**Desktop:** Full parallax effect with fixed attachment
**Tablet:** Smooth scrolling
**Mobile:** Optimized for smaller screens

The CSS automatically adjusts for different devices!

---

## 🎯 Image Recommendations

### Best Image Types:
1. **Marble Factory:** Wide shot of your facility
2. **Marble Texture:** Close-up of premium marble
3. **Elegant Installation:** Luxury marble project
4. **Workshop:** Modern machinery and craftsmen
5. **Showroom:** Display of marble products

### Image Quality Tips:
- ✅ High resolution (at least 1920x1080px)
- ✅ Good lighting
- ✅ Professional appearance
- ✅ Represents your brand
- ✅ Not too busy (text needs to be readable)

### Where to Get Images:
**Free Stock Photos:**
- Unsplash.com - Search "marble texture" or "marble factory"
- Pexels.com - Search "granite" or "stone"
- Pixabay.com - Search "marble background"

**Your Own Photos:**
- Use smartphone or professional camera
- Take photos during daytime for best lighting
- Multiple angles of your factory/products
- Edit for brightness and contrast

---

## 🔍 Troubleshooting

### Image Not Showing?

**Check 1:** File location
- ✅ Image is in `images/` folder
- ✅ Filename is exactly `hero-bg.jpg`
- ✅ File extension is `.jpg` (not `.jpeg`)

**Check 2:** File path
- In CSS: `url('../images/hero-bg.jpg')`
- The `../` means "go up one folder"

**Check 3:** Browser cache
- Press `Ctrl + F5` to hard refresh
- Or clear browser cache

**Check 4:** File size
- If image is too large (>5MB), compress it
- Use TinyPNG.com or similar tool

### Image Looks Stretched or Cropped?

**Solution 1:** Adjust background-position
```css
background-position: center top;  /* Show top portion */
```

**Solution 2:** Change background-size
```css
background-size: contain;  /* Show full image */
```

### Text Not Readable?

**Solution:** Adjust overlay darkness
```css
.hero-overlay {
    background: rgba(0, 0, 0, 0.6);  /* Darker overlay */
}
```

---

## ✨ Quick Test

### Test with Placeholder (No Download Needed):

1. Open `index.html`
2. Find the `<section class="hero"` line
3. Add this attribute:
```html
<section class="hero" id="home" 
    style="background-image: url('https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=1920&h=1080&fit=crop&q=80');">
```
4. Save and refresh browser
5. You'll see a temporary marble background!

### Replace with Your Image:

1. Remove the inline style
2. Add your `hero-bg.jpg` to `images/` folder
3. Refresh browser
4. Your image will display!

---

## 📋 Checklist

- [ ] Prepared hero background image (1920x1080px)
- [ ] Named image as `hero-bg.jpg`
- [ ] Placed in `images/` folder
- [ ] Opened `index.html` in browser
- [ ] Background image displays correctly
- [ ] Text is readable over image
- [ ] Image looks good on mobile
- [ ] Satisfied with overlay darkness

---

## 🎉 You're Done!

Your hero section now has a beautiful background image that:
- ✅ Displays full-screen
- ✅ Has parallax scrolling effect
- ✅ Is fully responsive
- ✅ Has professional overlay
- ✅ Makes text readable
- ✅ Looks amazing!

---

**Need help?** 
- Check `IMAGE_PLACEHOLDER_GUIDE.md` for all image requirements
- Open `check-images.html` to verify image is present
- View `image-placeholders-demo.html` for visual guide

Your Noor Marble website hero section is ready to impress! 🎨✨
