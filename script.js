// ========================================
// Theme System
// ========================================

class ThemeController {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.themePicker = document.getElementById('themePicker');
        this.themeOptions = document.querySelectorAll('.theme-option');
        this.root = document.documentElement;
        
        this.init();
    }

    init() {
        // Load saved theme
        const savedColor = localStorage.getItem('themeColor');
        if (savedColor) {
            this.setThemeColor(savedColor);
            this.updateActiveOption(savedColor);
        }

        // Toggle picker
        this.themeToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            this.themePicker.classList.toggle('active');
        });

        // Close picker when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.themePicker.contains(e.target) && e.target !== this.themeToggle) {
                this.themePicker.classList.remove('active');
            }
        });

        // Theme option selection
        this.themeOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                const color = e.target.dataset.color;
                this.setThemeColor(color);
                this.updateActiveOption(color);
                localStorage.setItem('themeColor', color);
            });
        });
    }

    setThemeColor(color) {
        // Convert hex to RGB
        const rgb = this.hexToRgb(color);
        
        // Update CSS variables
        this.root.style.setProperty('--color-primary', color);
        this.root.style.setProperty('--color-primary-rgb', `${rgb.r}, ${rgb.g}, ${rgb.b}`);
    }

    updateActiveOption(color) {
        this.themeOptions.forEach(option => {
            if (option.dataset.color === color) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
    }

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 102, b: 255 };
    }
}

// ========================================
// Smooth Scroll with Offset
// ========================================

class SmoothScroll {
    constructor() {
        this.navHeight = 80;
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const targetPosition = targetElement.offsetTop - this.navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ========================================
// Intersection Observer for Animations
// ========================================

class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, this.observerOptions);

        // Animate expertise domains
        document.querySelectorAll('.expertise-domain').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
            observer.observe(el);
        });

        // Animate system cards
        document.querySelectorAll('.system-card').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`;
            observer.observe(el);
        });

        // Animate timeline items
        document.querySelectorAll('.timeline-item').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateX(-20px)';
            el.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
            observer.observe(el);
        });
    }
}

// ========================================
// Active Navigation Link
// ========================================

class ActiveNavigation {
    constructor() {
        this.sections = document.querySelectorAll('section[id]');
        this.navLinks = document.querySelectorAll('.nav-links a');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            this.updateActiveLink();
        });
    }

    updateActiveLink() {
        let current = '';
        const scrollPosition = window.scrollY + 150;

        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
}

// ========================================
// Performance: Reduce Motion for Accessibility
// ========================================

class AccessibilityEnhancements {
    constructor() {
        this.init();
    }

    init() {
        // Check if user prefers reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            document.documentElement.style.setProperty('--transition-fast', '0ms');
            document.documentElement.style.setProperty('--transition-base', '0ms');
            document.documentElement.style.setProperty('--transition-slow', '0ms');
        }
    }
}

// ========================================
// Initialize All Systems
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    new ThemeController();
    new SmoothScroll();
    new ScrollAnimations();
    new ActiveNavigation();
    new AccessibilityEnhancements();
    
    // Add loaded class for any entrance animations
    document.body.classList.add('loaded');
});

// ========================================
// Performance: Debounce Utility
// ========================================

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

// ========================================
// Console Signature
// ========================================

console.log(
    '%c Engineered by Mahfuj Rohoman ',
    'background: #0066FF; color: white; padding: 8px 16px; font-size: 12px; font-weight: bold;'
);

console.log(
    '%c Kynatium Labs | Embedded Systems & Product Engineering ',
    'color: #525252; font-size: 11px; font-style: italic;'
);
