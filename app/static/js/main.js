/**
 * AI Learning Platform - Premium JavaScript Enhancement
 * Advanced micro-interactions, smooth animations, and elegant UI behaviors
 * @author AI Learning Platform Team
 * @version 2.0
 */

/* ================================================================
   INITIALIZATION
   ================================================================ */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎓 AI Learning Platform - Premium Edition Initializing...');
    
    // Initialize all features in order
    initMobileMenu();
    initNavigation();
    initAlerts();
    initSmoothScroll();
    initLazyLoading();
    initFormValidation();
    initTooltips();
    initHoverEffects();
    initCounterAnimations();
    addScrollToTopButton();
    initPressEffects();
    initTransitionManager();
    
    console.log('✅ All features initialized successfully');
});

/* ================================================================
   MOBILE MENU - PREMIUM TOGGLE WITH SMOOTH ANIMATION
   ================================================================ */
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (!toggleBtn || !mobileMenu) return;
    
    let isOpen = false;
    
    toggleBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        isOpen = !isOpen;
        
        if (isOpen) {
            mobileMenu.classList.remove('hidden');
            mobileMenu.style.animation = 'slideDown 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            toggleBtn.style.transform = 'rotate(90deg)';
        } else {
            mobileMenu.style.animation = 'slideOutRight 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            setTimeout(() => mobileMenu.classList.add('hidden'), 300);
            toggleBtn.style.transform = 'rotate(0deg)';
        }
    });
    
    // Close menu when clicking links
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            isOpen = false;
            mobileMenu.classList.add('hidden');
            toggleBtn.style.transform = 'rotate(0deg)';
        });
    });
    
    // Close on document click
    document.addEventListener('click', () => {
        if (isOpen && !mobileMenu.contains(event.target) && !toggleBtn.contains(event.target)) {
            isOpen = false;
            mobileMenu.classList.add('hidden');
            toggleBtn.style.transform = 'rotate(0deg)';
        }
    });
}

/* ================================================================
   PREMIUM NAVIGATION - SMOOTH UNDERLINE EFFECTS
   ================================================================ */
function initNavigation() {
    const navLinks = document.querySelectorAll('nav a:not([href*="/static/"])');
    
    navLinks.forEach(link => {
        const span = document.createElement('span');
        span.className = 'nav-underline';
        link.appendChild(span);
        
        link.addEventListener('mouseenter', function() {
            this.classList.add('nav-active');
        });
        
        link.addEventListener('mouseleave', function() {
            this.classList.remove('nav-active');
        });
    });
}

/* ================================================================
   ENHANCED ALERT SYSTEM - WITH ANIMATIONS
   ================================================================ */
function initAlerts() {
    const alertContainer = document.getElementById('alert-container');
    
    // Handle close buttons
    document.querySelectorAll('.premium-alert button').forEach(btn => {
        btn.addEventListener('click', function() {
            const alert = this.closest('.premium-alert');
            alert.style.animation = 'slideOutRight 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards';
            setTimeout(() => alert.remove(), 300);
        });
    });
    
    // Auto-hide alerts after 5 seconds with fade-out
    document.querySelectorAll('.premium-alert').forEach(alert => {
        setTimeout(() => {
            alert.style.animation = 'fadeOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards';
            setTimeout(() => alert.remove(), 300);
        }, 5000);
    });
}

