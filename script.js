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

// Language Switcher with Pure English and Arabic
const langButtons = document.querySelectorAll('.lang-btn');
let currentLang = 'ar';

const translations = {
    ar: {
        logo: 'FITMAN GYM',
        nav: ['الرئيسية', 'من نحن', 'العضويات', 'المدربين', 'اتصل بنا'],
        heroTitle: 'FITMAN: حيث تسكن القوة',
        heroSubtitle: 'حوّل جسمك. أطلق قوتك الكامنة',
        heroCta: 'ابدأ رحلتك الآن',
        aboutTitle: 'من نحن',
        aboutText: 'مع خبرة تمتد لـ 15 عاماً في مجال اللياقة البدنية وكمال الأجسام للرجال، يُعد FITMAN GYM الوجهة الأولى للرياضيين الجادين. مدربونا المعتمدون يحملون شهادات تدريب دولية وحصدوا العديد من جوائز اللياقة البدنية. نحن متخصصون في تدريب القوة، بناء العضلات، وتحويل التفاني إلى نتائج ملموسة.',
        highlightBoxes: ['أكثر من 15 عاماً من الخبرة', 'مدربون معتمدون دولياً', 'منشأة حائزة على جوائز'],
        membershipTitle: 'خطط العضوية',
        packages: {
            bronze: {
                title: 'البرونزية',
                price: '40,000 جنيه سوداني',
                period: '/شهرياً',
                features: ['دخول 3 أيام أسبوعياً', 'تدريب ذاتي', 'الوصول للمعدات الأساسية'],
                button: 'اختر الخطة'
            },
            silver: {
                title: 'الفضية',
                price: '50,000 جنيه سوداني',
                period: '/شهرياً',
                badge: 'الأكثر شعبية',
                features: ['دخول 4 أيام أسبوعياً', 'مدرب شخصي مشمول', 'الوصول للمعدات المتقدمة'],
                button: 'اختر الخطة'
            },
            gold: {
                title: 'الذهبية',
                price: '60,000 جنيه سوداني',
                period: '/شهرياً',
                features: ['دخول غير محدود (طوال الأسبوع)', 'تدريب متخصص مجاني', 'غرفة خزائن VIP', 'استشارات تغذية'],
                button: 'اختر الخطة'
            }
        },
        trainersTitle: 'تعرف على خبرائنا',
        trainers: [
            { name: 'المدرب أحمد', specialty: 'أخصائي تدريب القوة', description: 'مدرب كمال أجسام معتمد بخبرة تزيد عن 10 سنوات' },
            { name: 'المدرب محمد', specialty: 'أخصائي تدريب القوة', description: 'مدرب كمال أجسام معتمد بخبرة تزيد عن 10 سنوات' },
            { name: 'المدرب حسن', specialty: 'أخصائي تدريب القوة', description: 'مدرب كمال أجسام معتمد بخبرة تزيد عن 10 سنوات' }
        ],
        testimonialsTitle: 'ماذا يقول أعضاؤنا',
        testimonials: [
            { text: 'FITMAN GYM غيّر حياتي تماماً! المدربون محترفون والمعدات من الدرجة الأولى. اكتسبت 15 كيلو من العضلات في 6 أشهر!', author: 'عمر خالد' },
            { text: 'أفضل نادي في المدينة! الجو محفز والمدربون يهتمون حقاً بتقدمك. أوصي به بشدة!', author: 'يوسف أحمد' },
            { text: 'منشأة رائعة مع معدات حديثة. ساعدتني جلسات التدريب الشخصي على تحقيق أهدافي في كمال الأجسام!', author: 'كريم حسن' }
        ],
        contactTitle: 'تواصل معنا',
        contactHeading: 'مستعد للبدء؟',
        contactAddress: 'الخرطوم، السودان',
        footerTagline: 'حيث تسكن القوة',
        footerQuickLinks: 'روابط سريعة',
        footerFollow: 'تابعنا',
        footerCopyright: '© 2024 FITMAN GYM. جميع الحقوق محفوظة.'
    },
    en: {
        logo: 'FITMAN GYM',
        nav: ['Home', 'About Us', 'Membership', 'Trainers', 'Contact'],
        heroTitle: 'FITMAN: WHERE POWER RESIDES',
        heroSubtitle: 'Transform Your Body. Unleash Your Strength.',
        heroCta: 'START YOUR JOURNEY',
        aboutTitle: 'WHO WE ARE',
        aboutText: 'With 15 years of experience in men\'s fitness and bodybuilding, FITMAN GYM stands as the premier destination for serious athletes. Our certified professional trainers hold international coaching certifications and have earned multiple fitness awards. We specialize in strength training, muscle building, and transforming dedication into results.',
        highlightBoxes: ['15+ Years Experience', 'Certified Trainers', 'Award-Winning Facility'],
        membershipTitle: 'MEMBERSHIP PLANS',
        packages: {
            bronze: {
                title: 'BRONZE',
                price: '40,000 SDG',
                period: '/Month',
                features: ['3 Days/Week Access', 'Self-Training', 'Basic Equipment Access'],
                button: 'CHOOSE PLAN'
            },
            silver: {
                title: 'SILVER',
                price: '50,000 SDG',
                period: '/Month',
                badge: 'MOST POPULAR',
                features: ['4 Days/Week Access', 'Personal Trainer Included', 'Premium Equipment Access'],
                button: 'CHOOSE PLAN'
            },
            gold: {
                title: 'GOLD',
                price: '60,000 SDG',
                period: '/Month',
                features: ['Unlimited Access (Full Week)', 'Free Specialized Coaching', 'VIP Locker Room', 'Nutrition Consultation'],
                button: 'CHOOSE PLAN'
            }
        },
        trainersTitle: 'MEET OUR EXPERTS',
        trainers: [
            { name: 'Coach Ahmed', specialty: 'Strength Training Specialist', description: 'Certified bodybuilding coach with 10+ years experience' },
            { name: 'Coach Mohammed', specialty: 'Strength Training Specialist', description: 'Certified bodybuilding coach with 10+ years experience' },
            { name: 'Coach Hassan', specialty: 'Strength Training Specialist', description: 'Certified bodybuilding coach with 10+ years experience' }
        ],
        testimonialsTitle: 'WHAT OUR MEMBERS SAY',
        testimonials: [
            { text: 'FITMAN GYM completely changed my life! The trainers are professional and the equipment is top-notch. I gained 15kg of muscle in 6 months!', author: 'Omar Khalid' },
            { text: 'Best gym in the city! The atmosphere is motivating and the trainers really care about your progress. Highly recommended!', author: 'Youssef Ahmed' },
            { text: 'Amazing facility with modern equipment. The personal training sessions helped me achieve my bodybuilding goals!', author: 'Karim Hassan' }
        ],
        contactTitle: 'GET IN TOUCH',
        contactHeading: 'READY TO START?',
        contactAddress: 'Khartoum, Sudan',
        footerTagline: 'Where Power Resides',
        footerQuickLinks: 'Quick Links',
        footerFollow: 'Follow Us',
        footerCopyright: '© 2024 FITMAN GYM. All Rights Reserved.'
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
    const t = translations[lang];
    
    // Update HTML attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.style.direction = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.style.textAlign = lang === 'ar' ? 'right' : 'left';
    
    // Logo (always FITMAN GYM)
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
    
    // Highlight boxes
    const highlightBoxes = document.querySelectorAll('.highlight-box h3');
    highlightBoxes.forEach((box, index) => {
        box.textContent = t.highlightBoxes[index];
    });
    
    // Pricing packages
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards[0].querySelector('.package-title').textContent = t.packages.bronze.title;
    pricingCards[0].querySelector('.price').textContent = t.packages.bronze.price;
    pricingCards[0].querySelector('.period').textContent = t.packages.bronze.period;
    pricingCards[0].querySelector('.package-button').textContent = t.packages.bronze.button;
    
    pricingCards[1].querySelector('.package-title').textContent = t.packages.silver.title;
    pricingCards[1].querySelector('.price').textContent = t.packages.silver.price;
    pricingCards[1].querySelector('.period').textContent = t.packages.silver.period;
    pricingCards[1].querySelector('.package-button').textContent = t.packages.silver.button;
    pricingCards[1].querySelector('.popular-badge').textContent = t.packages.silver.badge;
    
    pricingCards[2].querySelector('.package-title').textContent = t.packages.gold.title;
    pricingCards[2].querySelector('.price').textContent = t.packages.gold.price;
    pricingCards[2].querySelector('.period').textContent = t.packages.gold.period;
    pricingCards[2].querySelector('.package-button').textContent = t.packages.gold.button;
    
    // Package features
    pricingCards[0].querySelectorAll('.package-features li').forEach((li, index) => {
        li.innerHTML = `<i class="fas fa-check"></i> ${t.packages.bronze.features[index]}`;
    });
    pricingCards[1].querySelectorAll('.package-features li').forEach((li, index) => {
        li.innerHTML = `<i class="fas fa-check"></i> ${t.packages.silver.features[index]}`;
    });
    pricingCards[2].querySelectorAll('.package-features li').forEach((li, index) => {
        li.innerHTML = `<i class="fas fa-check"></i> ${t.packages.gold.features[index]}`;
    });
    
    // Trainers
    const trainerCards = document.querySelectorAll('.trainer-card');
    trainerCards.forEach((card, index) => {
        card.querySelector('.trainer-name').textContent = t.trainers[index].name;
        card.querySelector('.trainer-specialty').textContent = t.trainers[index].specialty;
        card.querySelector('.trainer-description').textContent = t.trainers[index].description;
    });
    
    // Testimonials
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach((card, index) => {
        card.querySelector('.testimonial-text').textContent = t.testimonials[index].text;
        card.querySelector('.testimonial-author h4').textContent = t.testimonials[index].author;
    });
    
    // Contact
    document.querySelector('.contact-heading').textContent = t.contactHeading;
    document.querySelector('.contact-item:last-child span').textContent = t.contactAddress;
    
    // Footer
    document.querySelector('.footer-column p').textContent = t.footerTagline;
    document.querySelectorAll('.footer-column h4')[0].textContent = t.footerQuickLinks;
    document.querySelectorAll('.footer-column h4')[1].textContent = t.footerFollow;
    document.querySelector('.footer-bottom p').textContent = t.footerCopyright;
    
    // Footer links
    const footerLinks = document.querySelectorAll('.footer-column ul li a');
    footerLinks.forEach((link, index) => {
        link.textContent = t.nav[index];
    });
    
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
            const offsetTop = target.offsetTop - 80;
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

// WhatsApp Integration with correct number
const whatsappNumber = '249110252527';

document.querySelectorAll('.social-icon.whatsapp').forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        const message = currentLang === 'ar' ? 
            'مرحباً، أريد معرفة المزيد عن عضوية FITMAN GYM' : 
            'Hello, I want to know more about FITMAN GYM membership';
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });
});

// Pricing card click handlers
document.querySelectorAll('.package-button').forEach(button => {
    button.addEventListener('click', function() {
        const packageName = this.closest('.pricing-card').querySelector('.package-title').textContent;
        const message = currentLang === 'ar' ? 
            `مرحباً، أنا مهتم بباقة ${packageName}` : 
            `Hello, I'm interested in the ${packageName} package`;
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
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
        if (window.innerWidth > 767) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }, 250);
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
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

console.log('FITMAN GYM - Website loaded successfully!');