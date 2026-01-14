// Navigation scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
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

// Contact form handling
const contactForm = document.getElementById('contact-form');

function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Get current language for alert message
    const lang = currentLanguage;
    const message = lang === 'tr' 
        ? 'Mesajınız alındı! Teşekkür ederiz. (Bu bir demo formdur, gerçek bir backend entegrasyonu gereklidir.)'
        : 'Your message has been received! Thank you. (This is a demo form, a real backend integration is required.)';
    
    alert(message);
    
    // Reset form
    contactForm.reset();
}

if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.stat-card, .feature-item, .sponsor-card, .contact-item, .achievement-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
});

// Add active state styling for nav links
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-red);
    }
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// Language Toggle Functionality
let currentLanguage = 'tr'; // Default language is Turkish

const languageToggle = document.getElementById('language-toggle');

// Load saved language preference
const savedLanguage = localStorage.getItem('language');
if (savedLanguage === 'en') {
    currentLanguage = 'en';
    languageToggle.checked = true;
    updateLanguage('en');
}

// Language toggle event listener
languageToggle.addEventListener('change', function() {
    currentLanguage = this.checked ? 'en' : 'tr';
    localStorage.setItem('language', currentLanguage);
    updateLanguage(currentLanguage);
    document.documentElement.lang = currentLanguage;
});

function updateLanguage(lang) {
    // Update all elements with data-tr and data-en attributes
    document.querySelectorAll('[data-tr][data-en]').forEach(element => {
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            // Handle placeholders
            const placeholderAttr = lang === 'tr' ? 'data-placeholder-tr' : 'data-placeholder-en';
            const placeholder = element.getAttribute(placeholderAttr);
            if (placeholder) {
                element.placeholder = placeholder;
            }
        } else {
            // Handle text content
            const text = lang === 'tr' ? element.getAttribute('data-tr') : element.getAttribute('data-en');
            if (text) {
                element.textContent = text;
            }
        }
    });

    // Update lang labels
    document.querySelectorAll('.lang-label').forEach(label => {
        const text = lang === 'tr' ? label.getAttribute('data-tr') : label.getAttribute('data-en');
        if (text) {
            label.textContent = text;
        }
    });
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    updateLanguage(currentLanguage);
    document.documentElement.lang = currentLanguage;
});
