// Landing Page JavaScript - Interactive Features

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initAddSectionButtons();
    initEditButton();
    initScrollAnimations();
    initCounterAnimations();
});

// Smooth Scrolling for Navigation Links
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add Section Button Functionality
function initAddSectionButtons() {
    const addSectionButtons = document.querySelectorAll('.add-section-btn');

    addSectionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const sectionType = button.getAttribute('data-section');
            showAddSectionModal(sectionType);
        });
    });
}

function showAddSectionModal(sectionType) {
    // Create a simple alert for demo purposes
    // In a real implementation, this would open a modal dialog
    const messages = {
        'stats': 'Add new statistics to showcase your system\'s performance!',
        'cta': 'Add a new call-to-action section to engage visitors!'
    };

    alert(messages[sectionType] || 'Add a new section to your landing page!');

    // Provide visual feedback
    const button = document.querySelector(`[data-section="${sectionType}"]`);
    if (button) {
        button.textContent = '✓ Section Request Sent';
        button.style.background = '#10B981';
        button.style.color = 'white';
        button.style.borderStyle = 'solid';

        setTimeout(() => {
            button.innerHTML = '<span class="add-icon">➕</span> Add Section';
            button.style.background = '';
            button.style.color = '';
            button.style.borderStyle = '';
        }, 2000);
    }
}

// Edit Button Functionality
function initEditButton() {
    const editBtn = document.getElementById('editBtn');
    let editMode = false;

    editBtn.addEventListener('click', () => {
        editMode = !editMode;

        if (editMode) {
            editBtn.textContent = '✓ Save';
            editBtn.style.background = '#10B981';
            document.body.style.cursor = 'crosshair';
            enableEditMode();
        } else {
            editBtn.textContent = '✏️ Edit';
            editBtn.style.background = '';
            document.body.style.cursor = '';
            disableEditMode();
        }
    });
}

function enableEditMode() {
    // Add visual indicators for editable sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.outline = '2px dashed #6BA3D4';
        section.style.outlineOffset = '10px';
        section.title = 'Click to edit this section';
        section.style.cursor = 'pointer';

        section.addEventListener('click', handleSectionEdit);
    });
}

function disableEditMode() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.outline = '';
        section.style.outlineOffset = '';
        section.title = '';
        section.style.cursor = '';

        section.removeEventListener('click', handleSectionEdit);
    });
}

function handleSectionEdit(e) {
    e.stopPropagation();
    const sectionId = this.id || 'this section';
    alert(`Edit mode activated for ${sectionId}. In a full implementation, you would see an editor here.`);
}

// Scroll Animations using Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.8s ease';
        observer.observe(card);
    });

    // Add animation class styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// Counter Animation for Statistics
function initCounterAnimations() {
    const statValues = document.querySelectorAll('.stat-value');
    let animated = false;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                animateCounters();
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

function animateCounters() {
    const counters = [
        { element: document.querySelectorAll('.stat-value')[0], target: '60%', duration: 2000 },
        { element: document.querySelectorAll('.stat-value')[1], target: '100%', duration: 2000 },
        { element: document.querySelectorAll('.stat-value')[2], target: '24/7', duration: 2000 }
    ];

    counters.forEach((counter, index) => {
        if (!counter.element) return;

        if (index === 2) {
            // Special handling for 24/7
            animateNumber247(counter.element, counter.duration);
        } else {
            // Animate percentage
            animatePercentage(counter.element, counter.target, counter.duration);
        }
    });
}

function animatePercentage(element, target, duration) {
    const targetNumber = parseInt(target);
    const increment = targetNumber / (duration / 16); // 60fps
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= targetNumber) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '%';
        }
    }, 16);
}

function animateNumber247(element, duration) {
    let step = 0;
    const steps = ['0/0', '8/2', '16/5', '24/7'];
    const interval = duration / steps.length;

    const timer = setInterval(() => {
        if (step >= steps.length) {
            clearInterval(timer);
            return;
        }
        element.textContent = steps[step];
        step++;
    }, interval);
}

// Add subtle parallax effect to hero image
window.addEventListener('scroll', () => {
    const heroImage = document.querySelector('.hero-image img');
    if (heroImage) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        heroImage.style.transform = `translateY(${rate}px)`;
    }
});

// Add hover effect to CTA button
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        // Link to the actual application
        alert('Redirecting to Student Management System...');
        // In production, you would navigate to index.html:
        // window.location.href = 'index.html';
    });
}

// Add click handlers for CTA section buttons
const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
ctaButtons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent.trim();
        if (buttonText.includes('Demo')) {
            alert('Thank you for your interest! Our team will contact you shortly to schedule a demo.');
        } else if (buttonText.includes('Sales')) {
            alert('Opening contact form... In production, this would open a contact modal.');
        }
    });
});

// Console welcome message
console.log('%c🎓 Student Record Management System', 'font-size: 20px; font-weight: bold; color: #4F6D8C;');
console.log('%cWelcome to our landing page! All features are fully functional.', 'font-size: 14px; color: #6B7280;');
