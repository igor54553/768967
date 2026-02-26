// ===== КУРСИ МАНІКЮРУ - ПРЕМІУМ ДИЗАЙН =====

// ===== MOBILE MENU =====
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuClose = document.getElementById('mobile-menu-close');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');

if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (mobileMenuClose && mobileMenu) {
    mobileMenuClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
}

mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== SIDEBAR ACTIVE LINK =====
const sections = document.querySelectorAll('section[id]');
const sidebarLinks = document.querySelectorAll('.sidebar__link');

const highlightSidebarLink = () => {
    const scrollY = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const sectionList = Array.from(sections);
    
    if (sectionList.length === 0) return;
    
    let activeSection = null;
    if (scrollY >= docHeight - 100) {
        activeSection = sectionList[sectionList.length - 1]?.getAttribute('id');
    } else {
        for (const section of sectionList) {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 200;
            const sectionId = section.getAttribute('id');
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                activeSection = sectionId;
                break;
            }
        }
    }
    
    if (activeSection) {
        const sidebarLink = document.querySelector(`.sidebar__link[data-section="${activeSection}"]`);
        if (sidebarLink) {
            sidebarLinks.forEach(link => link.classList.remove('active'));
            sidebarLink.classList.add('active');
        }
    }
};

// Оптимізований scroll listener з throttling та requestAnimationFrame
let scrollTimeout;
let lastScrollTime = 0;
const SCROLL_THROTTLE = 16; // ~60fps

const optimizedScrollHandler = () => {
    const now = Date.now();
    if (now - lastScrollTime >= SCROLL_THROTTLE) {
        lastScrollTime = now;
        if (scrollTimeout) {
            cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = requestAnimationFrame(highlightSidebarLink);
    }
};

window.addEventListener('scroll', optimizedScrollHandler, { passive: true });

// ===== SMOOTH SCROLLING =====
const allLinks = document.querySelectorAll('a[href^="#"]');

allLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== HERO SCROLL INDICATOR =====
const heroScrollIndicator = document.querySelector('.hero__scroll-indicator');
if (heroScrollIndicator) {
    heroScrollIndicator.addEventListener('click', () => {
        const nextSection = document.querySelector('#company');
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

// ===== SCROLL PROGRESS BAR =====
const scrollProgress = document.getElementById('scroll-progress');

const updateScrollProgress = () => {
    const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollTotal <= 0 || !scrollProgress) return;
    
    const scrollCurrent = window.pageYOffset;
    const scrollPercent = Math.min(100, Math.max(0, (scrollCurrent / scrollTotal) * 100));
    
    scrollProgress.style.width = scrollPercent + '%';
};

// Оптимізований scroll progress з requestAnimationFrame
let progressTimeout;
const updateScrollProgressOptimized = () => {
    if (progressTimeout) {
        cancelAnimationFrame(progressTimeout);
    }
    progressTimeout = requestAnimationFrame(updateScrollProgress);
};
window.addEventListener('scroll', updateScrollProgressOptimized, { passive: true });

// ===== GALLERY FILTER =====
const filterButtons = document.querySelectorAll('.filter__btn');
const galleryItems = document.querySelectorAll('.gallery__item');

if (filterButtons.length > 0 && galleryItems.length > 0) {
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            
            if (filterValue === 'all' || itemCategory === filterValue) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});
}

// ===== TESTIMONIALS CAROUSEL (10 відгуків) =====
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonials__carousel .testimonial__card');
const dots = document.querySelectorAll('.testimonials__dots .dot');
const prevBtn = document.querySelector('.testimonial__nav-prev');
const nextBtn = document.querySelector('.testimonial__nav-next');
const carousel = document.querySelector('.testimonials__carousel');

const showTestimonial = (index) => {
    // Hide all testimonials
    testimonialCards.forEach(card => {
        card.classList.remove('active');
    });
    
    // Show current testimonial
    if (testimonialCards[index]) {
        testimonialCards[index].classList.add('active');
    }
    
    // Update dots
    if (dots && dots.length > 0) {
        dots.forEach(dot => dot.classList.remove('active'));
        if (dots[index]) dots[index].classList.add('active');
    }
    
    currentTestimonial = index;
};

// Initialize - show first testimonial
if (testimonialCards.length > 0) {
    showTestimonial(0);
}

if (testimonialCards.length === 0) {
    testimonialInterval = null;
}

if (prevBtn && testimonialCards.length > 0) {
    prevBtn.addEventListener('click', () => {
        const newIndex = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(newIndex);
        resetTestimonialInterval();
    });
}

if (nextBtn && testimonialCards.length > 0) {
    nextBtn.addEventListener('click', () => {
        const newIndex = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(newIndex);
        resetTestimonialInterval();
    });
}

if (dots && dots.length > 0) {
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index);
            resetTestimonialInterval();
        });
    });
}

