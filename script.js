// Mobile Navigation
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Language Switcher
const langButtons = document.querySelectorAll('.lang-btn');
let currentLang = 'ar';

const translations = {
    ar: {
        logo: 'فيتمان جيم',
        nav: ['الرئيسية', 'من نحن', 'العضويات', 'المدربين', 'اتصل بنا'],
        heroTitle: 'فيتمان: حيث تسكن القوة',
        heroSubtitle: 'حوّل جسمك. أطلق قوتك الكامنة',
        heroCta: 'ابدأ رحلتك الآن',
        aboutTitle: 'من نحن',
        aboutText: 'مع خبرة تمتد لـ 15 عاماً في مجال اللياقة البدنية وكمال الأجسام للرجال، يُعد فيتمان جيم الوجهة الأولى للرياضيين الجادين. مدربونا المعتمدون يحملون شهادات تدريب دولية وحصدوا العديد من جوائز اللياقة البدنية. نحن متخصصون في تدريب القوة، بناء العضلات، وتحويل التفاني إلى نتائج ملموسة.',
        membershipTitle: 'خطط العضوية',
        trainersTitle: 'تعرف على خبرائنا',
        testimonialsTitle: 'ماذا يقول أعضاؤنا',
        contactTitle: 'تواصل معنا',
        contactHeading: 'مستعد للبدء؟',
        footerTagline: 'حيث تسكن القوة',
        footerQuickLinks: 'روابط سريعة',
        footerFollow: 'تابعنا',
        footerCopyright: '© 2024 فيتمان جيم. جميع الحقوق محفوظة.'
    },
    en: {
        logo: 'FITMAN GYM',
        nav: ['Home', 'About Us', 'Membership', 'Trainers', 'Contact'],
        heroTitle: 'FITMAN: WHERE POWER RESIDES',
        heroSubtitle: 'Transform Your Body. Unleash Your Strength.',
        heroCta: 'START YOUR JOURNEY',
        aboutTitle: 'WHO WE ARE',
        aboutText: 'With 15 years of experience in men\'s fitness and bodybuilding, Fitman Gym stands as the premier destination for serious athletes. Our certified professional trainers hold international coaching certifications and have earned multiple fitness awards. We specialize in strength training, muscle building, and transforming dedication into results.',
        membershipTitle: 'MEMBERSHIP PLANS',
        trainersTitle: 'MEET OUR EXPERTS',
        testimonialsTitle: 'WHAT OUR MEMBERS SAY',
        contactTitle: 'GET IN TOUCH',
        contactHeading: 'READY TO START?',
        footerTagline: 'Where Power Resides',
        footerQuickLinks: 'Quick Links',
        footerFollow: 'Follow Us',
        footerCopyright: '© 2024 Fitman Gym. All Rights Reserved.'
    }
};

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (lang !== currentLang) {
            switchLanguage(lang);
            updateActiveLanguageButton(lang);
            currentLang = lang;
        }
    });
});

function switchLanguage(lang) {
    // Update HTML attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.style.direction = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.style.textAlign = lang === 'ar' ? 'right' : 'left';
    
    // Update content
    const t = translations[lang];
    
    // Logo
    document.querySelector('.nav-logo h2').textContent = t.logo;
    
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        link.textContent = t.nav[index];
    });
    
    // Hero
    document.querySelector('.hero-title').textContent = t.heroTitle;
    document.querySelector('.hero-subtitle').textContent = t.heroSubtitle;
    document.querySelector('.cta-button').textContent = t.heroCta;
    
    // Section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles[0].textContent = t.aboutTitle;
    sectionTitles[1].textContent = t.membershipTitle;
    sectionTitles[2].textContent = t.trainersTitle;
    sectionTitles[3].textContent = t.testimonialsTitle;
    sectionTitles[4].textContent = t.contactTitle;
    
    // About text
    document.querySelector('.about-text p').textContent = t.aboutText;
    
    // Contact
    document.querySelector('.contact-heading').textContent = t.contactHeading;
    
    // Footer
    document.querySelector('.footer-column p').textContent = t.footerTagline;
    document.querySelectorAll('.footer-column h4')[0].textContent = t.footerQuickLinks;
    document.querySelectorAll('.footer-column h4')[1].textContent = t.footerFollow;
    document.querySelector('.footer-bottom p').textContent = t.footerCopyright;
    
    // Add smooth transition
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

function updateActiveLanguageButton(lang) {
    langButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
}

// Testimonial Slider
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.remove('active');
        if (i === index) {
            card.classList.add('active');
        }
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

// Initialize testimonial slider
showTestimonial(0);

// Event listeners for testimonial navigation
if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', nextTestimonial);
    prevBtn.addEventListener('click', prevTestimonial);
}

// Auto-slide testimonials every 5 seconds
setInterval(nextTestimonial, 5000);

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Animations using Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Navbar Background on Scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.backgroundColor = '#0A0A0A';
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Add ripple effect to buttons
document.querySelectorAll('button, .package-button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    button, .package-button {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// WhatsApp Integration
document.querySelectorAll('.social-icon.whatsapp').forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        const phoneNumber = '249123456789'; // Replace with actual number
        const message = currentLang === 'ar' ? 
            'مرحباً، أريد معرفة المزيد عن عضوية نادي فيتمان' : 
            'Hello, I want to know more about Fitman Gym membership';
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });
});

// Pricing card click handlers
document.querySelectorAll('.package-button').forEach(button => {
    button.addEventListener('click', function() {
        const packageName = this.closest('.pricing-card').querySelector('.package-title').textContent;
        const phoneNumber = '249123456789';
        const message = currentLang === 'ar' ? 
            `مرحباً، أنا مهتم بباقة ${packageName}` : 
            `Hello, I'm interested in the ${packageName} package`;
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });
});

// CTA Button handler
document.querySelector('.cta-button').addEventListener('click', function() {
    const membershipSection = document.getElementById('membership');
    if (membershipSection) {
        const offsetTop = membershipSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
});

// Image lazy loading optimization
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    if (hero && scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Set initial language to Arabic
    switchLanguage('ar');
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Initialize first section as visible
    const firstSection = document.querySelector('section');
    if (firstSection) {
        firstSection.classList.add('visible');
    }
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize
        if (window.innerWidth > 767) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }, 250);
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    // ESC key closes mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Arrow keys for testimonial navigation
    if (e.key === 'ArrowLeft') {
        if (currentLang === 'ar') {
            nextTestimonial();
        } else {
            prevTestimonial();
        }
    } else if (e.key === 'ArrowRight') {
        if (currentLang === 'ar') {
            prevTestimonial();
        } else {
            nextTestimonial();
        }
    }
});

// Performance monitoring
if ('PerformanceObserver' in window) {
    const perfObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.loadTime > 3000) {
                console.warn('Slow resource detected:', entry.name);
            }
        }
    });
    
    perfObserver.observe({ entryTypes: ['resource'] });
}

console.log('فيتمان جيم - Website loaded successfully!');