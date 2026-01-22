// Toggle Mobile Menu
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

burger.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.left = '0';
    navLinks.style.width = '100%';
    navLinks.style.background = '#fff';
    navLinks.style.padding = '20px';
});

const track = document.querySelector('.scrolling-track');
const images = document.querySelectorAll('.scrolling-track img');
let currentIndex = 0;

function nextSlide() {
    currentIndex++;

    // If we've gone past the last image, go back to the first
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    // Move the track based on current index (0%, -100%, -200%, etc.)
    const amountToMove = currentIndex * -100;
    track.style.transform = `translateX(${amountToMove}%)`;
}

// Start the auto-slider
let slideInterval = setInterval(nextSlide, 5000);

// Optional: Stop sliding if user is interacting with something
track.addEventListener('mouseenter', () => clearInterval(slideInterval));
track.addEventListener('mouseleave', () => slideInterval = setInterval(nextSlide, 5000));

// Ensure smooth scrolling to the About/Director section
document.querySelector('a[href="#about"]').addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('#about').scrollIntoView({
        behavior: 'smooth'
    });
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth Form Submission Alert
const form = document.getElementById('admissionForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for applying to Beautex Technical College! We will contact you shortly.');
    form.reset();
});

// Change Navbar background on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = '#f9f9f9';
    } else {
        nav.style.background = '#fff';
    }
});