// Auto-slide testimonials
let testimonialInterval;
const startAutoSlide = () => {
    if (testimonialInterval) {
        clearInterval(testimonialInterval);
    }
    if (testimonialCards.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        testimonialInterval = setInterval(() => {
            const newIndex = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(newIndex);
        }, 5000);
    }
};

const resetTestimonialInterval = () => {
    startAutoSlide();
};

// Start auto-slide on load
startAutoSlide();

// ===== BOOKING FORM =====
const BOOKING_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyXjvHFQsuhcsiPGqjszMhp0lzOKz3qYx-pK_r7aUY_yCJV__MVk9dQ3NYTGAQJbndkXQ/exec';
const bookingForm = document.getElementById('booking-form');

const showBookingNotification = ({ title, message, isError = false }) => {
    const notification = document.createElement('div');
    const gradient = isError
        ? 'linear-gradient(135deg, #d64545 0%, #f05a5a 100%)'
        : 'linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)';

    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: ${gradient};
        color: #0a0a0a;
        padding: 40px 60px;
        border-radius: 20px;
        box-shadow: 0 8px 40px rgba(212, 175, 55, 0.4);
        z-index: 10000;
        text-align: center;
        animation: slideIn 0.5s ease;
    `;

    notification.innerHTML = `
        <i class="fas ${isError ? 'fa-exclamation-circle' : 'fa-check-circle'}" style="font-size: 48px; margin-bottom: 20px; display: block;"></i>
        <h3 style="font-size: 28px; margin-bottom: 15px; font-family: 'Cormorant Garamond', serif;">${title}</h3>
        <p style="font-size: 16px; font-weight: 500;">${message}</p>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 5000);
};

if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = bookingForm.querySelector('button[type="submit"]');
        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Відправляємо...';
        }

        const formData = new FormData(bookingForm);
        const payload = {
            formType: 'booking',
            name: String(formData.get('name') || '').trim(),
            phone: String(formData.get('phone') || '').trim(),
            email: String(formData.get('email') || '').trim(),
            message: String(formData.get('message') || '').trim(),
            pageUrl: window.location.href,
            sentAt: new Date().toISOString()
        };

        try {
            await fetch(BOOKING_APPS_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            showBookingNotification({
                title: 'Дякуємо за заявку!',
                message: 'Наш адміністратор зв\'яжеться з вами протягом 15 хвилин'
            });

            bookingForm.reset();
        } catch (err) {
            console.warn('Помилка відправки форми:', err);
            showBookingNotification({
                title: 'Не вдалося відправити',
                message: 'Спробуйте ще раз трохи пізніше',
                isError: true
            });
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
            }
        }
    });
}

// ===== GALLERY IMAGE VIEW =====
const galleryViewButtons = document.querySelectorAll('.gallery__view');

galleryViewButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Create modal overlay
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(10, 10, 10, 0.95);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        `;
        
        modal.innerHTML = `
            <button style="
                position: absolute;
                top: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: rgba(212, 175, 55, 0.1);
                border: 1px solid rgba(212, 175, 55, 0.3);
                border-radius: 50%;
                color: #D4AF37;
                font-size: 24px;
                cursor: pointer;
                transition: all 0.3s ease;
            " onmouseover="this.style.background='#D4AF37'; this.style.color='#0a0a0a';" 
               onmouseout="this.style.background='rgba(212, 175, 55, 0.1)'; this.style.color='#D4AF37';">
                <i class="fas fa-times"></i>
            </button>
            <div style="
                max-width: 90%;
                max-height: 90%;
                background: linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%);
                border-radius: 20px;
                padding: 60px;
                text-align: center;
            ">
                <i class="fas fa-camera" style="font-size: 80px; color: #0a0a0a; opacity: 0.5; margin-bottom: 20px;"></i>
                <h3 style="font-size: 32px; color: #0a0a0a; font-family: 'Cormorant Garamond', serif; margin-bottom: 15px;">Трансформація До/Після</h3>
                <p style="font-size: 18px; color: #0a0a0a; font-weight: 500;">Тут буде реальне зображення результатів роботи</p>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Close modal on click
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('button')) {
                modal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(modal);
                    document.body.style.overflow = '';
                }, 300);
            }
        });
    });
});