/* ================================================================
   SMOOTH SCROLL - ELEGANT ANCHOR NAVIGATION
   ================================================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Add highlight effect
                target.style.animation = 'glow 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            }
        });
    });
}

/* ================================================================
   LAZY LOADING - INTERSECTION OBSERVER BASED
   ================================================================ */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('animate-fadeIn');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });
        
        images.forEach(img => observer.observe(img));
    } else {
        // Fallback for older browsers
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

/* ================================================================
   FORM VALIDATION - WITH PREMIUM FEEDBACK
   ================================================================ */
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            let isValid = true;
            
            // Check required fields
            this.querySelectorAll('[required]').forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error-field');
                    field.style.borderColor = '#ef4444';
                    
                    // Add error message
                    const errorMsg = document.createElement('small');
                    errorMsg.className = 'premium-form-error';
                    errorMsg.textContent = `${field.name || 'This field'} is required`;
                    field.parentNode.appendChild(errorMsg);
                } else {
                    field.classList.remove('error-field');
                    field.style.borderColor = '';
                    const errorMsg = field.parentNode.querySelector('.premium-form-error');
                    if (errorMsg) errorMsg.remove();
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                showNotification('Please fill in all required fields', 'error');
            }
        });
        
        // Clear error on input
        form.querySelectorAll('[required]').forEach(field => {
            field.addEventListener('input', function() {
                this.classList.remove('error-field');
                this.style.borderColor = '';
                const errorMsg = this.parentNode.querySelector('.premium-form-error');
                if (errorMsg) errorMsg.remove();
            });
        });
    });
}

/* ================================================================
   TOOLTIPS - PREMIUM HOVER INFORMATION
   ================================================================ */
function initTooltips() {
    const tooltips = document.querySelectorAll('[data-tooltip]');
    
    tooltips.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'premium-tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            tooltip.style.cssText = `
                position: absolute;
                background: #0f172a;
                color: white;
                padding: 0.5rem 0.75rem;
                border-radius: 0.5rem;
                font-size: 0.75rem;
                z-index: 1000;
                white-space: nowrap;
                animation: slideInUp 0.2s cubic-bezier(0.4, 0, 0.2, 1);
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = (rect.left + rect.width / 2 - tooltip.clientWidth / 2) + 'px';
            tooltip.style.top = (rect.top - tooltip.clientHeight - 8) + 'px';
        });
        
        element.addEventListener('mouseleave', function() {
            document.querySelectorAll('.premium-tooltip').forEach(t => t.remove());
        });
    });
}

/* ================================================================
   SMOOTH PRESS/CLICK EFFECTS
   ================================================================ */
function initPressEffects() {
    document.querySelectorAll('button, .btn, a.premium-link').forEach(element => {
        element.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.97)';
            this.style.transition = 'transform 0.1s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        element.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

/* ================================================================
   HOVER EFFECTS - CARD & COMPONENT ELEVATION
   ================================================================ */
function initHoverEffects() {
    const cards = document.querySelectorAll('.premium-card, .card, .course-card, .stat-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.style.transform.includes('translateY')) {
                this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

/* ================================================================
   COUNTER ANIMATIONS - FOR STATISTICS
   ================================================================ */
function initCounterAnimations() {
    const counters = document.querySelectorAll('[data-count]');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

/**
 * Animate counter from 0 to target
 */
function animateCounter(element, target) {
    let current = 0;
    const increment = Math.ceil(target / 50);
    const duration = 2000;
    const steps = duration / 50;
    let step = 0;
    
    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(interval);
        } else {
            element.textContent = current;
        }
        step++;
        if (step >= steps) clearInterval(interval);
    }, 50);
}

/* ================================================================
   SCROLL TO TOP BUTTON - FLOATING ACTION
   ================================================================ */
function addScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 50%;
        background: linear-gradient(135deg, #0f172a 0%, #1a1a2e 100%);
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1rem;
        z-index: 999;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.style.display = 'flex';
            button.style.opacity = '1';
        } else {
            button.style.display = 'none';
            button.style.opacity = '0';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) translateY(-4px)';
        this.style.boxShadow = '0 15px 35px rgba(212, 175, 55, 0.3)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
        this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
    });
}

/* ================================================================
   TRANSITION MANAGER - SMOOTH PAGE TRANSITIONS
   ================================================================ */
function initTransitionManager() {
    // Add fade-in effect to page
    document.body.style.animation = 'fadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // Handle link clicks with fade transition
    document.querySelectorAll('a:not([href^="#"]):not([target="_blank"])').forEach(link => {
        link.addEventListener('click', function(e) {
            // Allow default behavior but add transition
            const href = this.getAttribute('href');
            if (href && !href.includes('javascript:') && !href.includes('mailto:')) {
                // Optional: add fade-out effect before navigation
                // document.body.style.animation = 'fadeOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards';
            }
        });
    });
}

