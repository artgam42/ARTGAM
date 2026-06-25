/* ============================================
   ART GAM — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initHeroAnimation();
    initStickyNav();
    initInternalHeaderScroll();
    initMobileMenu();
    initDropdowns();
    initCounters();
    initScrollReveal();
    initLightbox();
    initSlideshow();
});

/* ============================================
   HERO WORD CYCLING (Fade In / Fade Out)
   ============================================ */
function initHeroAnimation() {
    const container = document.querySelector('.hero-words-container');
    if (!container) return;

    const words = container.querySelectorAll('.hero-word');
    if (words.length === 0) return;

    let currentIndex = 0;
    words[0].classList.add('active');

    setInterval(() => {
        words[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % words.length;
        words[currentIndex].classList.add('active');
    }, 2000);
}

/* ============================================
   STICKY NAVIGATION (Home & Art Gam pages)
   ============================================ */
function initStickyNav() {
    const navWrapper = document.querySelector('.nav-wrapper');
    const heroSection = document.querySelector('.hero-section');

    if (!navWrapper || !heroSection) return;

    // Create a sentinel at the nav's original position
    const sentinel = document.createElement('div');
    sentinel.className = 'nav-sentinel';
    sentinel.style.cssText = 'height:1px;width:100%;pointer-events:none;';
    // Insert sentinel right after the nav wrapper inside hero
    navWrapper.parentNode.insertBefore(sentinel, navWrapper.nextSibling);

    // Create a placeholder to prevent layout shift
    const placeholder = document.createElement('div');
    placeholder.style.cssText = 'display:none;';
    navWrapper.parentNode.insertBefore(placeholder, navWrapper.nextSibling);

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    // Nav has scrolled out of view — make sticky
                    const rect = navWrapper.getBoundingClientRect();
                    placeholder.style.height = rect.height + 'px';
                    placeholder.style.display = 'block';
                    navWrapper.classList.add('is-sticky');
                } else {
                    // Nav is back in view — unstick
                    placeholder.style.display = 'none';
                    navWrapper.classList.remove('is-sticky');
                }
            });
        },
        { threshold: 0, rootMargin: '0px 0px 0px 0px' }
    );

    observer.observe(sentinel);
}

/* ============================================
   INTERNAL HEADER SCROLL EFFECT
   ============================================ */
function initInternalHeaderScroll() {
    const header = document.querySelector('.internal-header');
    if (!header) return;

    const onScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // Initial check
}

/* ============================================
   MOBILE MENU
   ============================================ */
function initMobileMenu() {
    const btn = document.querySelector('.mobile-menu-btn');
    const overlay = document.querySelector('.mobile-nav-overlay');

    if (!btn || !overlay) return;

    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        overlay.classList.toggle('open');
        document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    overlay.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            btn.classList.remove('active');
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('open')) {
            btn.classList.remove('active');
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
}

/* ============================================
   DROPDOWN MENUS
   ============================================ */
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.dropdown-trigger');
        if (!trigger) return;

        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            // Close others
            dropdowns.forEach(d => {
                if (d !== dropdown) d.classList.remove('open');
            });
            dropdown.classList.toggle('open');
        });
    });

    document.addEventListener('click', () => {
        dropdowns.forEach(d => d.classList.remove('open'));
    });
}

/* ============================================
   COUNTER ANIMATION
   ============================================ */
function initCounters() {
    const counters = document.querySelectorAll('.counter-value');
    if (counters.length === 0) return;

    const animateCounter = (el) => {
        const target = parseFloat(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const duration = 2200;
        const startTime = performance.now();
        const isDecimal = String(el.dataset.target).includes('.');

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = ease * target;

            if (isDecimal) {
                el.textContent = prefix + current.toFixed(1) + suffix;
            } else {
                el.textContent = prefix + Math.floor(current) + suffix;
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                // Ensure final value is exact
                if (isDecimal) {
                    el.textContent = prefix + target.toFixed(1) + suffix;
                } else {
                    el.textContent = prefix + target + suffix;
                }
            }
        };

        requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );

    counters.forEach(counter => observer.observe(counter));
}

/* ============================================
   SCROLL REVEAL
   ============================================ */
function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Stagger children if it's a group
                    const delay = entry.target.dataset.delay || 0;
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(el => observer.observe(el));
}

/* ============================================
   LIGHTBOX
   ============================================ */
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    const lightboxImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    // Open on click
    document.querySelectorAll('.gallery-item img, .lightbox-trigger').forEach(img => {
        img.addEventListener('click', () => {
            const src = img.dataset.full || img.src;
            lightboxImg.src = src;
            lightboxImg.alt = img.alt || '';
            lightbox.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
        // Clear src after animation
        setTimeout(() => {
            if (!lightbox.classList.contains('open')) {
                lightboxImg.src = '';
            }
        }, 300);
    };

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
            closeLightbox();
        }
    });
}




/* ============================================
   SLIDESHOW (Multiple Images)
   ============================================ */
function initSlideshow() {
    const slideshows = document.querySelectorAll('.slideshow');

    slideshows.forEach(slideshow => {
        const images = slideshow.querySelectorAll('.slide-img');
        if (images.length <= 1) return;

        let currentIndex = 0;

        setInterval(() => {
            images[currentIndex].classList.remove('opacity-100');
            images[currentIndex].classList.add('opacity-0');

            currentIndex = (currentIndex + 1) % images.length;

            images[currentIndex].classList.remove('opacity-0');
            images[currentIndex].classList.add('opacity-100');
        }, 3000);
    });
}
