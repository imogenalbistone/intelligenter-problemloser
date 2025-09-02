// Matrix Digital Rain Effect
class MatrixRain {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.drops = [];
        this.chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        this.fontSize = 14;
        this.columns = 0;
        
        this.init();
    }
    
    init() {
        // Create canvas for matrix effect
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.opacity = '0.1';
        
        document.querySelector('.matrix-bg').appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');
        
        this.resize();
        this.setupDrops();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.setupDrops();
    }
    
    setupDrops() {
        this.drops = [];
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = Math.random() * this.canvas.height;
        }
    }
    
    animate() {
        this.ctx.fillStyle = 'rgba(13, 17, 23, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#00ff41';
        this.ctx.font = `${this.fontSize}px monospace`;
        
        for (let i = 0; i < this.drops.length; i++) {
            const char = this.chars[Math.floor(Math.random() * this.chars.length)];
            this.ctx.fillText(char, i * this.fontSize, this.drops[i]);
            
            if (this.drops[i] > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            this.drops[i] += this.fontSize;
        }
        
        requestAnimationFrame(() => this.animate());
    }
}

// Mobile Navigation
class MobileNav {
    constructor() {
        this.sidebar = document.getElementById('sidebar');
        this.menuToggle = null;
        this.isOpen = false;
        
        this.init();
    }
    
    init() {
        this.createMenuToggle();
        this.bindEvents();
    }
    
    createMenuToggle() {
        this.menuToggle = document.createElement('button');
        this.menuToggle.className = 'menu-toggle';
        this.menuToggle.innerHTML = '☰';
        this.menuToggle.setAttribute('aria-label', 'Menu öffnen');
        document.body.appendChild(this.menuToggle);
    }
    
    bindEvents() {
        this.menuToggle.addEventListener('click', () => this.toggle());
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.sidebar.contains(e.target) && !this.menuToggle.contains(e.target)) {
                this.close();
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && this.isOpen) {
                this.close();
            }
        });
    }
    
    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }
    
    open() {
        this.sidebar.classList.add('active');
        this.menuToggle.innerHTML = '✕';
        this.menuToggle.setAttribute('aria-label', 'Menu schließen');
        this.isOpen = true;
        document.body.style.overflow = 'hidden';
    }
    
    close() {
        this.sidebar.classList.remove('active');
        this.menuToggle.innerHTML = '☰';
        this.menuToggle.setAttribute('aria-label', 'Menu öffnen');
        this.isOpen = false;
        document.body.style.overflow = '';
    }
}

// Constellation Hover Effects
class ConstellationEffect {
    constructor() {
        this.constellationElement = document.querySelector('.constellation-effect');
        this.stars = [];
        this.connections = [];
        
        if (this.constellationElement) {
            this.init();
        }
    }
    
    init() {
        this.createStars();
        this.bindEvents();
    }
    
    createStars() {
        // Create star elements
        for (let i = 0; i < 8; i++) {
            const star = document.createElement('div');
            star.className = 'constellation-star';
            star.style.position = 'absolute';
            star.style.width = '3px';
            star.style.height = '3px';
            star.style.background = '#00ff41';
            star.style.borderRadius = '50%';
            star.style.boxShadow = '0 0 6px #00ff41';
            star.style.left = Math.random() * 90 + '%';
            star.style.top = Math.random() * 90 + '%';
            star.style.transition = 'all 0.3s ease';
            
            this.constellationElement.appendChild(star);
            this.stars.push(star);
        }
    }
    
    bindEvents() {
        this.constellationElement.addEventListener('mouseenter', () => {
            this.activateConstellation();
        });
        
        this.constellationElement.addEventListener('mouseleave', () => {
            this.deactivateConstellation();
        });
    }
    