/* ================================================================
   PREMIUM NOTIFICATION SYSTEM
   ================================================================ */
function showNotification(message, type = 'info') {
    const types = {
        'success': { icon: 'check-circle', color: '#10b981' },
        'error': { icon: 'exclamation-circle', color: '#ef4444' },
        'warning': { icon: 'exclamation-triangle', color: '#f59e0b' },
        'info': { icon: 'info-circle', color: '#06b6d4' }
    };
    
    const typeInfo = types[type] || types['info'];
    const notification = document.createElement('div');
    notification.className = `premium-alert alert-${type}`;
    notification.style.cssText = `
        display: flex;
        gap: 0.75rem;
        align-items: center;
        padding: 1rem 1.25rem;
        border-radius: 0.75rem;
        border-left: 4px solid ${typeInfo.color};
        margin-bottom: 1rem;
        animation: slideInRight 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    
    notification.innerHTML = `
        <i class="fas fa-${typeInfo.icon}" style="color: ${typeInfo.color}; flex-shrink: 0;"></i>
        <span>${message}</span>
        <button style="background: none; border: none; cursor: pointer; color: inherit; margin-left: auto; opacity: 0.7;">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    const container = document.getElementById('alert-container') || document.body;
    container.appendChild(notification);
    
    // Close button handler
    notification.querySelector('button').addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

/* ================================================================
   UTILITY FUNCTIONS
   ================================================================ */

/**
 * Format currency values
 */
function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(value);
}

/**
 * Format dates
 */
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

/**
 * Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

/**
 * Throttle function for performance
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * API request wrapper with error handling
 */
async function apiRequest(url, options = {}) {
    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API request failed:', error);
        showNotification('An error occurred. Please try again.', 'error');
        throw error;
    }
}

/**
 * Local storage manager
 */
const StorageManager = {
    set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
    get: (key) => {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    },
    remove: (key) => localStorage.removeItem(key),
    clear: () => localStorage.clear()
};

/* ================================================================
   EXPORT UI HELPERS FOR GLOBAL ACCESS
   ================================================================ */
window.UIHelpers = {
    showNotification,
    animateCounter,
    formatCurrency,
    formatDate,
    debounce,
    throttle,
    apiRequest,
    StorageManager
};

console.log('💎 Premium JavaScript Module Loaded - v2.0');
            });
        }
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (alert && alert.parentElement) {
                alert.style.animation = 'slideInRight 0.3s ease-out reverse';
                setTimeout(() => alert.remove(), 300);
            }
        }, 5000);
    });
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

/**
 * Lazy Loading for Images
 */
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-lazy]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.lazy;
                    img.removeAttribute('data-lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

/**
 * Form Validation
 */
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
                showNotification('Please fill in all required fields correctly', 'danger');
            }
            form.classList.add('was-validated');
        });
    });
}

/**
 * Initialize Tooltips
 */
function initTooltips() {
    const tooltips = document.querySelectorAll('[data-tooltip]');
    tooltips.forEach(el => {
        el.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip bg-gray-800 text-white px-3 py-2 rounded text-sm';
            tooltip.textContent = this.dataset.tooltip;
            tooltip.style.position = 'fixed';
            tooltip.style.zIndex = '999';
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
            tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
        });
        
        el.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) tooltip.remove();
        });
    });
}

/**
 * Add Scroll-to-Top Button
 */
function addScrollToTopButton() {
    const btn = document.createElement('button');
    btn.id = 'scroll-to-top';
    btn.className = 'fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hidden z-50';
    btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    btn.style.display = 'none';
    
    document.body.appendChild(btn);
    
    btn.addEventListener('click', scrollToTop);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            btn.style.display = 'flex';
            btn.classList.add('flex', 'items-center', 'justify-center');
        } else {
            btn.style.display = 'none';
        }
    });
}

