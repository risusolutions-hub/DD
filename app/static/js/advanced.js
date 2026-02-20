// Enhanced JavaScript for AI Learning Platform with Advanced Features

// ===== MOBILE MENU =====
document.getElementById('mobile-menu-btn')?.addEventListener('click', function() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
});

// ===== FORM VALIDATION =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;

    const inputs = form.querySelectorAll('input[type="email"], input[type="password"], input[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (input.type === 'email' && !validateEmail(input.value)) {
            input.classList.add('border-red-500');
            isValid = false;
        } else if (input.type === 'password' && !validatePassword(input.value)) {
            input.classList.add('border-red-500');
            isValid = false;
        } else if (input.required && !input.value.trim()) {
            input.classList.add('border-red-500');
            isValid = false;
        } else {
            input.classList.remove('border-red-500');
        }
    });

    return isValid;
}

// Clear validation error on input
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function() {
        this.classList.remove('border-red-500');
    });
});

// ===== API HELPERS =====
async function fetchAPI(url, options = {}) {
    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
        showNotification('An error occurred. Please try again.', 'danger');
        return null;
    }
}

// ===== NOTIFICATIONS =====
function showNotification(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} mx-4 mt-4 animate-slide-down`;
    alertDiv.innerHTML = `<div class="container mx-auto">${message}</div>`;
    
    document.body.insertBefore(alertDiv, document.querySelector('main'));
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// ===== LAZY LOADING IMAGES =====
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const launcher = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img.lazy').forEach(img => launcher.observe(img));
    }
}

// ===== LOCAL STORAGE HELPERS =====
const Storage = {
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Storage error:', e);
        }
    },
    get: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('Storage error:', e);
            return null;
        }
    },
    remove: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('Storage error:', e);
        }
    },
    clear: () => {
        try {
            localStorage.clear();
        } catch (e) {
            console.error('Storage error:', e);
        }
    }
};

// ===== TOOLTIPS =====
function setupTooltips() {
    document.querySelectorAll('[data-tooltip]').forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'absolute bg-gray-800 text-white px-2 py-1 rounded text-xs whitespace-nowrap';
            tooltip.textContent = this.dataset.tooltip;
            
            this.parentElement.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + 'px';
            tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
        });

        element.addEventListener('mouseleave', function() {
            const tooltip = this.parentElement.querySelector('[role="tooltip"]');
            tooltip?.remove();
        });
    });
}

// ===== COPY TO CLIPBOARD =====
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success');
    });
}

// ===== TABLE SORTING =====
function setupTableSorting() {
    document.querySelectorAll('table th[data-sort]').forEach(header => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function() {
            const table = this.closest('table');
            const column = Array.from(this.parentElement.children).indexOf(this);
            const rows = Array.from(table.querySelectorAll('tbody tr'));
            const type = this.dataset.sort || 'text';

            rows.sort((a, b) => {
                const aValue = a.children[column].textContent.trim();
                const bValue = b.children[column].textContent.trim();

                if (type === 'number') {
                    return parseFloat(aValue) - parseFloat(bValue);
                } else if (type === 'date') {
                    return new Date(aValue) - new Date(bValue);
                } else {
                    return aValue.localeCompare(bValue);
                }
            });

            rows.forEach(row => table.querySelector('tbody').appendChild(row));
        });
    });
}

// ===== SEARCH FUNCTIONALITY =====
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    if (!searchInput) return;

    searchInput.addEventListener('input', debounce(async function() {
        const query = this.value.trim();
        
        if (query.length < 2) {
            searchResults?.classList.add('hidden');
            return;
        }

        const data = await fetchAPI(`/advanced/api/search?q=${encodeURIComponent(query)}`);
        
        if (data && data.courses) {
            displaySearchResults(data.courses);
        }
    }, 300));
}

function displaySearchResults(courses) {
    const resultsContainer = document.getElementById('searchResults');
    
    if (!resultsContainer) return;
    
    resultsContainer.innerHTML = courses.map(course => `
        <div class="p-3 hover:bg-gray-100 cursor-pointer border-b">
            <h4 class="font-bold">${course.title}</h4>
            <p class="text-sm text-gray-600">${course.category} • ${course.level}</p>
            <a href="/courses/${course.id}" class="text-blue-600 text-sm">View Course →</a>
        </div>
    `).join('');
    
    resultsContainer.classList.remove('hidden');
}

// ===== DEBOUNCE =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== PROGRESS BAR ANIMATION =====
function animateProgressBar(element, targetValue, duration = 1000) {
    let currentValue = 0;
    const increment = targetValue / (duration / 50);

    const interval = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            currentValue = targetValue;
            clearInterval(interval);
        }
        element.style.width = currentValue + '%';
    }, 50);
}

// ===== MODAL FUNCTIONALITY =====
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

// Close modal on background click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('show');
        }
    });
});

// ===== TAB SWITCHING =====
function setupTabs() {
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            const tabContent = document.getElementById(tabName);

            // Hide all tabs
            document.querySelectorAll('[id^="tab-"]').forEach(tab => {
                tab.classList.add('hidden');
            });

            // Remove active class from all buttons
            document.querySelectorAll('.tab-button').forEach(btn => {
                btn.classList.remove('active');
            });

            // Show selected tab and mark button as active
            if (tabContent) {
                tabContent.classList.remove('hidden');
                this.classList.add('active');
            }
        });
    });
}

// ===== RATING SYSTEM =====
function setupRatingSystem() {
    document.querySelectorAll('.star-rating').forEach(star => {
        star.addEventListener('click', function() {
            const rating = this.dataset.value;
            document.getElementById('rating').value = rating;

            document.querySelectorAll('.star-rating').forEach((s, index) => {
                if (index < rating) {
                    s.classList.add('text-warning');
                } else {
                    s.classList.remove('text-warning');
                }
            });
        });
    });
}

// ===== SHARE FUNCTIONALITY =====
function shareContent(title, text, url) {
    if (navigator.share) {
        navigator.share({ title, text, url });
    } else {
        alert(`Share: ${text}`);
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    setupLazyLoading();
    setupTooltips();
    setupTableSorting();
    setupSearch();
    setupTabs();
    setupRatingSystem();

    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// ===== CHART/STATS HELPERS =====
function createChart(canvasId, type, labels, datasets) {
    // Simple chart implementation (integrate Chart.js for production)
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    // Add Chart.js library in actual implementation
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput')?.focus();
    }

    // Escape to close modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(modal => {
            modal.classList.remove('show');
        });
    }
});

// ===== PERFORMANCE MONITORING =====
if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            console.log(`${entry.name}: ${entry.duration}ms`);
        }
    });

    observer.observe({ entryTypes: ['measure', 'navigation'] });
}

// ===== TRACKING/ANALYTICS STUB =====
const Analytics = {
    track: (event, data) => {
        console.log('Analytics:', event, data);
        // Add your analytics library here
    },
    pageView: () => {
        console.log('Page view:', window.location.pathname);
    }
};

// Track page views
Analytics.pageView();
