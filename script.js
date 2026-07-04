// script.js – Interactivity & animations for the premium portfolio

// Smooth scrolling for anchor links (already works via CSS scroll-behavior, but we add fallback for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href').substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Navigation link active state based on scroll position using IntersectionObserver
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
  root: null,
  rootMargin: '0px 0px -70% 0px', // trigger when section is 30% from top
  threshold: 0
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, observerOptions);

sections.forEach(section => observer.observe(section));

// Typing animation for hero subtitle
const typingElement = document.getElementById('typing');
const phrases = [
  'Full‑Stack Developer',
  'UI/UX Enthusiast',
  'Open‑Source Advocate',
  'Creative Problem Solver'
];
let phraseIndex = 0;
let charIndex = 0;
let typingDelay = 120; // ms per character
let erasingDelay = 80;
let pauseBetween = 1500; // ms pause after each phrase

function type() {
  if (charIndex < phrases[phraseIndex].length) {
    typingElement.textContent += phrases[phraseIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    setTimeout(erase, pauseBetween);
  }
}

function erase() {
  if (charIndex > 0) {
    typingElement.textContent = phrases[phraseIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(type, typingDelay);
  }
}

type();
