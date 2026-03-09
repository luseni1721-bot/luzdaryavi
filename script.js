/**
 * SkyFlow Airlines - UI Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navbar Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('mobile-active')) {
            icon.classList.replace('bx-menu', 'bx-x');
        } else {
            icon.classList.replace('bx-x', 'bx-menu');
        }
    });

    // 3. Flight Search Form Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const returnDateGroup = document.getElementById('return-date-group');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabBtns.forEach(t => t.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');

            const tabType = btn.getAttribute('data-tab');

            // Logic to show/hide return date based on tab
            if (tabType === 'one-way') {
                returnDateGroup.style.display = 'none';
            } else {
                returnDateGroup.style.display = 'flex';
            }
        });
    });

    // 4. Promotions Carousel Logic
    const track = document.getElementById('promo-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.next-btn');
    const prevButton = document.querySelector('.prev-btn');
    const dotsContainer = document.getElementById('carousel-dots');
    
    let currentSlide = 0;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.dataset.idx = index;
        dotsContainer.appendChild(dot);
        
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
    });

    const dots = Array.from(dotsContainer.children);

    const updateDots = (current) => {
        dots.forEach(dot => dot.classList.remove('active'));
        dots[current].classList.add('active');
    };

    const goToSlide = (index) => {
        track.style.transform = `translateX(-${index * 100}%)`;
        currentSlide = index;
        updateDots(currentSlide);
    };

    if (nextButton && prevButton) {
        nextButton.addEventListener('click', () => {
            currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
            goToSlide(currentSlide);
        });

        prevButton.addEventListener('click', () => {
            currentSlide = (currentSlide === 0) ? slides.length - 1 : currentSlide - 1;
            goToSlide(currentSlide);
        });
    }

    // Auto-advance carousel
    setInterval(() => {
        if(window.innerWidth > 768) { // Don't auto scroll on mobile to prevent layout jumps while reading
            currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
            goToSlide(currentSlide);
        }
    }, 6000);
});