// ===== AOS ANIMATION INITIALIZATION =====
if (typeof AOS !== 'undefined') {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    AOS.init({
        duration: prefersReducedMotion ? 0 : 1000,
        easing: 'ease-out-cubic',
        once: true,
        offset: window.innerWidth < 768 ? 50 : 100,
        delay: prefersReducedMotion ? 0 : 100,
        disable: prefersReducedMotion || window.innerWidth < 480 ? 'mobile' : false
    });
}

// ===== PARALLAX EFFECT ON SCROLL (Desktop Only) =====
const parallaxElements = document.querySelectorAll('[data-parallax]');

// Only enable parallax on desktop devices to improve mobile performance
if (window.innerWidth > 768 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    
    const parallaxScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                
                parallaxElements.forEach(element => {
                    const speed = element.getAttribute('data-parallax') || 0.5;
                    const yPos = -(scrolled * speed);
                    element.style.transform = `translateY(${yPos}px)`;
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    };
    
    // Оптимізований parallax scroll
    let parallaxTimeout;
    const parallaxScrollOptimized = () => {
        if (parallaxTimeout) {
            cancelAnimationFrame(parallaxTimeout);
        }
        parallaxTimeout = requestAnimationFrame(parallaxScroll);
    };
    window.addEventListener('scroll', parallaxScrollOptimized, { passive: true });
}

// ===== HERO PARALLAX & MOUSE EFFECT =====
const heroImage = document.querySelector('.hero__image');
const heroPortrait = document.querySelector('.hero__portrait');
const heroSection = document.querySelector('.hero.section');
const heroLeaves = document.querySelectorAll('.hero__leaf');
const heroLargeText = document.querySelector('.hero__large-text');

if (heroSection && window.innerWidth > 768) {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollY = 0;
    
    // Mouse move parallax effect
    heroSection.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 15;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 15;
    });
    
    // Smooth mouse follow animation
    const animateMouseParallax = () => {
        currentX += (mouseX - currentX) * 0.03;
        currentY += (mouseY - currentY) * 0.03;
        
        const scrollOffset = scrollY * 0.2;
        
        if (heroPortrait) {
            heroPortrait.style.transform = `translate(${currentX * 0.2}px, ${currentY * 0.2 - scrollOffset * 0.3}px)`;
        }
        
        if (heroLargeText) {
            // Легкий паралакс для великого тексту
            heroLargeText.style.transform = `translate(${currentX * 0.05}px, ${currentY * 0.05}px)`;
        }
        
        heroLeaves.forEach((leaf, index) => {
            const speed = (index % 3 + 1) * 0.05;
            const baseTransform = leaf.getAttribute('data-base-transform') || '';
            leaf.style.transform = `${baseTransform} translate(${currentX * speed}px, ${currentY * speed}px)`;
        });
        
        requestAnimationFrame(animateMouseParallax);
    };
    
    // Store base transforms for leaves
    heroLeaves.forEach(leaf => {
        const computedStyle = window.getComputedStyle(leaf);
        const transform = computedStyle.transform;
        leaf.setAttribute('data-base-transform', transform || '');
    });
    
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animateMouseParallax();
    }
    
    // Scroll parallax for hero elements
    const heroScrollParallax = () => {
        scrollY = window.pageYOffset;
    };
    
    // Оптимізований hero parallax scroll
    let heroParallaxTimeout;
    const heroScrollParallaxOptimized = () => {
        if (heroParallaxTimeout) {
            cancelAnimationFrame(heroParallaxTimeout);
        }
        heroParallaxTimeout = requestAnimationFrame(heroScrollParallax);
    };
    window.addEventListener('scroll', heroScrollParallaxOptimized, { passive: true });
}

