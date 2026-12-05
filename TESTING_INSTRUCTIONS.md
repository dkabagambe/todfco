# TODFCO Website Visual Testing Instructions

## How to Test the Website

### 1. Open in Browser
The site is running on http://localhost:8000

### 2. Test Mobile Navigation
1. Resize browser to mobile size (< 768px width) OR press F12 and click mobile icon
2. Click the hamburger menu (☰) in top right
3. Menu should slide down with all navigation links
4. Click a link - menu should close
5. Click outside menu - it should close

### 3. Test All Pages
Navigate through each page and check:
- index.html - Homepage
- services.html - Services
- about.html - About  
- contact.html - Contact form
- volunteer.html - Volunteer  
- donate.html - Donations
- blog.html - Blog
- gallery.html - Gallery
- resources.html - Resources

### 4. Check Responsiveness
Test at these breakpoints:
- 320px (small phone)
- 375px (iPhone)
- 425px (large phone)
- 768px (tablet)
- 1024px (laptop)
- 1440px (desktop)
- 1920px (large desktop)

### 5. What to Look For

#### Typography Issues
- [ ] Text too small to read (< 16px)
- [ ] Text too large (headings overwhelming)
- [ ] Inconsistent font families
- [ ] Poor line-height (text cramped)
- [ ] Bad color contrast

#### Layout Issues
- [ ] Horizontal scrollbar (content overflowing)
- [ ] Broken grid layouts
- [ ] Images not responsive
- [ ] Content overlapping
- [ ] Uneven spacing/padding

#### Navigation Issues
- [ ] Hamburger menu not clickable
- [ ] Menu doesn't open/close
- [ ] Links don't work
- [ ] Active page not highlighted
- [ ] Menu covers content

#### Interactive Issues
- [ ] Buttons not clickable
- [ ] Forms don't submit
- [ ] Hover states missing
- [ ] Animations jerky/broken
- [ ] Gallery lightbox not working

### 6. Browser Console
Press F12 and check Console tab for:
- JavaScript errors (red text)
- Missing resources (404 errors)
- CSS warnings

### 7. Report Format
Please describe issues like this:

**Page:** index.html  
**Issue:** Mobile menu doesn't open  
**Screen Size:** 375px  
**Browser:** Chromium  
**Description:** When I click hamburger, nothing happens

## Quick Test Script

```bash
# Reload page
Ctrl + R (or F5)

# Open Developer Tools
F12

# Toggle mobile view
Ctrl + Shift + M

# Test different sizes
Click device dropdown, select iPhone, iPad, etc.
```

## Current Status

✅ Mobile navigation JavaScript added
✅ Responsive CSS updated  
✅ Typography standardized to Cormorant Garamond
⏳ Waiting for visual testing feedback
⏳ Performance optimization pending
⏳ Accessibility improvements pending