/**
 * Show Notification
 */
function showNotification(message, type = 'info') {
    const container = document.getElementById('alert-container') || createAlertContainer();
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `
        <i class="fas fa-${getIconForType(type)}"></i>
        <span>${message}</span>
        <button type="button" class="ml-auto text-${getColorForType(type)}-600 hover:text-${getColorForType(type)}-800">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(alert);
    
    const closeBtn = alert.querySelector('button');
    closeBtn.addEventListener('click', () => {
        alert.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => alert.remove(), 300);
    });
    
    setTimeout(() => {
        if (alert.parentElement) {
            alert.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => alert.remove(), 300);
        }
    }, 5000);
}

/**
 * Create Alert Container
 */
function createAlertContainer() {
    const container = document.createElement('div');
    container.id = 'alert-container';
    container.className = 'fixed top-20 right-4 z-40 max-w-md space-y-3';
    document.body.appendChild(container);
    return container;
}

/**
 * Get Icon for Alert Type
 */
function getIconForType(type) {
    const icons = {
        'success': 'check-circle',
        'danger': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

/**
 * Get Color for Alert Type
 */
function getColorForType(type) {
    const colors = {
        'success': 'green',
        'danger': 'red',
        'warning': 'yellow',
        'info': 'blue'
    };
    return colors[type] || 'blue';
}

/**
 * Add Loading State to Buttons
 */
function setButtonLoading(btn, isLoading = true) {
    if (isLoading) {
        btn.disabled = true;
        btn.dataset.originalText = btn.innerText;
        btn.innerHTML = '<span class="spinner spinner-sm mr-2"></span> Loading...';
    } else {
        btn.disabled = false;
        btn.innerText = btn.dataset.originalText;
    }
}

/**
 * Format Currency
 */
function formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(amount);
}

/**
 * Format Date
 */
function formatDate(date, format = 'short') {
    const options = {
        'short': { year: 'numeric', month: 'short', day: 'numeric' },
        'long': { year: 'numeric', month: 'long', day: 'numeric' },
        'full': { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
    };
    return new Date(date).toLocaleDateString('en-US', options[format] || options['short']);
}

/**
 * Get Query Parameter
 */
function getQueryParam(param) {
    const params = new URLSearchParams(window.location.search);
    return params.get(param);
}

/**
 * Debounce Function
 */
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Throttle Function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Animate Counter
 */
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const startTime = Date.now();
    
    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(progress * (target - start) + start);
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    update();
}

/**
 * Scroll to Top Function
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/**
 * Toggle Dark Mode
 */
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

/**
 * Clear Form
 */
function clearForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.reset();
    }
}

/**
 * Get All Form Data as Object
 */
function getFormData(formId) {
    const form = document.getElementById(formId);
    if (!form) return {};
    
    const formData = new FormData(form);
    const data = {};
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    return data;
}

/**
 * Make API Request with Error Handling
 */
async function apiRequest(url, options = {}) {
    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API Request Error:', error);
        showNotification(error.message || 'An error occurred', 'danger');
        throw error;
    }
}

/**
 * Copy to Clipboard
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success');
    }).catch(() => {
        showNotification('Failed to copy', 'danger');
    });
}

/**
 * Local Storage Helper
 */
const Storage = {
    set: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },
    get: (key) => {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    },
    remove: (key) => {
        localStorage.removeItem(key);
    },
    clear: () => {
        localStorage.clear();
    }
};

// Export functions to global scope
window.UIHelpers = {
    showNotification,
    setButtonLoading,
    formatCurrency,
    formatDate,
    getQueryParam,
    debounce,
    throttle,
    animateCounter,
    scrollToTop,
    toggleDarkMode,
    clearForm,
    getFormData,
    apiRequest,
    copyToClipboard,
    Storage
};

console.log('✅ AI Learning Platform - UI initialized successfully');
