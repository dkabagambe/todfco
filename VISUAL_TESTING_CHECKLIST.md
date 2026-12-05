# TODFCO Website Visual Testing Checklist

## 🌐 Open the Website
**URL:** http://localhost:8000

---

## 📱 Test Mobile Navigation (Most Important!)

### Desktop View (> 768px)
- [ ] Horizontal navigation menu visible
- [ ] All 9 links visible: Home, Services, About, Contact, Volunteer, Donate, Blog, Gallery, Resources
- [ ] Active page highlighted in blue
- [ ] Hover effects work on links
- [ ] Logo visible on left

### Mobile View (< 768px)
**How to test:** Resize browser or press F12 → Ctrl+Shift+M for mobile view

- [ ] Hamburger menu (☰) visible in top right
- [ ] Logo visible on left
- [ ] Navigation links hidden by default
- [ ] Click hamburger → menu slides down with white background
- [ ] All navigation links visible in vertical list
- [ ] Click a link → menu closes automatically
- [ ] Click outside menu → menu closes
- [ ] Press Escape key → menu closes
- [ ] Hamburger animates to X when open

---

## 🎨 Visual Design Check

### Typography
- [ ] All text readable (not too small)
- [ ] Headings properly sized (H1 largest → H6 smallest)
- [ ] Consistent font family (Cormorant Garamond)
- [ ] Good line-height (text not cramped)
- [ ] No text overflowing containers

### Colors & Contrast
- [ ] Text readable on all backgrounds
- [ ] Links visible and distinguishable
- [ ] Buttons have good contrast
- [ ] No color accessibility issues

### Layout
- [ ] No horizontal scrollbar
- [ ] Content centered properly
- [ ] Images don't overflow
- [ ] Sections have proper spacing
- [ ] Grid layouts not broken

### Images
- [ ] All images load
- [ ] Images responsive (resize with screen)
- [ ] No stretched/distorted images
- [ ] Alt text present (hover to check)

---

## 📄 Test Each Page

### 1. Homepage (index.html)
- [ ] Hero slider works
- [ ] Site name section visible
- [ ] Featured video loads
- [ ] Quick intro section
- [ ] Gender resilience section
- [ ] Impact statistics cards
- [ ] Our approach cards (4 items)
- [ ] Featured programs (4 items)
- [ ] How we work timeline
- [ ] Disaster cycle section
- [ ] Testimonials display
- [ ] Partners carousel
- [ ] Call to action section
- [ ] Footer complete

### 2. Services Page (services.html)
- [ ] Hero section loads
- [ ] Disaster risk reduction section
- [ ] Video plays (if present)
- [ ] Flood preparedness cards (3 items)
- [ ] Climate & environment section
- [ ] Capacity building grid
- [ ] Humanitarian response cards

### 3. About Page (about.html)
- [ ] Hero section
- [ ] Organization intro with image
- [ ] Vision/Mission/Objectives cards (3 items)
- [ ] Governance accordion functional
- [ ] Leadership team grid (7 members)
- [ ] Team photos display

### 4. Contact Page (contact.html)
- [ ] Hero section
- [ ] Contact cards (Phone, Email, Address)
- [ ] Google Map embed works
- [ ] Contact form displays
- [ ] Form fields functional
- [ ] Submit button works
- [ ] Emergency banner visible

### 5. Volunteer Page (volunteer.html)
- [ ] Hero section
- [ ] Why volunteer cards (3 items)
- [ ] Volunteer opportunities (4-6 cards)
- [ ] Application form
- [ ] Form submission works

### 6. Donate Page (donate.html)
- [ ] Hero section
- [ ] Impact cards (4 donation tiers)
- [ ] Payment methods (Mobile Money, Bank)
- [ ] Payment details visible
- [ ] Monthly giving form

### 7. Blog Page (blog.html)
- [ ] Hero section
- [ ] Featured story displays
- [ ] Category tabs work
- [ ] Blog post grid (6+ posts)
- [ ] Post images load
- [ ] Read more links work

