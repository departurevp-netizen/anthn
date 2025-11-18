// ===================================
// LexAI Solutions - Main JavaScript
// ===================================

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSmoothScroll();
    initContactForm();
    initNavbarScroll();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (!mobileMenuToggle || !navMenu) return;

    mobileMenuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const isExpanded = navMenu.classList.contains('active');
        mobileMenuToggle.setAttribute('aria-expanded', isExpanded);
        
        // Animate hamburger icon
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (isExpanded) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '1';
            spans[2].style.transform = '';
        }
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans[0].style.transform = '';
            spans[1].style.opacity = '1';
            spans[2].style.transform = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!navMenu.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
            navMenu.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans[0].style.transform = '';
            spans[1].style.opacity = '1';
            spans[2].style.transform = '';
        }
    });
}

// Smooth Scroll for Anchor Links
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add shadow on scroll
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
}

// Contact Form Validation and Handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;

    // Get form elements
    const nameInput = document.getElementById('name');
    const firmInput = document.getElementById('firm');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    // Get error message elements
    const nameError = document.getElementById('name-error');
    const firmError = document.getElementById('firm-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    
    // Get buttons
    const submitButton = document.getElementById('submitButton');
    const questionButton = document.getElementById('questionButton');
    
    // Get labels
    const nameLabel = nameInput.closest('.form-group').querySelector('label');
    const firmLabel = firmInput.closest('.form-group').querySelector('label');

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Form mode: 'demo' or 'question'
    let formMode = 'demo';
    
    // Toggle form mode between demo and question
    function toggleFormMode() {
        if (formMode === 'demo') {
            // Switch to question mode
            formMode = 'question';
            submitButton.textContent = 'Ask a Question';
            questionButton.textContent = 'Request a Demo';
            questionButton.classList.remove('secondary');
            questionButton.classList.add('primary');
            submitButton.classList.remove('primary');
            submitButton.classList.add('secondary');
            
            // Update labels - make name and firm optional
            const nameRequired = nameLabel.querySelector('.required');
            const firmRequired = firmLabel.querySelector('.required');
            if (nameRequired) nameRequired.style.display = 'none';
            if (firmRequired) firmRequired.style.display = 'none';
            
            nameInput.removeAttribute('required');
            firmInput.removeAttribute('required');
            nameInput.setAttribute('aria-required', 'false');
            firmInput.setAttribute('aria-required', 'false');
            
            // Clear any errors for name and firm
            hideError(nameError);
            hideError(firmError);
        } else {
            // Switch to demo mode
            formMode = 'demo';
            submitButton.textContent = 'Request a Demo';
            questionButton.textContent = 'Ask a Question';
            questionButton.classList.remove('primary');
            questionButton.classList.add('secondary');
            submitButton.classList.remove('secondary');
            submitButton.classList.add('primary');
            
            // Update labels - make name and firm required
            const nameRequired = nameLabel.querySelector('.required');
            const firmRequired = firmLabel.querySelector('.required');
            if (nameRequired) nameRequired.style.display = 'inline';
            if (firmRequired) firmRequired.style.display = 'inline';
            
            nameInput.setAttribute('required', '');
            firmInput.setAttribute('required', '');
            nameInput.setAttribute('aria-required', 'true');
            firmInput.setAttribute('aria-required', 'true');
        }
    }
    
    // Add click handler to question button
    if (questionButton) {
        questionButton.addEventListener('click', toggleFormMode);
    }

    // Validation functions
    function validateName() {
        const name = nameInput.value.trim();
        if (formMode === 'demo') {
            if (!name) {
                showError(nameError, 'Name is required');
                return false;
            }
            if (name.length < 2) {
                showError(nameError, 'Name must be at least 2 characters');
                return false;
            }
        } else {
            // In question mode, name is optional
            if (name && name.length < 2) {
                showError(nameError, 'Name must be at least 2 characters');
                return false;
            }
        }
        hideError(nameError);
        return true;
    }

    function validateFirm() {
        const firm = firmInput.value.trim();
        if (formMode === 'demo') {
            if (!firm) {
                showError(firmError, 'Firm name is required');
                return false;
            }
        }
        // In question mode, firm is optional - no validation needed
        hideError(firmError);
        return true;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        if (!email) {
            showError(emailError, 'Email is required');
            return false;
        }
        if (!emailRegex.test(email)) {
            showError(emailError, 'Please enter a valid email address');
            return false;
        }
        hideError(emailError);
        return true;
    }

    function validateMessage() {
        const message = messageInput.value.trim();
        if (!message) {
            showError(messageError, 'Message is required');
            return false;
        }
        if (message.length < 10) {
            showError(messageError, 'Message must be at least 10 characters');
            return false;
        }
        hideError(messageError);
        return true;
    }

    // Error display functions
    function showError(errorElement, message) {
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }

    function hideError(errorElement) {
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
    }

    // Real-time validation
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', function() {
        if (nameError.textContent) validateName();
    });

    firmInput.addEventListener('blur', validateFirm);
    firmInput.addEventListener('input', function() {
        if (firmError.textContent) validateFirm();
    });

    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', function() {
        if (emailError.textContent) validateEmail();
    });

    messageInput.addEventListener('blur', validateMessage);
    messageInput.addEventListener('input', function() {
        if (messageError.textContent) validateMessage();
    });

    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields (based on current mode)
        const isNameValid = validateName();
        const isFirmValid = validateFirm();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (isNameValid && isFirmValid && isEmailValid && isMessageValid) {
            // Get form data
            const formData = {
                type: formMode === 'demo' ? 'Demo Request' : 'Question',
                name: nameInput.value.trim() || 'Not provided',
                firm: firmInput.value.trim() || 'Not provided',
                email: emailInput.value.trim(),
                message: messageInput.value.trim()
            };

            // Show loading state
            const originalText = submitButton.textContent;
            submitButton.disabled = true;
            questionButton.disabled = true;
            submitButton.textContent = 'Sending...';

            // Simulate form submission (replace with actual API call)
            setTimeout(function() {
                // Reset form
                contactForm.reset();
                
                // Reset form mode if needed
                if (formMode === 'question') {
                    toggleFormMode();
                }
                
                // Show success message
                const successMessage = formMode === 'demo' 
                    ? 'Thank you for requesting a demo! We will get back to you within 24 hours during business days.'
                    : 'Thank you for your question! We will get back to you within 24 hours during business days.';
                alert(successMessage);
                
                // Reset buttons
                submitButton.disabled = false;
                questionButton.disabled = false;
                submitButton.textContent = originalText;

                // In a real implementation, you would send the data to your server:
                // fetch('/api/contact', {
                //     method: 'POST',
                //     headers: {
                //         'Content-Type': 'application/json',
                //     },
                //     body: JSON.stringify(formData)
                // })
                // .then(response => response.json())
                // .then(data => {
                //     alert('Thank you for your message! We will get back to you soon.');
                //     contactForm.reset();
                // })
                // .catch(error => {
                //     alert('Sorry, there was an error sending your message. Please try again.');
                //     console.error('Error:', error);
                // });
            }, 1000);
        } else {
            // Focus on first invalid field
            if (!isNameValid) nameInput.focus();
            else if (!isFirmValid) firmInput.focus();
            else if (!isEmailValid) emailInput.focus();
            else if (!isMessageValid) messageInput.focus();
        }
    });
}

// Active Navigation Link Highlighting
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    const scrollPos = window.scrollY + 100; // Offset for navbar height

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Intersection Observer for Fade-in Animations (Optional Enhancement)
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe cards and sections
    const animatedElements = document.querySelectorAll('.benefit-card, .compliance-badge, .workflow-step');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize scroll animations if supported
if ('IntersectionObserver' in window) {
    initScrollAnimations();
}

