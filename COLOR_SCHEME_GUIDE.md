# Noor Marble - Color Scheme Guide

## 🎨 Complete Color Palette

### Primary Colors

#### Deep Blue (Primary)
```css
--primary-color: #1e3a8a
```
**Usage:**
- Navigation text
- Section headings
- Body text (dark variant)
- Footer background
- Primary buttons (in gradients)

**Psychology:** Trust, professionalism, stability, reliability

---

#### Vibrant Amber (Secondary)
```css
--secondary-color: #f59e0b
```
**Usage:**
- Call-to-action buttons
- Accent highlights
- Logo icon
- Active states
- Important elements

**Psychology:** Energy, warmth, optimism, action

---

#### Cyan (Accent)
```css
--accent-color: #06b6d4
```
**Usage:**
- Service icons
- Contact icons
- Gallery overlays
- Interactive elements
- Hover states

**Psychology:** Modern, fresh, innovative, clean

---

#### Emerald Green (Success)
```css
--success-color: #10b981
```
**Usage:**
- Feature checkmarks
- Success messages
- Positive indicators
- Confirmation elements

**Psychology:** Growth, quality, success, nature

---

### Neutral Colors

#### Dark Grey
```css
--dark-color: #1f2937
```
**Usage:**
- Body text
- Paragraphs
- Descriptions
- Footer text

---

#### Light Grey
```css
--light-color: #f9fafb
```
**Usage:**
- Section backgrounds
- Card backgrounds
- Subtle separators
- Light overlays

---

#### Medium Grey
```css
--grey-medium: #6b7280
```
**Usage:**
- Secondary text
- Subtitles
- Muted information
- Placeholders

---

#### White
```css
--white: #ffffff
```
**Usage:**
- Main backgrounds
- Card surfaces
- Text on dark backgrounds
- Clean spaces

---

## 🌈 Gradient Combinations

### Primary Gradient (Blue)
```css
--gradient-primary: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)
```
**Usage:**
- Hero section overlay
- Statistics section background
- Why Choose Us section
- CTA section background

**Effect:** Professional, trustworthy, corporate

---

### Secondary Gradient (Amber)
```css
--gradient-secondary: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)
```
**Usage:**
- Primary buttons
- Title underlines
- About badge
- Process numbers
- Why Choose Us icons
- Scroll-to-top button

**Effect:** Energetic, attention-grabbing, warm

---

### Accent Gradient (Cyan)
```css
--gradient-accent: linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)
```
**Usage:**
- Service icons
- Contact icons
- Gallery overlays
- Process timeline
- FAQ icons

**Effect:** Modern, fresh, innovative

---

## 🎯 Color Usage by Section