// ===== ANIMATED COUNTER =====
const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.dataset.suffix || '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counters = document.querySelectorAll('.stats-number, .master__stat strong');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const text = entry.target.textContent;
            const value = parseInt(text.replace(/\D/g, ''));
            const suffix = text.replace(/[\d\s]/g, '');
            entry.target.dataset.suffix = suffix;
            animateValue(entry.target, 0, value, 2000);
        }
    });
}, observerOptions);

counters.forEach(counter => counterObserver.observe(counter));

// ===== CURSOR GLOW EFFECT (Desktop Only) =====
const createCursorGlow = () => {
    // Only create cursor effect on desktop devices (non-touch)
    if (window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024) {
        const cursor = document.createElement('div');
        cursor.className = 'cursor-glow';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid #D4AF37;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.2s ease;
            display: block;
        `;
        document.body.appendChild(cursor);
        
        const cursorDot = document.createElement('div');
        cursorDot.className = 'cursor-dot';
        cursorDot.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: #D4AF37;
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            display: block;
        `;
        document.body.appendChild(cursorDot);
        
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            cursorDot.style.left = mouseX - 4 + 'px';
            cursorDot.style.top = mouseY - 4 + 'px';
        });
        
        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            
            cursor.style.left = cursorX - 10 + 'px';
            cursor.style.top = cursorY - 10 + 'px';
            
            requestAnimationFrame(animateCursor);
        };
        
        animateCursor();
        
        // Hide default cursor on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, select');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
            });
        });
    }
};

createCursorGlow();

