#!/usr/bin/env node

/**
 * TODFCO Website Automated Visual & Functional Testing
 * Run with: node automated-check.js
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 TODFCO Website Comprehensive Analysis\n');
console.log('=' .repeat(60));

// Check all HTML files
const pages = [
  'index.html',
  'services.html',
  'about.html',
  'contact.html',
  'volunteer.html',
  'donate.html',
  'blog.html',
  'gallery.html',
  'resources.html'
];

const issues = [];
const passed = [];

// 1. Check if all pages exist
console.log('\n📄 Checking Page Files...');
pages.forEach(page => {
  if (fs.existsSync(page)) {
    passed.push(`✅ ${page} exists`);
  } else {
    issues.push(`❌ ${page} is missing`);
  }
});

// 2. Check mobile navigation code
console.log('\n📱 Checking Mobile Navigation...');
pages.forEach(page => {
  if (fs.existsSync(page)) {
    const content = fs.readFileSync(page, 'utf8');
    
    // Check hamburger menu HTML
    if (content.includes('<div class="hamburger">')) {
      passed.push(`✅ ${page} has hamburger menu HTML`);
    } else {
      issues.push(`❌ ${page} missing hamburger menu HTML`);
    }
    
    // Check mobile menu JavaScript
    if (content.includes('hamburger') && content.includes('addEventListener')) {
      passed.push(`✅ ${page} has mobile menu JavaScript`);
    } else {
      issues.push(`❌ ${page} missing mobile menu JavaScript`);
    }
    
    // Check main.js is linked
    if (content.includes('src="main.js"')) {
      passed.push(`✅ ${page} links to main.js`);
    } else {
      issues.push(`⚠️ ${page} doesn't link to main.js`);
    }
  }
});

// 3. Check CSS file
console.log('\n🎨 Checking CSS...');
if (fs.existsSync('styles.css')) {
  const css = fs.readFileSync('styles.css', 'utf8');
  
  // Check responsive breakpoints
  if (css.includes('@media (max-width: 768px)')) {
    passed.push('✅ Mobile breakpoint (768px) defined');
  } else {
    issues.push('❌ Missing mobile breakpoint');
  }
  
  if (css.includes('@media (max-width: 576px)')) {
    passed.push('✅ Small mobile breakpoint (576px) defined');
  } else {
    issues.push('❌ Missing small mobile breakpoint');
  }
  
  // Check mobile menu CSS
  if (css.includes('.nav-menu.active')) {
    passed.push('✅ Active mobile menu styles defined');
  } else {
    issues.push('❌ Missing .nav-menu.active styles');
  }
  
  // Check hamburger animation
  if (css.includes('.hamburger.active')) {
    passed.push('✅ Hamburger animation styles defined');
  } else {
    issues.push('❌ Missing hamburger animation');
  }
  
  // Check typography
  if (css.includes('Cormorant Garamond')) {
    passed.push('✅ Primary font (Cormorant Garamond) defined');
  } else {
    issues.push('❌ Primary font not defined');
  }
} else {
  issues.push('❌ styles.css not found');
}

// 4. Check JavaScript files
console.log('\n⚙️ Checking JavaScript...');
if (fs.existsSync('main.js')) {
  const js = fs.readFileSync('main.js', 'utf8');
  
  if (js.includes('hamburger') && js.includes('addEventListener')) {
    passed.push('✅ Mobile menu JavaScript in main.js');
  } else {
    issues.push('❌ Mobile menu JavaScript missing from main.js');
  }
  
  if (js.includes('DOMContentLoaded')) {
    passed.push('✅ DOM ready check in main.js');
  } else {
    issues.push('⚠️ No DOM ready check in main.js');
  }
} else {
  issues.push('❌ main.js not found');
}

// 5. Check for common issues
console.log('\n🔎 Checking for Common Issues...');
pages.forEach(page => {
  if (fs.existsSync(page)) {
    const content = fs.readFileSync(page, 'utf8');
    
    // Check viewport meta tag
    if (content.includes('name="viewport"')) {
      passed.push(`✅ ${page} has viewport meta tag`);
    } else {
      issues.push(`❌ ${page} missing viewport meta tag`);
    }
    
    // Check for inline styles (should be minimal)
    const inlineStyles = (content.match(/style="/g) || []).length;
    if (inlineStyles > 20) {
      issues.push(`⚠️ ${page} has ${inlineStyles} inline styles (consider moving to CSS)`);
    }
    
    // Check footer
    if (content.includes('<footer') || content.includes('class="footer"')) {
      passed.push(`✅ ${page} has footer`);
    } else {
      issues.push(`❌ ${page} missing footer`);
    }
  }
});

// Generate Report
console.log('\n' + '='.repeat(60));
console.log('\n📊 TEST RESULTS SUMMARY\n');
console.log(`Total Checks: ${passed.length + issues.length}`);
console.log(`✅ Passed: ${passed.length}`);
console.log(`❌ Issues Found: ${issues.length}\n`);

if (issues.length > 0) {
  console.log('🔴 ISSUES TO FIX:\n');
  issues.forEach(issue => console.log(issue));
}

console.log('\n' + '='.repeat(60));
console.log('\n📝 Next Steps:\n');
console.log('1. Open http://localhost:8000 in your browser');
console.log('2. Test mobile navigation (resize to < 768px width)');
console.log('3. Click hamburger menu - should open/close smoothly');
console.log('4. Test all pages for visual issues');
console.log('5. Check responsiveness at different screen sizes');
console.log('\n' + '='.repeat(60));

// Save detailed report
const report = {
  timestamp: new Date().toISOString(),
  passed: passed,
  issues: issues,
  summary: {
    total: passed.length + issues.length,
    passed: passed.length,
    issues: issues.length
  }
};

fs.writeFileSync('test-report.json', JSON.stringify(report, null, 2));
console.log('\n💾 Detailed report saved to: test-report.json\n');