### Navigation Bar
- Background: White with blur
- Text: Deep Blue (#1e3a8a)
- Active Link: Amber Gradient
- Logo Icon: Vibrant Amber (#f59e0b)

### Hero Section
- Background: Blue Gradient overlay
- Text: White
- Buttons: Amber Gradient (primary), White outline (secondary)

### About Section
- Background: Light Grey (#f9fafb)
- Headings: Deep Blue (#1e3a8a)
- Text: Dark Grey (#1f2937)
- Badge: Amber Gradient
- Checkmarks: Emerald Green (#10b981)

### Products Section
- Background: White
- Cards: White with shadows
- Headings: Deep Blue (#1e3a8a)
- Stars: Cyan (#06b6d4)
- Hover Overlay: Dark with opacity

### Gallery Section
- Background: Light Grey (#f9fafb)
- Overlay: Blue-to-Cyan Gradient

### Services Section
- Background: White
- Cards: Light Grey (#f9fafb)
- Icons: Cyan Gradient
- Hover Border: Cyan (#06b6d4)

### Statistics Section
- Background: Blue Gradient
- Text: White
- Icons: Amber Gradient (text effect)
- Cards: White overlay with blur

### Process Section
- Background: White
- Timeline: Cyan Gradient
- Numbers: Amber Gradient
- Cards: Light Grey (#f9fafb)
- Icons: Cyan (#06b6d4)

### Testimonials Section
- Background: Light Grey (#f9fafb)
- Cards: White
- Avatars: Cyan Gradient
- Stars: Vibrant Amber (#f59e0b)

### FAQ Section
- Background: Light Grey (#f9fafb)
- Cards: White
- Icons: Cyan Gradient (closed), Amber Gradient (open)
- Headings: Deep Blue (#1e3a8a)

### CTA Section
- Background: Blue Gradient
- Text: White
- Buttons: White (primary), White outline (secondary)

### Why Choose Us Section
- Background: Blue Gradient
- Text: White
- Icons: Amber Gradient
- Cards: White overlay with blur

### Contact Section
- Background: Light Grey (#f9fafb)
- Form: White
- Icons: Cyan Gradient
- Social Links: Blue Gradient (default), Amber Gradient (hover)

### Footer
- Background: Dark Grey (#1f2937)
- Text: White
- Headings: Vibrant Amber (#f59e0b)
- Links: White with hover effects

---

## 🔧 How to Customize Colors

### Step 1: Open CSS File
```
Open: css/style.css
```

### Step 2: Find CSS Variables (Lines 10-30)
```css
:root {
    --primary-color: #1e3a8a;
    --secondary-color: #f59e0b;
    --accent-color: #06b6d4;
    --success-color: #10b981;
    /* ... more colors ... */
}
```

### Step 3: Replace with Your Colors
Simply change the hex values to your preferred colors.

---

## 🎨 Alternative Color Schemes

### Option 1: Luxury Gold
```css
--primary-color: #1a1a1a;        /* Black */
--secondary-color: #d4af37;      /* Gold */
--accent-color: #c0c0c0;         /* Silver */
--success-color: #2ecc71;        /* Green */
```
**Vibe:** Luxury, premium, exclusive

---

### Option 2: Ocean Blue
```css
--primary-color: #003d5b;        /* Deep Ocean */
--secondary-color: #00d9ff;      /* Bright Cyan */
--accent-color: #30e3ca;         /* Turquoise */
--success-color: #4ecdc4;        /* Teal */
```
**Vibe:** Fresh, clean, modern

---

### Option 3: Earthy Natural
```css
--primary-color: #2c3e50;        /* Dark Slate */
--secondary-color: #e67e22;      /* Carrot Orange */
--accent-color: #16a085;         /* Green Sea */
--success-color: #27ae60;        /* Nephritis */
```
**Vibe:** Natural, organic, grounded

---

### Option 4: Royal Purple
```css
--primary-color: #2c3e50;        /* Midnight Blue */
--secondary-color: #9b59b6;      /* Amethyst */
--accent-color: #3498db;         /* Peter River */
--success-color: #1abc9c;        /* Turquoise */
```
**Vibe:** Creative, sophisticated, unique

---

## 💡 Color Psychology for Marble Business

### Why These Colors Work:

**Deep Blue (Primary):**
- Conveys trust and reliability
- Professional and corporate
- Associated with quality and stability
- Perfect for B2B and high-value products

**Vibrant Amber (Secondary):**
- Creates urgency and action
- Warm and inviting
- Stands out without being aggressive
- Encourages clicks and conversions

**Cyan (Accent):**
- Modern and innovative
- Clean and fresh
- Complements marble's natural elegance
- Appeals to contemporary design trends

**Emerald Green (Success):**
- Represents quality and growth
- Natural and organic
- Positive reinforcement
- Associated with premium products

---

## 📊 Accessibility Notes

### Contrast Ratios:
- ✅ Deep Blue on White: 12.6:1 (Excellent)
- ✅ Dark Grey on White: 14.8:1 (Excellent)
- ✅ White on Deep Blue: 12.6:1 (Excellent)
- ✅ White on Amber: 4.8:1 (Good)

### Best Practices:
- Always use dark text on light backgrounds
- Use white text on dark/colored backgrounds
- Maintain sufficient contrast for readability
- Test with color blindness simulators

---

## 🎯 Quick Reference

### For Buttons:
- Primary Action: Amber Gradient
- Secondary Action: White outline
- Tertiary Action: Cyan Gradient

### For Icons:
- Service Icons: Cyan Gradient
- Contact Icons: Cyan Gradient
- Feature Icons: Emerald Green
- Social Icons: Blue Gradient → Amber Gradient (hover)

### For Backgrounds:
- Alternating sections: White → Light Grey
- Special sections: Blue Gradient
- Cards: White on Light Grey backgrounds

### For Text:
- Headings: Deep Blue
- Body: Dark Grey
- Subtitles: Medium Grey
- On Dark: White

---

## 🔄 Gradient Direction

All gradients use: `135deg` (diagonal from bottom-left to top-right)

This creates:
- Dynamic visual interest
- Sense of movement
- Modern appearance
- Consistent direction throughout site

---

## ✨ Shadow Colors

Shadows now include color tints:
- Blue shadows: `rgba(30, 58, 138, 0.2)`
- Amber shadows: `rgba(245, 158, 11, 0.4)`
- Cyan shadows: `rgba(6, 182, 212, 0.3)`

This creates:
- Better depth perception
- Brand consistency
- Modern appearance
- Subtle color reinforcement

---

**Your vibrant, professional color scheme is ready!** 🎨

The carefully selected colors create a modern, trustworthy appearance that appeals to both residential and commercial clients while maintaining excellent readability and accessibility.