// ===== PREMIUM PAGE LOADER =====
const createPageLoader = () => {
    const loader = document.createElement('div');
    loader.className = 'preloader';
    loader.innerHTML = `
        <div class="preloader__bg">
            <div class="preloader__glow preloader__glow--1"></div>
            <div class="preloader__glow preloader__glow--2"></div>
            <div class="preloader__nails">
                <span class="preloader__nail" data-nail="0"></span>
                <span class="preloader__nail" data-nail="1"></span>
                <span class="preloader__nail" data-nail="2"></span>
                <span class="preloader__nail" data-nail="3"></span>
                <span class="preloader__nail" data-nail="4"></span>
            </div>
            <div class="preloader__sparkles">
                <i class="fas fa-gem preloader__sparkle"></i>
                <i class="fas fa-sparkles preloader__sparkle"></i>
                <i class="fas fa-gem preloader__sparkle"></i>
                <i class="fas fa-sparkles preloader__sparkle"></i>
                <i class="fas fa-gem preloader__sparkle"></i>
                <i class="fas fa-sparkles preloader__sparkle"></i>
            </div>
        </div>
        <div class="preloader__content">
            <div class="preloader__icon-wrap">
                <div class="preloader__icon-glow"></div>
                <div class="preloader__icon">
                    <i class="fas fa-hand-sparkles"></i>
                </div>
            </div>
            <h2 class="preloader__title">КУРСИ МАНІКЮРУ</h2>
            <p class="preloader__subtitle preloader__subtitle--dynamic">Готуємо нігті...</p>
            <div class="preloader__progress-wrap">
                <div class="preloader__progress preloader__progress--bottle">
                    <div class="preloader__progress-bar"></div>
                </div>
                <span class="preloader__percentage">0%</span>
            </div>
        </div>
    `;
    
    document.body.appendChild(loader);
    
    // Додаємо стилі для прелоадера
    const style = document.createElement('style');
    style.id = 'preloader-styles';
    style.textContent = `
        .preloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            background: #0d0a08;
        }
        
        .preloader__bg {
            position: absolute;
            inset: 0;
            overflow: hidden;
        }
        
        .preloader__glow {
            position: absolute;
            border-radius: 50%;
            filter: blur(80px);
            opacity: 0.4;
            animation: preloaderGlowFloat 6s ease-in-out infinite;
        }
        
        .preloader__glow--1 {
            width: 300px;
            height: 300px;
            background: rgba(255, 127, 80, 0.25);
            top: 10%;
            left: 20%;
            animation-delay: 0s;
        }
        
        .preloader__glow--2 {
            width: 250px;
            height: 250px;
            background: rgba(255, 160, 122, 0.2);
            bottom: 15%;
            right: 15%;
            animation-delay: 2s;
        }
        
        .preloader__glow--3 {
            width: 200px;
            height: 200px;
            background: rgba(255, 140, 66, 0.15);
            top: calc(50% - 100px);
            left: calc(50% - 100px);
            animation-delay: 4s;
        }
        
        .preloader__sparkles {
            position: absolute;
            inset: 0;
            pointer-events: none;
        }
        
        .preloader__sparkle {
            position: absolute;
            font-size: 11px;
            color: #FF7F50;
            opacity: 0;
            animation: preloaderSparkle 2.5s ease-in-out infinite;
            text-shadow: 0 0 12px rgba(255, 127, 80, 0.8), 0 0 24px rgba(255, 160, 122, 0.5);
        }
        
        .preloader__sparkle:nth-child(1) { top: 18%; left: 15%; animation-delay: 0s; font-size: 10px; }
        .preloader__sparkle:nth-child(2) { top: 28%; right: 18%; animation-delay: 0.4s; font-size: 14px; }
        .preloader__sparkle:nth-child(3) { top: 58%; left: 10%; animation-delay: 0.8s; font-size: 8px; }
        .preloader__sparkle:nth-child(4) { top: 72%; right: 15%; animation-delay: 1.2s; font-size: 12px; }
        .preloader__sparkle:nth-child(5) { bottom: 22%; left: 22%; animation-delay: 1.6s; font-size: 10px; }
        .preloader__sparkle:nth-child(6) { top: 42%; right: 10%; animation-delay: 2s; font-size: 11px; }
        
        .preloader__nails {
            position: absolute;
            bottom: 18%;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 8px;
            align-items: flex-end;
        }
        
        .preloader__nail {
            width: 14px;
            height: 24px;
            background: rgba(255, 127, 80, 0.25);
            border-radius: 4px 4px 0 0;
            border: 1px solid rgba(255, 127, 80, 0.35);
            animation: preloaderNailPulse 1.5s ease-in-out infinite;
        }
        
        .preloader__nail:nth-child(1) { height: 20px; animation-delay: 0s; }
        .preloader__nail:nth-child(2) { height: 26px; animation-delay: 0.15s; }
        .preloader__nail:nth-child(3) { height: 28px; animation-delay: 0.3s; }
        .preloader__nail:nth-child(4) { height: 24px; animation-delay: 0.45s; }
        .preloader__nail:nth-child(5) { height: 18px; animation-delay: 0.6s; }
        
        .preloader__nail--painted {
            background: #FF7F50 !important;
            border-color: rgba(255, 127, 80, 0.6) !important;
            box-shadow: 0 0 12px rgba(255, 127, 80, 0.5);
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .preloader__content {
            position: relative;
            z-index: 10;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 24px;
            text-align: center;
            animation: preloaderFadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        .preloader__icon-wrap {
            position: relative;
            width: 88px;
            height: 88px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .preloader__icon-glow {
            position: absolute;
            inset: -15px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255, 127, 80, 0.3) 0%, transparent 70%);
            animation: preloaderIconGlow 2.5s ease-in-out infinite;
        }
        
        .preloader__icon {
            position: relative;
            width: 72px;
            height: 72px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 36px;
            color: #FF7F50;
            animation: preloaderIconFloat 2s ease-in-out infinite;
            filter: drop-shadow(0 0 25px rgba(255, 127, 80, 0.7)) drop-shadow(0 0 50px rgba(255, 160, 122, 0.4));
        }
        
        .preloader__title {
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(28px, 4.5vw, 42px);
            font-weight: 600;
            color: #FFF8DC;
            letter-spacing: 4px;
            margin: 0;
            text-shadow: 0 0 30px rgba(255, 127, 80, 0.3);
        }
        
        .preloader__subtitle {
            font-family: 'Poppins', sans-serif;
            font-size: clamp(12px, 1.8vw, 15px);
            font-weight: 300;
            color: rgba(255, 248, 220, 0.75);
            letter-spacing: 3px;
            margin: 0;
            text-transform: uppercase;
            transition: opacity 0.2s ease;
        }
        
        .preloader__subtitle--done {
            color: #FFA07A !important;
            font-weight: 500;
            text-shadow: 0 0 20px rgba(255, 127, 80, 0.4);
        }
        
        .preloader__progress-wrap {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
            width: 260px;
            max-width: 90%;
        }
        
        .preloader__progress {
            width: 100%;
            height: 6px;
            background: rgba(255, 127, 80, 0.12);
            border-radius: 6px;
            overflow: hidden;
        }
        
        .preloader__progress--bottle {
            border: 1px solid rgba(255, 127, 80, 0.25);
            box-shadow: inset 0 0 8px rgba(255, 127, 80, 0.1);
        }
        
        .preloader__progress-bar {
            height: 100%;
            width: 0%;
            background: #FF7F50;
            border-radius: 4px;
            transition: width 0.2s ease-out;
            box-shadow: 0 0 20px rgba(255, 127, 80, 0.6);
        }
        
        .preloader__percentage {
            font-family: 'Poppins', sans-serif;
            font-size: 14px;
            font-weight: 500;
            color: #FFA07A;
            letter-spacing: 2px;
        }
        
        @keyframes preloaderGlowFloat {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.4; }
            33% { transform: translate(20px, -15px) scale(1.1); opacity: 0.5; }
            66% { transform: translate(-15px, 20px) scale(0.95); opacity: 0.35; }
        }
        
        
        @keyframes preloaderSparkle {
            0%, 100% { opacity: 0; transform: scale(0.5); }
            50% { opacity: 1; transform: scale(1.2); }
        }
        
        @keyframes preloaderNailPulse {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
        }
        
        @keyframes preloaderIconGlow {
            0%, 100% { opacity: 0.6; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.15); }
        }
        
        @keyframes preloaderIconFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
        }
        
        @keyframes preloaderFadeIn {
            from {
                opacity: 0;
                transform: translateY(20px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        .preloader.fade-out {
            animation: preloaderFadeOut 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        @keyframes preloaderFadeOut {
            to {
                opacity: 0;
                visibility: hidden;
            }
        }
        
        @media (max-width: 768px) {
            .preloader__glow--1 { width: 200px; height: 200px; }
            .preloader__glow--2 { width: 160px; height: 160px; }
            .preloader__glow--3 { width: 140px; height: 140px; }
            
            .preloader__nails {
                bottom: 12%;
                gap: 6px;
            }
            
            .preloader__nail {
                width: 10px;
                height: 18px;
            }
            
            .preloader__nail:nth-child(1) { height: 14px; }
            .preloader__nail:nth-child(2) { height: 20px; }
            .preloader__nail:nth-child(3) { height: 22px; }
            .preloader__nail:nth-child(4) { height: 18px; }
            .preloader__nail:nth-child(5) { height: 12px; }
            
            .preloader__icon-wrap { width: 72px; height: 72px; }
            .preloader__icon {
                width: 56px;
                height: 56px;
                font-size: 28px;
            }
            
            .preloader__title {
                font-size: 24px;
                letter-spacing: 2px;
            }
            
            .preloader__progress-wrap { width: 220px; }
        }
    `;
    document.head.appendChild(style);
    
    // Симуляція прогресу завантаження
    let progress = 0;
    const progressBar = loader.querySelector('.preloader__progress-bar');
    const percentage = loader.querySelector('.preloader__percentage');
    const subtitle = loader.querySelector('.preloader__subtitle--dynamic');
    
    const loadingPhrases = [
        'Готуємо нігті...',
        'Чистимо пензлі...',
        'Відкриваємо лак...',
        'Малюємо нейл-арт...',
        'Додаємо стрази...',
        'Поліруємо...',
        'Майже готово!',
        'Готово! ✨'
    ];
    
    const updateProgress = () => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        progressBar.style.width = progress + '%';
        percentage.textContent = Math.floor(progress) + '%';
        
        const phraseIndex = progress >= 100 ? 7 : Math.min(Math.floor(progress / 14), 6);
        const newPhrase = loadingPhrases[phraseIndex];
        if (subtitle && subtitle.textContent !== newPhrase) {
            subtitle.style.opacity = '0';
            setTimeout(() => {
                subtitle.textContent = newPhrase;
                subtitle.style.opacity = '1';
                if (progress >= 100) subtitle.classList.add('preloader__subtitle--done');
            }, 150);
        }
        
        loader.querySelectorAll('.preloader__nail').forEach((nail, i) => {
            const threshold = (i + 1) * 20;
            if (progress >= threshold && !nail.classList.contains('preloader__nail--painted')) {
                nail.classList.add('preloader__nail--painted');
            }
        });
        
        if (progress < 100) {
            setTimeout(updateProgress, 100 + Math.random() * 200);
        } else {
            // Чекаємо трохи перед закриттям
            setTimeout(() => {
                loader.classList.add('fade-out');
                setTimeout(() => {
                    if (document.body.contains(loader)) {
                        document.body.removeChild(loader);
                    }
                    if (document.getElementById('preloader-styles')) {
                        document.head.removeChild(document.getElementById('preloader-styles'));
                    }
                }, 600);
            }, 300);
        }
    };
    
    // Починаємо завантаження після невеликої затримки
    setTimeout(() => {
        updateProgress();
    }, 300);
    
    // Мінімальний час показу прелоадера (для кращого UX)
    const minLoadTime = 1500;
    const startTime = Date.now();
    
    // Перевірка готовності сторінки
    const checkReady = () => {
        const elapsed = Date.now() - startTime;
        if (document.readyState === 'complete' && progress >= 100 && elapsed >= minLoadTime) {
            loader.classList.add('fade-out');
            setTimeout(() => {
                if (document.body.contains(loader)) {
                    document.body.removeChild(loader);
                }
                if (document.getElementById('preloader-styles')) {
                    document.head.removeChild(document.getElementById('preloader-styles'));
                }
            }, 600);
        } else if (document.readyState !== 'complete') {
            setTimeout(checkReady, 100);
        }
    };
    
    if (document.readyState === 'complete') {
        setTimeout(checkReady, minLoadTime);
    } else {
        window.addEventListener('load', () => {
            setTimeout(checkReady, minLoadTime);
        });
    }
};

