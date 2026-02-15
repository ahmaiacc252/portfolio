// Hide intro animation after 6 seconds
setTimeout(() => {
    document.getElementById('introContainer').style.display = 'none';
}, 6000);

// Portfolio tabs functionality
const projectsTab = document.getElementById('projectsTab');
const techStackTab = document.getElementById('techStackTab');
const projectsContent = document.getElementById('projectsContent');
const techStackContent = document.getElementById('techStackContent');

// Show projects by default
projectsContent.style.display = 'block';
techStackContent.style.display = 'none';

projectsTab.addEventListener('click', () => {
    projectsTab.classList.add('active');
    techStackTab.classList.remove('active');
    projectsContent.style.display = 'block';
    techStackContent.style.display = 'none';
});

techStackTab.addEventListener('click', () => {
    techStackTab.classList.add('active');
    projectsTab.classList.remove('active');
    techStackContent.style.display = 'block';
    projectsContent.style.display = 'none';
});

// Contact Modal functionality
const contactBtn = document.getElementById('contactBtn');
const contactModal = document.getElementById('contactModal');
const closeModal = document.querySelector('.close-modal');

// Open modal when contact button is clicked
contactBtn.addEventListener('click', () => {
    contactModal.style.display = 'block';
});

// Close modal when X is clicked
closeModal.addEventListener('click', () => {
    contactModal.style.display = 'none';
});

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    if (event.target === contactModal) {
        contactModal.style.display = 'none';
    }
});

// Scroll Fade In Animation
const fadeInSections = document.querySelectorAll('.fade-in-section');

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -100px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('is-visible');
            appearOnScroll.unobserve(entry.target);
        }
    });
}, appearOptions);

fadeInSections.forEach(section => {
    appearOnScroll.observe(section);
});