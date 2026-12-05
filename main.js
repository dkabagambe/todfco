// Set dynamic copyright year
document.addEventListener("DOMContentLoaded", function () {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

// Mobile Navigation Menu Toggle
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const body = document.body;

  if (hamburger && navMenu) {
    // Toggle menu on hamburger click
    hamburger.addEventListener("click", function (e) {
      e.stopPropagation();
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
      body.classList.toggle("menu-open");
      hamburger.setAttribute("aria-expanded", String(navMenu.classList.contains("active")));
      hamburger.setAttribute("aria-label", navMenu.classList.contains("active") ? "Close navigation menu" : "Open navigation menu");
    });

    // Close menu when clicking a nav link
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        body.classList.remove("menu-open");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (e) {
      if (
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target) &&
        navMenu.classList.contains("active")
      ) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        body.classList.remove("menu-open");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");
      }
    });

    // Close menu on escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navMenu.classList.contains("active")) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        body.classList.remove("menu-open");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");
      }
    });
  }
});
document.addEventListener("DOMContentLoaded", function () {
  // Enhanced Scroll Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-fadeInUp");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document
    .querySelectorAll(
      ".stat-card, .approach-card, .program-card, .timeline-item, .gallery-item, .testimonial-item, .partner-item",
    )
    .forEach((el) => {
      observer.observe(el);
    });

  // Header scroll effect
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");
    if (!header) return;
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Counter animation for statistics
  const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current) + "+";
    }, 20);
  };

  // Trigger counter animation when visible
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (
          entry.isIntersecting &&
          !entry.target.classList.contains("animated")
        ) {
          const text = entry.target.textContent;
          const number = parseInt(text.replace(/[^0-9]/g, ""));
          animateCounter(entry.target, number);
          entry.target.classList.add("animated");
        }
      });
    },
    { threshold: 0.5 },
  );

  document.querySelectorAll(".stat-number").forEach((counter) => {
    counterObserver.observe(counter);
  });

  // Category filters shared by the blog and photo gallery.
  document.querySelectorAll(".category-tabs").forEach((tabs) => {
    const buttons = [...tabs.querySelectorAll(".category-tab")];
    const section = tabs.closest("section")?.nextElementSibling;
    const items = section?.querySelectorAll(".blog-post, .gallery-item");
    if (!items?.length) return;
    const blog = items[0].classList.contains("blog-post");
    const loadMore = blog ? section.querySelector(".load-more-btn") : null;
    const pageSize = 6;
    let selectedCategory = "all";
    let shown = pageSize;

    const render = () => {
      const matches = [...items].filter((item) => selectedCategory === "all" || item.dataset.category === selectedCategory);
      [...items].forEach((item) => {
        const index = matches.indexOf(item);
        item.hidden = index === -1 || (blog && index >= shown);
      });
      if (loadMore) {
        loadMore.hidden = selectedCategory !== "all" || matches.length <= shown;
        loadMore.textContent = shown >= matches.length ? "All posts shown" : "Load More Posts";
        loadMore.disabled = shown >= matches.length;
      }
    };

    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.classList.contains("active")));
      button.addEventListener("click", () => {
        selectedCategory = button.dataset.category || "all";
        shown = pageSize;
        buttons.forEach((tab) => {
          const active = tab === button;
          tab.classList.toggle("active", active);
          tab.setAttribute("aria-pressed", String(active));
        });
        render();
      });
    });
    if (loadMore) loadMore.addEventListener("click", () => { shown += pageSize; render(); });

    const requestedCategory = new URLSearchParams(window.location.search).get("category");
    const requestedTab = buttons.find((button) => button.dataset.category === requestedCategory);
    if (requestedTab) {
      selectedCategory = requestedCategory;
      buttons.forEach((button) => {
        const active = button === requestedTab;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }
    render();
  });

  // Reveal and validate custom gift amounts only when selected.
  const customAmountSelect = document.getElementById("monthly-amount");
  const customAmountGroup = document.getElementById("custom-amount-group");
  const customAmountInput = document.getElementById("custom-amount");
  if (customAmountSelect && customAmountGroup && customAmountInput) {
    const syncCustomAmount = () => {
      const custom = customAmountSelect.value === "other";
      customAmountGroup.hidden = !custom;
      customAmountGroup.style.display = custom ? "" : "none";
      customAmountInput.required = custom;
    };
    customAmountSelect.addEventListener("change", syncCustomAmount);
    syncCustomAmount();
  }
  const oneTimeForm = document.getElementById("donationForm");
  const customGift = document.querySelector(".custom-amount-input");
  const amountRadios = document.querySelectorAll('input[name="amount"]');
  const customRadio = [...amountRadios].find((radio) => radio.value === "other");
  const customGiftInput = customGift?.querySelector("input");
  const syncOneTimeAmount = () => {
    if (!customGift || !customRadio || !customGiftInput) return;
    const custom = customRadio.checked;
    customGift.hidden = !custom;
    customGift.style.display = custom ? "" : "none";
    customGiftInput.required = custom;
  };
  amountRadios.forEach((radio) => radio.addEventListener("change", syncOneTimeAmount));
  syncOneTimeAmount();

  // Enforce the photo upload limit advertised beside the gallery submission form.
  const photoUpload = document.getElementById("photo-upload");
  if (photoUpload) {
    const maxFiles = Number(photoUpload.dataset.maxFiles) || 5;
    const syncPhotoUploadValidity = () => {
      const tooMany = photoUpload.files.length > maxFiles;
      photoUpload.setCustomValidity(tooMany ? `Choose no more than ${maxFiles} photos.` : "");
      const note = document.getElementById("photo-upload-note");
      if (note) note.textContent = tooMany
        ? `Please choose no more than ${maxFiles} photos. You selected ${photoUpload.files.length}.`
        : `You can upload up to ${maxFiles} photos at once`;
    };
    photoUpload.addEventListener("change", syncPhotoUploadValidity);
    syncPhotoUploadValidity();
  }

  // Use native form validation so required checkboxes, email fields and selects
  // receive the browser's correct accessible feedback.
  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      if (!form.checkValidity()) {
        e.preventDefault();
        form.reportValidity();
      }
    });
  });

  // Add hover effects to cards
  const cards = document.querySelectorAll(
    ".stat-card, .approach-card, .program-card",
  );
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0) scale(1)";
    });
  });

  // Accessible keyboard and pointer interaction for the site accordions.
  [
    [".faq-header", ".faq-item"],
    [".accordion-header", ".accordion-item"],
  ].forEach(([headerSelector, itemSelector]) => {
    const headers = document.querySelectorAll(headerSelector);
    headers.forEach((header, index) => {
      const item = header.closest(itemSelector);
      if (!item) return;
      const panel = item.querySelector(":scope > :not(.faq-header):not(.accordion-header)");
      if (panel && !panel.id) panel.id = `${itemSelector.slice(1)}-panel-${index + 1}`;
      header.setAttribute("role", "button");
      header.setAttribute("tabindex", "0");
      if (panel) header.setAttribute("aria-controls", panel.id);
      const toggle = () => {
        const opening = !item.classList.contains("active");
        document.querySelectorAll(itemSelector).forEach((other) => {
          other.classList.remove("active");
          const otherHeader = other.querySelector(headerSelector);
          if (otherHeader) otherHeader.setAttribute("aria-expanded", "false");
        });
        if (opening) item.classList.add("active");
        header.setAttribute("aria-expanded", String(opening));
      };
      header.setAttribute("aria-expanded", String(item.classList.contains("active")));
      header.addEventListener("click", toggle);
      header.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      });
    });
  });

  console.log("TODFCO Website Initialized Successfully! 🚀");
});