// Запускаємо прелоадер одразу
createPageLoader();

// ===== BOOKING BUTTON ACTIONS =====
const bookingButtons = document.querySelectorAll('[data-modal="booking"]');

bookingButtons.forEach(button => {
    button.addEventListener('click', () => {
        const bookingSection = document.getElementById('booking');
        if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            
            // Focus on first input after scroll
            setTimeout(() => {
                const firstInput = bookingSection.querySelector('input');
                if (firstInput) {
                    firstInput.focus();
                }
            }, 800);
        }
    });
});

// ===== INTERSECTION OBSERVER FOR FADE-IN ELEMENTS =====
// Only apply fade-in animation if motion is not reduced
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const fadeElements = document.querySelectorAll('.expertise__card, .gallery__item, .master__card, .testimonial__card');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const delay = window.innerWidth < 768 ? index * 50 : index * 100;
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, delay);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: window.innerWidth < 768 ? '50px' : '0px'
    });
    
    fadeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(element);
    });
}

// ===== DATE PICKER SETUP =====
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// ===== CONSOLE MESSAGE =====
console.log('%c✨ Курси манікюру ✨', 'font-size: 24px; font-weight: bold; color: #FF7F50; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%cМистецтво красивих нігтів', 'font-size: 14px; color: #a0a0a0;');
console.log('%cСайт завантажено успішно!', 'font-size: 12px; color: #FF7F50;');