    activateConstellation() {
        // Brighten stars
        this.stars.forEach(star => {
            star.style.boxShadow = '0 0 12px #00ff41, 0 0 20px #00ff41';
            star.style.transform = 'scale(1.5)';
        });
        
        // Create connections (visual effect through CSS)
        this.constellationElement.style.background = `
            radial-gradient(circle at 20% 20%, rgba(0, 255, 65, 0.3) 2px, transparent 2px),
            radial-gradient(circle at 80% 40%, rgba(0, 255, 65, 0.3) 1px, transparent 1px),
            radial-gradient(circle at 40% 80%, rgba(0, 255, 65, 0.3) 1.5px, transparent 1.5px),
            radial-gradient(circle at 90% 90%, rgba(0, 255, 65, 0.3) 1px, transparent 1px),
            linear-gradient(45deg, transparent 48%, rgba(0, 255, 65, 0.1) 49%, rgba(0, 255, 65, 0.1) 51%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, rgba(0, 255, 65, 0.1) 49%, rgba(0, 255, 65, 0.1) 51%, transparent 52%)
        `;
    }
    
    deactivateConstellation() {
        // Reset stars
        this.stars.forEach(star => {
            star.style.boxShadow = '0 0 6px #00ff41';
            star.style.transform = 'scale(1)';
        });
        
        // Reset background
        this.constellationElement.style.background = `
            radial-gradient(circle at 20% 20%, rgba(0, 255, 65, 0.3) 2px, transparent 2px),
            radial-gradient(circle at 80% 40%, rgba(0, 255, 65, 0.3) 1px, transparent 1px),
            radial-gradient(circle at 40% 80%, rgba(0, 255, 65, 0.3) 1.5px, transparent 1.5px),
            radial-gradient(circle at 90% 90%, rgba(0, 255, 65, 0.3) 1px, transparent 1px)
        `;
    }
}

// Contact Form Handler
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        
        if (this.form) {
            this.init();
        }
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Add focus effects to form inputs
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => this.addFocusEffect(input));
            input.addEventListener('blur', () => this.removeFocusEffect(input));
        });
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        this.showSubmissionFeedback();
        
        // Reset form after delay
        setTimeout(() => {
            this.form.reset();
        }, 2000);
    }
    
    showSubmissionFeedback() {
        const submitBtn = this.form.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Nachricht gesendet!';
        submitBtn.style.background = 'linear-gradient(135deg, #008f11, #00ff41)';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = 'linear-gradient(135deg, var(--matrix-dark-green), var(--matrix-green))';
            submitBtn.disabled = false;
        }, 2000);
    }
    
    addFocusEffect(input) {
        input.style.transform = 'translateY(-2px)';
        input.style.boxShadow = '0 5px 15px rgba(0, 255, 65, 0.2)';
    }
    
    removeFocusEffect(input) {
        input.style.transform = 'translateY(0)';
        input.style.boxShadow = 'none';
    }
}

// Smooth Scrolling for Internal Links
class SmoothScroll {
    constructor() {
        this.init();
    }
    
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Typing Effect for Hero Title
class TypingEffect {
    constructor() {
        this.heroTitle = document.querySelector('.hero-section h1');
        
        if (this.heroTitle && window.location.pathname.includes('index.html') || window.location.pathname === '/') {
            this.init();
        }
    }
    
    init() {
        const originalText = this.heroTitle.textContent;
        this.heroTitle.textContent = '';
        this.heroTitle.style.borderRight = '2px solid #00ff41';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                this.heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    this.heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Start typing after a short delay
        setTimeout(typeWriter, 500);
    }
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.init();
    }
    
    init() {
        // Lazy load images
        this.setupLazyLoading();
        
        // Optimize animations based on user preferences
        this.respectMotionPreferences();
    }
    
    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        }
    }
    
    respectMotionPreferences() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {
            document.documentElement.style.setProperty('--animation-duration', '0.01ms');
            document.documentElement.style.setProperty('--transition-duration', '0.01ms');
        }
    }
}

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Matrix rain effect
    new MatrixRain();
    
    // Initialize mobile navigation
    new MobileNav();
    
    // Initialize constellation effects
    new ConstellationEffect();
    
    // Initialize contact form
    new ContactForm();
    
    // Initialize smooth scrolling
    new SmoothScroll();
    
    // Initialize typing effect
    new TypingEffect();
    
    // Initialize performance monitor
    new PerformanceMonitor();
    
    // Add loading animation
    document.body.classList.add('loaded');
});

// Add CSS for loading state
const loadingStyles = `
    body:not(.loaded) {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = loadingStyles;
document.head.appendChild(styleSheet);

