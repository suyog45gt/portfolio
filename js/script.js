/* =======================================
   Preloader
======================================= */
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
    }, 1000); // 1s artificial delay for effect
});

/* =======================================
   Custom Cursor
======================================= */
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    
    // Slight delay for the outline for a smooth effect
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Enlarge on clickable elements
document.querySelectorAll('a, button, input, textarea, .view-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '50px';
        cursorOutline.style.height = '50px';
        cursorOutline.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '30px';
        cursorOutline.style.height = '30px';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});

/* =======================================
   Theme Toggle (Light/Dark Mode)
======================================= */
const themeBtn = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;
const themeIcon = themeBtn.querySelector('i');

// Check Local Storage
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
    htmlEl.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

themeBtn.addEventListener('click', () => {
    let currentTheme = htmlEl.getAttribute('data-theme');
    let newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'light') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

/* =======================================
   Navigation: Mobile Menu & Sticky Nav
======================================= */
const navbar = document.querySelector('.navbar');
const burger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

// Toggle Menu
burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

// Close menu when clicking link
navItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        burger.classList.remove('toggle');
    });
});

// Sticky Navbar & Back to Top
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        backToTop.classList.add('show');
    } else {
        navbar.classList.remove('scrolled');
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =======================================
   Intersection Observer (Scroll Reveals, Active Nav, Progress Bars, Counters)
======================================= */
const sections = document.querySelectorAll('section');
const reveals = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.counter');
const progressBars = document.querySelectorAll('.progress');

const observerOptions = { root: null, threshold: 0.15, rootMargin: "0px" };

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Active Nav Link
        if (entry.isIntersecting) {
            let id = entry.target.getAttribute('id');
            navItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { threshold: 0.5 });

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Check for progress bars inside the element
            const pBars = entry.target.querySelectorAll('.progress');
            if (pBars.length > 0) {
                pBars.forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width');
                });
            }

            // Check for counters
            const ctrs = entry.target.querySelectorAll('.counter');
            if (ctrs.length > 0) {
                ctrs.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const inc = target / 50; // Speed adjustment
                        if (count < target) {
                            counter.innerText = Math.ceil(count + inc);
                            setTimeout(updateCount, 40);
                        } else {
                            counter.innerText = target + "+";
                        }
                    };
                    updateCount();
                });
            }

            observer.unobserve(entry.target); // Run once
        }
    });
}, observerOptions);

sections.forEach(sec => sectionObserver.observe(sec));
reveals.forEach(rev => revealObserver.observe(rev));

/* =======================================
   Testimonial Slider
======================================= */
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.querySelector('.dots');
let currentSlide = 0;

// Create dots
slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll('.dot');

document.getElementById('next-slide').addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
});
document.getElementById('prev-slide').addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlider();
});

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function updateSlider() {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        dots[i].classList.remove('active');
    });
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}
// Auto-slide
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
}, 6000);

/* =======================================
   Form Validation & Toasts
======================================= */
const contactForm = document.getElementById('contact-form');
const toastContainer = document.getElementById('toast-container');

function showToast(message, type) {
    const toast = document.createElement('div');
    toast.classList.add('toast', type);
    toast.innerText = message;
    
    toastContainer.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Remove toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const msg = document.getElementById('message').value;

    if (name && email && msg) {
        // Regex for basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast("Please enter a valid email.", "error");
            return;
        }
        
        // Success Mockup
        showToast("Message sent successfully!", "success");
        contactForm.reset();
    } else {
        showToast("Please fill out all required fields.", "error");
    }
});

/* =======================================
   Dynamic Footer Year
======================================= */
document.getElementById('year').textContent = new Date().getFullYear();