// ===== PERFORMANCE MONITORING =====
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Page loaded in ${(loadTime / 1000).toFixed(2)}s`);
    
    // Log device type for debugging
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const deviceType = isMobile ? 'Mobile' : isTablet ? 'Tablet' : 'Desktop';
    console.log(`📱 Device: ${deviceType} (${window.innerWidth}x${window.innerHeight})`);
});

// ===== HANDLE ORIENTATION CHANGE =====
let orientationTimeout;
window.addEventListener('orientationchange', () => {
    clearTimeout(orientationTimeout);
    orientationTimeout = setTimeout(() => {
        // Reinitialize AOS on orientation change
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        // Recalculate scroll progress
        updateScrollProgress();
    }, 200);
});

// ===== HANDLE RESIZE =====
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Refresh AOS on resize
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        // Update scroll progress
        updateScrollProgress();
    }, 250);
}, { passive: true });

// ===== ДОДАТКОВІ ОПТИМІЗАЦІЇ ПРОДУКТИВНОСТІ =====

// Оптимізація завантаження зображень
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    }, {
        rootMargin: '50px'
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// AOS вже ініціалізовано вище - не дублювати

// Оптимізація подій з debounce
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Оптимізація resize подій
const optimizedResizeHandler = debounce(() => {
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}, 250);

window.addEventListener('resize', optimizedResizeHandler, { passive: true });
