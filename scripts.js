// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
        mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
    });

    // Close menu when clicking on a link
    const navLinkItems = document.querySelectorAll('.nav-link');
    navLinkItems.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const navHeight = document.querySelector('.nav').offsetHeight;
            const targetPosition = targetElement.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Gallery Lightbox
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentImageIndex = 0;
const galleryImages = Array.from(galleryItems);

// Open lightbox
function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Focus management for accessibility
    lightboxClose.focus();
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Restore scrolling
}

// Update lightbox image
function updateLightboxImage() {
    const currentItem = galleryImages[currentImageIndex];
    const placeholder = currentItem.querySelector('.gallery-placeholder');
    const imageNumber = currentItem.getAttribute('data-image');
    
    // Clone the SVG from the gallery item
    const svgClone = placeholder.querySelector('svg').cloneNode(true);
    lightboxImage.innerHTML = '';
    lightboxImage.appendChild(svgClone);
    
    lightboxCaption.textContent = `Gallery Image ${imageNumber}`;
}

// Navigate to previous image
function showPreviousImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
}

// Navigate to next image
function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateLightboxImage();
}

// Event listeners for gallery items
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
    
    // Keyboard support
    item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(index);
        }
    });
});

// Lightbox controls
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', showPreviousImage);
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', showNextImage);
}

// Close lightbox on background click
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowLeft':
            showPreviousImage();
            break;
        case 'ArrowRight':
            showNextImage();
            break;
    }
});

// Testimonials Carousel
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const testimonialDots = document.querySelectorAll('.dot');
const testimonialPrevBtn = document.querySelector('.testimonial-btn.prev');
const testimonialNextBtn = document.querySelector('.testimonial-btn.next');

let currentSlide = 0;
let testimonialInterval;

// Show specific slide
function showSlide(index) {
    // Remove active class from all slides and dots
    testimonialSlides.forEach(slide => slide.classList.remove('active'));
    testimonialDots.forEach(dot => {
        dot.classList.remove('active');
        dot.setAttribute('aria-selected', 'false');
    });
    
    // Add active class to current slide and dot
    testimonialSlides[index].classList.add('active');
    testimonialDots[index].classList.add('active');
    testimonialDots[index].setAttribute('aria-selected', 'true');
    
    currentSlide = index;
}

// Next slide
function nextSlide() {
    const next = (currentSlide + 1) % testimonialSlides.length;
    showSlide(next);
}

// Previous slide
function prevSlide() {
    const prev = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length;
    showSlide(prev);
}

// Auto-rotate testimonials
function startTestimonialCarousel() {
    testimonialInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
}

// Stop auto-rotation on user interaction
function stopTestimonialCarousel() {
    clearInterval(testimonialInterval);
}

// Event listeners for testimonial controls
if (testimonialNextBtn) {
    testimonialNextBtn.addEventListener('click', () => {
        nextSlide();
        stopTestimonialCarousel();
        startTestimonialCarousel();
    });
}

if (testimonialPrevBtn) {
    testimonialPrevBtn.addEventListener('click', () => {
        prevSlide();
        stopTestimonialCarousel();
        startTestimonialCarousel();
    });
}

// Dot navigation
testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        stopTestimonialCarousel();
        startTestimonialCarousel();
    });
});

// Start carousel on page load
if (testimonialSlides.length > 0) {
    startTestimonialCarousel();
    
    // Pause on hover for better UX
    const carousel = document.querySelector('.testimonial-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopTestimonialCarousel);
        carousel.addEventListener('mouseleave', startTestimonialCarousel);
    }
}

// Contact Form Submission
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // In a real application, you would send this data to a server
        console.log('Form submitted:', data);
        
        // Show success message (you can customize this)
        alert('Thank you! Your appointment request has been received. We will contact you shortly to confirm.');
        
        // Reset form
        contactForm.reset();
    });
}

// Set minimum date for date input to today
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// Intersection Observer for fade-in animations on scroll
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

// Observe cards for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .team-card, .pricing-card, .gallery-item');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
});

// Navbar background on scroll
let lastScroll = 0;
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.style.background = 'rgba(7, 9, 11, 0.95)';
    } else {
        nav.style.background = 'rgba(7, 9, 11, 0.8)';
    }
    
    lastScroll = currentScroll;
});