// Gallery Lightbox Functionality
class GalleryLightbox {
  constructor() {
    this.lightbox = document.getElementById("gallery-lightbox");
    this.lightboxImage = document.getElementById("lightbox-image");
    this.lightboxTitle = document.getElementById("lightbox-title");
    this.lightboxDescription = document.getElementById("lightbox-description");
    this.lightboxDate = document.getElementById("lightbox-date");
    this.currentImageSpan = document.getElementById("current-image");
    this.totalImagesSpan = document.getElementById("total-images");
    this.prevBtn = document.querySelector(".lightbox-prev");
    this.nextBtn = document.querySelector(".lightbox-next");
    this.closeBtn = document.querySelector(".lightbox-close");
    this.loading = document.querySelector(".lightbox-loading");

    this.currentIndex = 0;
    this.galleryItems = [];
    this.isOpen = false;
    this.activeItems = this.galleryItems;
    this.lastFocusedElement = null;

    this.init();
  }

  init() {
    if (!this.lightbox || !this.lightboxImage || !this.totalImagesSpan || !this.closeBtn || !this.prevBtn || !this.nextBtn) return;
    // Collect all gallery items
    this.galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

    if (this.galleryItems.length === 0) {
      console.log("No gallery items found");
      return;
    }

    // Update total images counter
    this.totalImagesSpan.textContent = this.galleryItems.length;
    this.lightbox.setAttribute("role", "dialog");
    this.lightbox.setAttribute("aria-modal", "true");
    this.lightbox.setAttribute("aria-label", "Photo gallery viewer");
    this.lightbox.setAttribute("tabindex", "-1");

    // Add click handlers to gallery items
    this.galleryItems.forEach((item, index) => {
      item.style.cursor = "pointer";
      item.setAttribute("role", "button");
      item.setAttribute("tabindex", "0");
      item.setAttribute("aria-label", `View ${item.querySelector("img")?.alt || `photo ${index + 1}`}`);
      item.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.activeItems = this.galleryItems.filter((galleryItem) => !galleryItem.hidden);
        this.currentIndex = this.activeItems.indexOf(item);
        this.lastFocusedElement = item;
        this.openLightbox();
      });
      item.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          item.click();
        }
      });
    });

    // Close button handler
    this.closeBtn.addEventListener("click", () => {
      this.closeLightbox();
    });

    // Overlay click to close
    this.lightbox.addEventListener("click", (e) => {
      if (
        e.target === this.lightbox ||
        e.target.classList.contains("lightbox-overlay")
      ) {
        this.closeLightbox();
      }
    });

    // Navigation handlers
    this.prevBtn.addEventListener("click", () => {
      this.navigate(-1);
    });

    this.nextBtn.addEventListener("click", () => {
      this.navigate(1);
    });

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (!this.isOpen) return;

      if (e.key === "Escape") {
        this.closeLightbox();
      } else if (e.key === "ArrowLeft") {
        this.navigate(-1);
      } else if (e.key === "ArrowRight") {
        this.navigate(1);
      }
    });

    console.log(
      "Gallery lightbox initialized with",
      this.galleryItems.length,
      "items",
    );

    // Setup touch gestures for mobile
    this.setupTouchGestures();
  }

  openLightbox() {
    this.isOpen = true;
    this.lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
    this.closeBtn.focus();
    this.loadImage(this.currentIndex);
  }

  closeLightbox() {
    this.isOpen = false;
    this.lightbox.classList.remove("active");
    document.body.style.overflow = "";
    this.lastFocusedElement?.focus();
  }

  loadImage(index) {
    const item = this.activeItems[index];
    if (!item) return;

    // Show loading
    this.loading.style.display = "block";
    this.lightboxImage.style.opacity = "0";

    const img = item.querySelector("img");
    const title = item.querySelector("h3")?.textContent || "";
    const description = item.querySelector("p")?.textContent || "";
    const date = item.querySelector(".gallery-date")?.textContent || "";

    // Create new image to preload
    const newImg = new Image();
    newImg.onload = () => {
      this.lightboxImage.src = newImg.src;
      this.lightboxTitle.textContent = title;
      this.lightboxDescription.textContent = description;
      this.lightboxDate.textContent = date;
      this.currentImageSpan.textContent = index + 1;
      this.totalImagesSpan.textContent = this.activeItems.length;

      // Hide loading, show image
      this.loading.style.display = "none";
      this.lightboxImage.style.opacity = "1";
    };

    newImg.onerror = () => {
      console.error("Failed to load image:", img.src);
      this.loading.style.display = "none";
    };

    newImg.src = img.src;
  }

  navigate(direction) {
    this.currentIndex += direction;

    // Wrap around
    if (this.currentIndex < 0) {
      this.currentIndex = this.activeItems.length - 1;
    } else if (this.currentIndex >= this.activeItems.length) {
      this.currentIndex = 0;
    }

    this.loadImage(this.currentIndex);
  }

  // Touch gesture support
  setupTouchGestures() {
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e) => {
      if (!this.isOpen) return;
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e) => {
      if (!this.isOpen) return;

      touchEndX = e.changedTouches[0].screenX;
      const swipeDistance = touchEndX - touchStartX;

      // Minimum swipe distance
      if (Math.abs(swipeDistance) > 50) {
        if (swipeDistance > 0) {
          // Swipe right - previous image
          this.navigate(-1);
        } else {
          // Swipe left - next image
          this.navigate(1);
        }
      }
    };

    // Add touch event listeners
    this.lightbox.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    this.lightbox.addEventListener("touchend", handleTouchEnd, {
      passive: true,
    });
  }
}