### 8. Gallery Page (gallery.html)
- [ ] Hero section
- [ ] Category filters work
- [ ] Photo grid displays
- [ ] Click photo → lightbox opens
- [ ] Navigation arrows in lightbox
- [ ] Close lightbox button works
- [ ] Swipe gestures on mobile

### 9. Resources Page (resources.html)
- [ ] Hero section
- [ ] Resource categories
- [ ] Download links work
- [ ] FAQ accordion functional
- [ ] Emergency contacts visible

---

## 📐 Responsive Testing

### Test at These Exact Sizes

#### Small Mobile (320px)
- [ ] Homepage looks good
- [ ] Navigation works
- [ ] Text readable
- [ ] Buttons accessible

#### iPhone (375px)
- [ ] All pages functional
- [ ] Forms usable
- [ ] Images display correctly

#### Large Mobile (425px)
- [ ] Layout adapts well
- [ ] Grid items stack properly

#### Tablet Portrait (768px)
- [ ] 2-column layouts where appropriate
- [ ] Navigation transitions smoothly

#### Tablet Landscape (1024px)
- [ ] 3-4 column grids
- [ ] Desktop navigation appears

#### Laptop (1366px)
- [ ] Full desktop layout
- [ ] All content visible

#### Desktop (1920px)
- [ ] Content doesn't stretch too wide
- [ ] Max-width containers work

---

## 🔧 Browser Console Check

**How:** Press F12 → Console tab

### Look For:
- [ ] ✅ No red JavaScript errors
- [ ] ✅ No 404 errors (missing files)
- [ ] ✅ No CSS warnings
- [ ] ✅ "TODFCO Website Initialized Successfully! 🚀" message

### Common Errors to Fix:
- ❌ "Cannot read property" → JavaScript error
- ❌ "404 Not Found" → Missing file
- ❌ "CORS policy" → Asset loading issue

---

## 🎯 Interactive Elements

### Forms
- [ ] All input fields work
- [ ] Required fields validated
- [ ] Submit buttons functional
- [ ] Error messages display
- [ ] Success messages show

### Buttons
- [ ] All buttons clickable
- [ ] Hover effects work
- [ ] Active states visible
- [ ] Loading states (if applicable)

### Links
- [ ] All navigation links work
- [ ] External links open in new tab
- [ ] Anchor links scroll smoothly
- [ ] Active page highlighted

### Animations
- [ ] Smooth transitions
- [ ] No janky animations
- [ ] Fade-in effects work
- [ ] Hover effects smooth

---

## ⚡ Performance Check

### Page Load
- [ ] Pages load in < 3 seconds
- [ ] No significant lag
- [ ] Smooth scrolling

### Images
- [ ] Load progressively
- [ ] No massive file sizes
- [ ] Optimized for web

---

## ♿ Accessibility Quick Check

- [ ] Can navigate with Tab key
- [ ] Focus indicators visible
- [ ] Buttons have proper labels
- [ ] Forms have labels
- [ ] Color contrast adequate

---

## 📝 Issue Reporting Template

**Page:** [page name]  
**Issue:** [description]  
**Screen Size:** [e.g., 375px mobile]  
**Browser:** [e.g., Chromium 120]  
**Steps to Reproduce:**
1. 
2. 
3. 

**Expected:** [what should happen]  
**Actual:** [what actually happens]  
**Screenshot:** [if applicable]

---

## ✅ Sign-Off Checklist

Before declaring website production-ready:

- [ ] All 9 pages tested
- [ ] Mobile navigation works perfectly
- [ ] No JavaScript errors in console
- [ ] All images load
- [ ] Forms functional
- [ ] Responsive at all breakpoints
- [ ] Typography consistent
- [ ] No horizontal scroll
- [ ] Footer on all pages
- [ ] Cross-browser tested

---

## 🚀 Final Test

**The 60-Second Test:**
1. Open homepage ✓
2. Click hamburger menu on mobile ✓
3. Navigate to 3 random pages ✓
4. Resize browser from 320px to 1920px ✓
5. Check console for errors ✓
6. Submit a form ✓

**If all pass → Website is ready! 🎉**

---

**Last Updated:** December 5, 2026  
**Status:** Ready for Testing
