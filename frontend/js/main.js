// ============================================
// API CONFIG
// ============================================

const API_BASE = 'http://localhost:5000/api';

function getAuthHeader() {
    const token = localStorage.getItem('authToken');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

// ============================================
// MODAL MANAGEMENT
// ============================================

function openCreateProjectModal(event) {
    if (event) event.preventDefault();
    const modal = document.getElementById('createProjectModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeCreateProjectModal() {
    const modal = document.getElementById('createProjectModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

window.addEventListener('click', function(event) {
    const modal = document.getElementById('createProjectModal');
    if (modal && event.target === modal) {
        closeCreateProjectModal();
    }
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeCreateProjectModal();
    }
});

// ============================================
// CAROUSEL MANAGEMENT
// ============================================

function scrollCarousel(direction) {
    const track = document.getElementById('carouselTrack');
    if (!track) return;
    track.scrollBy({ left: direction * 350, behavior: 'smooth' });
}

// ============================================
// NAVIGATION
// ============================================

function goToProfile() {
    const token = localStorage.getItem('authToken');
    if (!token) {
        window.location.href = 'login.html';
    } else {
        window.location.href = 'profile.html';
    }
}

// ============================================
// FORM SUBMISSION
// ============================================

async function handleProjectFormSubmit(form) {
    const projectName = document.getElementById('projectName')?.value || '';
    const projectType = document.getElementById('projectType')?.value || '';

    if (!projectName || !projectType) {
        alert('Please fill in all required fields');
        return;
    }

    const button = form.querySelector('button[type="submit"]');
    if (button) {
        button.disabled = true;
        button.textContent = 'Creating...';
    }

    try {
        const response = await fetch(`${API_BASE}/projects`, {
            method: 'POST',
            headers: getAuthHeader(),
            body: JSON.stringify({
                title: projectName,
                type: projectType,
                description: '',
                maxMembers: 4,
                requiredSkills: [],
                deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
            })
        });

        if (!response.ok) throw new Error('Failed to create project');

        alert('Project created successfully!');
        closeCreateProjectModal();
        form.reset();
        if (button) {
            button.disabled = false;
            button.textContent = 'Create Project';
        }
        // Reload page to show new project
        setTimeout(() => window.location.reload(), 500);
    } catch (error) {
        alert('Error: ' + error.message);
        if (button) {
            button.disabled = false;
            button.textContent = 'Create Project';
        }
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const projectForm = document.querySelector('.project-form');
    if (projectForm) {
        projectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleProjectFormSubmit(this);
        });
    }

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.project-card, .profile-card, .stat-box, .cta-section').forEach(el => {
        observer.observe(el);
    });
});
        deadline: deadline
    };

    // Send to backend (when backend is ready)
    console.log('Submitting project:', projectData);
    
    // For now, show success message
    alert(`Project "${projectName}" created successfully!`);
    form.reset();
    closeCreateProjectModal();
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all stat cards and profile cards
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.stat-card, .profile-card, .opening-card').forEach(el => {
        el.style.opacity = '0';
        el.style.animation = 'none';
        observer.observe(el);
    });
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Add loading state to buttons
function setButtonLoading(button, isLoading) {
    if (isLoading) {
        button.disabled = true;
        button.classList.add('loading');
    } else {
        button.disabled = false;
        button.classList.remove('loading');
    }
}

// Format date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Get authentication status
function isAuthenticated() {
    return !!localStorage.getItem('authToken');
}

// Get current user
function getCurrentUser() {
    const userJSON = localStorage.getItem('currentUser');
    return userJSON ? JSON.parse(userJSON) : null;
}

// ============================================
// CARD INTERACTIONS
// ============================================

// Make project cards clickable
document.addEventListener('DOMContentLoaded', function() {
    const openingButtons = document.querySelectorAll('.opening-btn, .profile-btn');
    openingButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Navigate to project or profile details
            // This will be implemented when we create the detail pages
            console.log('Card clicked');
        });
    });
});

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#login') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================
// RESPONSIVE NAVIGATION MENU (for mobile)
// ============================================

function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    if (nav) {
        nav.classList.toggle('mobile-open');
    }
}

// Close mobile menu when clicking a link
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const nav = document.querySelector('.nav');
            if (nav) {
                nav.classList.remove('mobile-open');
            }
        });
    });
});

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener('error', function(event) {
    console.error('An error occurred:', event.error);
    // Could send error to logging service
});

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('DevPulse frontend loaded successfully');
    
    // Initialize carousel
    const track = document.getElementById('carouselTrack');
    if (track) {
        // Auto-adjust carousel visibility based on scroll position
        let carouselTimeout;
        track.addEventListener('scroll', function() {
            clearTimeout(carouselTimeout);
            carouselTimeout = setTimeout(() => {
                // Could add auto-play or other carousel features here
            }, 100);
        });
    }
});