// Initialize gallery lightbox
document.addEventListener("DOMContentLoaded", () => {
  new GalleryLightbox();
});

// Hero Slider
document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".hero-slide");
  const dotsContainer = document.querySelector(".slider-dots");
  if (!slides.length || !dotsContainer) return;

  let current = 0;
  let timer;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "slider-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function goTo(n) {
    slides[current].classList.remove("active");
    dotsContainer.children[current].classList.remove("active");
    current = (n + slides.length) % slides.length;
    slides[current].classList.add("active");
    dotsContainer.children[current].classList.add("active");
    resetTimer();
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  document.querySelector(".slider-prev").addEventListener("click", () => goTo(current - 1));
  document.querySelector(".slider-next").addEventListener("click", () => goTo(current + 1));

  // Touch swipe
  let touchStartX = 0;
  const sliderEl = document.querySelector(".hero-slider");
  sliderEl.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  sliderEl.addEventListener("touchend", e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  });

  resetTimer();
});

// Owl Carousel for Partners
if (window.jQuery) $(document).ready(function () {
  const $partners = $(".partners-carousel");
  if ($partners.children(".partner-item").length > 1) $partners.owlCarousel({
    loop: true,
    margin: 30,
    nav: true,
    dots: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    smartSpeed: 800,
    responsive: {
      0: {
        items: 1,
        nav: false,
        dots: true,
      },
      480: {
        items: 2,
        nav: false,
        dots: true,
      },
      768: {
        items: 3,
        nav: true,
        dots: true,
      },
      1024: {
        items: 4,
        nav: true,
        dots: true,
      },
      1200: {
        items: 5,
        nav: true,
        dots: true,
      },
    },
  });
});
