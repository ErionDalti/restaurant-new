// ============================================
// Mobile Menu Toggle
// ============================================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ============================================
// Navbar Scroll Effect
// ============================================

const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// Smooth Scrolling for Navigation Links
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Menu Category Filtering
// ============================================

const menuCategoryButtons = document.querySelectorAll('.menu-category-btn');
const menuItems = document.querySelectorAll('.menu-item');

menuCategoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        menuCategoryButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Get selected category
        const selectedCategory = button.getAttribute('data-category');
        
        // Filter menu items with animation
        menuItems.forEach((item, index) => {
            const itemCategory = item.getAttribute('data-category');
            
            if (selectedCategory === 'all' || itemCategory === selectedCategory) {
                // Show item with delay for staggered animation
                setTimeout(() => {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                }, index * 50);
                item.classList.remove('hidden');
            } else {
                // Hide item
                item.classList.add('hidden');
                item.style.display = 'none';
            }
        });
    });
});

// ============================================
// Reservation Form Validation & Submission
// ============================================

const reservationForm = document.getElementById('reservationForm');
const formSuccess = document.getElementById('formSuccess');

reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    
    // Basic validation
    if (!name || !email || !phone || !date || !time || !guests) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[+]?[\d\s\-()]+$/;
    if (!phoneRegex.test(phone) || phone.length < 8) {
        alert('Please enter a valid phone number.');
        return;
    }
    
    // Date validation (must be in the future)
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        alert('Please select a date in the future.');
        return;
    }
    
    // Time validation (restaurant hours: 11:00 - 23:00)
    const [hours, minutes] = time.split(':').map(Number);
    const timeInMinutes = hours * 60 + minutes;
    const openingTime = 11 * 60; // 11:00
    const closingTime = 23 * 60; // 23:00
    
    if (timeInMinutes < openingTime || timeInMinutes >= closingTime) {
        alert('Please select a time between 11:00 and 23:00 (our opening hours).');
        return;
    }
    
    // If all validations pass, show success message
    console.log('Reservation Details:', {
        name,
        email,
        phone,
        date,
        time,
        guests,
        message: document.getElementById('message').value
    });
    
    // Show success message
    formSuccess.classList.add('show');
    
    // Reset form after 4 seconds and hide success message
    setTimeout(() => {
        formSuccess.classList.remove('show');
        reservationForm.reset();
    }, 4000);
});

// ============================================
// Gallery Items Selection (used below)
// ============================================

const galleryItems = document.querySelectorAll('.gallery-item');

// ============================================
// Set Minimum Date for Reservation Form
// ============================================

const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Set maximum date to 3 months from now
const maxDate = new Date();
maxDate.setMonth(maxDate.getMonth() + 3);
dateInput.setAttribute('max', maxDate.toISOString().split('T')[0]);

// ============================================
// Scroll Reveal Animation
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for scroll reveal
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ============================================
// Active Navigation Link on Scroll
// ============================================

const observerForNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            
            // Remove active class from all nav links
            navLinks.forEach(link => {
                link.style.color = '';
            });
            
            // Add active color to current section link
            const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
            if (activeLink && !activeLink.classList.contains('cta-button')) {
                activeLink.style.color = '#d4a574';
            }
        }
    });
}, {
    threshold: 0.5
});

// Observe all main sections
sections.forEach(section => {
    if (section.id) {
        observerForNav.observe(section);
    }
});

// ============================================
// Add Loading Animation on Page Load
// ============================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// Prevent Form Double Submission
// ============================================

let formSubmitting = false;

reservationForm.addEventListener('submit', (e) => {
    if (formSubmitting) {
        e.preventDefault();
        return;
    }
    formSubmitting = true;
    
    // Reset flag after 3 seconds
    setTimeout(() => {
        formSubmitting = false;
    }, 3000);
});

// ============================================
// Add Hover Effect to Offer Cards
// ============================================

const offerCards = document.querySelectorAll('.offer-card');

offerCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.3s ease';
    });
});

// ============================================
// Animate Elements on Scroll with Stagger
// ============================================

const animateOnScroll = (entries, observer) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
};

const scrollObserver = new IntersectionObserver(animateOnScroll, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

// Animate menu items
const menuItemsAnimated = document.querySelectorAll('.menu-item');
menuItemsAnimated.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`;
    scrollObserver.observe(item);
});

// Animate feature cards
const featureCards = document.querySelectorAll('.feature');
featureCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'scale(0.9)';
    card.style.transition = `opacity 0.5s ease ${index * 0.2}s, transform 0.5s ease ${index * 0.2}s`;
    scrollObserver.observe(card);
});

// ============================================
// Parallax Effect on Hero Section
// ============================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ============================================
// Cursor Trail Effect on Gallery Items
// ============================================

const createRipple = (event, element) => {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        top: ${y}px;
        left: ${x}px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
};

// Add ripple effect CSS
if (!document.querySelector('#ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

galleryItems.forEach(item => {
    item.addEventListener('click', (e) => {
        createRipple(e, item);
        
        const placeholder = item.querySelector('.image-placeholder');
        placeholder.style.transition = 'transform 0.3s ease';
        placeholder.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            placeholder.style.transform = 'scale(1)';
        }, 200);
        
        console.log('Gallery item clicked:', item.querySelector('span').textContent);
    });
});

// ============================================
// Button Hover Magnetic Effect
// ============================================

const magneticButtons = document.querySelectorAll('.btn, .menu-category-btn');

magneticButtons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translate(0, 0)';
    });
});

// ============================================
// Smooth Count Up Animation for Numbers
// ============================================

const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

// ============================================
// Festive Snow Effect
// ============================================

console.log('✅ Festive effects script loaded!');

function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.innerHTML = '❄';
    snowflake.style.left = Math.random() * window.innerWidth + 'px';
    snowflake.style.fontSize = (Math.random() * 1 + 0.5) + 'em';
    snowflake.style.opacity = Math.random() * 0.7 + 0.3;
    
    const duration = Math.random() * 3 + 5; // 5-8 seconds
    snowflake.style.animationDuration = duration + 's';
    
    document.body.appendChild(snowflake);
    
    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}

// Create snowflakes periodically
setInterval(createSnowflake, 200);

// Create initial batch
for (let i = 0; i < 20; i++) {
    setTimeout(createSnowflake, i * 100);
}

// ============================================
// Festive Confetti Effect
// ============================================

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.width = (Math.random() * 8 + 4) + 'px';
    confetti.style.height = (Math.random() * 8 + 4) + 'px';
    
    const duration = Math.random() * 2 + 4; // 4-6 seconds
    confetti.style.animationDuration = duration + 's';
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        confetti.remove();
    }, duration * 1000);
}

// Create confetti occasionally
setInterval(createConfetti, 800);

// ============================================
// Console Welcome Message
// ============================================

console.log('%cWelcome to Mediterrano! 🍽️', 'color: #ff8c42; font-size: 20px; font-weight: bold;');
console.log('%cAuthentic Mediterranean Cuisine in Tirana', 'color: #00b4d8; font-size: 14px;');
console.log('%cOpen Daily: 11:00 - 23:00', 'color: #415a77; font-size: 12px;');
console.log('%c🎉 Happy Holidays! 🎊', 'color: #ff6b6b; font-size: 16px; font-weight: bold;');
