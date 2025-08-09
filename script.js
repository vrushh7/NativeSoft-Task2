// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initMobileMenu();
    initSidebarToggle();
    initSmoothScrolling();
    initReadMoreButtons();
    initNavigationHighlight();
    initHeroCTA();
    initLazyLoading();
    initScrollAnimations();
});

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            // Toggle active classes
            mobileMenuBtn.classList.toggle('active');
            nav.classList.toggle('active');
            
            // Update aria-expanded for accessibility
            const isExpanded = nav.classList.contains('active');
            mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
        });
        
        // Close mobile menu when clicking on nav links
        const navLinks = nav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuBtn.classList.remove('active');
                nav.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!nav.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
                mobileMenuBtn.classList.remove('active');
                nav.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

// Sidebar Toggle Functionality
function initSidebarToggle() {
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarContent = document.getElementById('sidebar-content');
    
    if (sidebarToggle && sidebar && sidebarContent) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            
            // Update toggle text and icon
            const toggleText = sidebarToggle.querySelector('.toggle-text');
            const toggleIcon = sidebarToggle.querySelector('.toggle-icon');
            
            if (sidebar.classList.contains('collapsed')) {
                toggleText.textContent = 'Show Sidebar';
                toggleIcon.textContent = '←';
                sidebarContent.style.maxHeight = '0';
                sidebarContent.style.opacity = '0';
            } else {
                toggleText.textContent = 'Hide Sidebar';
                toggleIcon.textContent = '→';
                sidebarContent.style.maxHeight = sidebarContent.scrollHeight + 'px';
                sidebarContent.style.opacity = '1';
            }
        });
        
        // Initialize sidebar content max-height
        sidebarContent.style.maxHeight = sidebarContent.scrollHeight + 'px';
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (targetId === '#' || targetId === '#home') {
                event.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                event.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Read More Button Functionality
function initReadMoreButtons() {
    const readMoreButtons = document.querySelectorAll('.read-more-btn');
    
    readMoreButtons.forEach(button => {
        button.addEventListener('click', function() {
            const postCard = this.closest('.post-card') || this.closest('.featured-card');
            const postTitle = postCard.querySelector('.post-title, h4').textContent;
            
            // Enhanced modal with better content
            showEnhancedPostModal(postTitle, postCard);
        });
    });
}

// Simple Post Modal (Updated to use enhanced version)
function showPostModal(title, postCard) {
    showEnhancedPostModal(title, postCard);
}

// Navigation Highlight on Scroll
function initNavigationHighlight() {
    const sections = document.querySelectorAll('section[id], main');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id') || 'home';
            }
        });
        
        // Handle case when at the top of the page
        if (window.scrollY < 100) {
            current = 'home';
        }
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}` || 
                (current === 'home' && link.getAttribute('href') === '#home')) {
                link.classList.add('active');
            }
        });
    });
}

// Responsive Sidebar Auto-collapse
function handleResponsiveSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarContent = document.getElementById('sidebar-content');
    
    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            // On mobile, start with collapsed sidebar
            if (!sidebar.classList.contains('collapsed')) {
                sidebar.classList.add('collapsed');
                sidebarContent.style.maxHeight = '0';
                sidebarContent.style.opacity = '0';
            }
        } else {
            // On desktop, ensure sidebar is expanded
            if (sidebar.classList.contains('collapsed')) {
                sidebar.classList.remove('collapsed');
                sidebarContent.style.maxHeight = sidebarContent.scrollHeight + 'px';
                sidebarContent.style.opacity = '1';
            }
        }
    }
    
    // Check on load and resize
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
}

// Initialize responsive sidebar behavior
document.addEventListener('DOMContentLoaded', handleResponsiveSidebar);

// Add loading animation to post cards
function animatePostCards() {
    const postCards = document.querySelectorAll('.post-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    postCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialize post card animations
document.addEventListener('DOMContentLoaded', animatePostCards);

// Hero CTA Button Functionality
function initHeroCTA() {
    const heroCTA = document.querySelector('.hero-cta');
    
    if (heroCTA) {
        heroCTA.addEventListener('click', function() {
            const blogSection = document.getElementById('blog');
            if (blogSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = blogSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Track the CTA click
                trackEvent('hero_cta_clicked', { action: 'scroll_to_blog' });
            }
        });
    }
}

// Lazy Loading for Images
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.post-card, .featured-card, .widget');
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animationObserver.observe(element);
    });
}

// Enhanced Post Modal with Better Content
function showEnhancedPostModal(title, postCard) {
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        opacity: 0;
        transition: opacity 0.3s ease;
        backdrop-filter: blur(5px);
    `;
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    modalContent.style.cssText = `
        background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
        padding: 0;
        border-radius: 20px;
        max-width: 800px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        transform: translateY(-50px);
        transition: transform 0.3s ease;
        box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
    `;
    
    const summary = postCard.querySelector('.post-summary').textContent;
    const date = postCard.querySelector('.post-date').textContent;
    const readTime = postCard.querySelector('.read-time').textContent;
    const authorName = postCard.querySelector('.author-name').textContent;
    const authorAvatar = postCard.querySelector('.author-avatar').src;
    const category = postCard.querySelector('.post-category').textContent;
    const postImage = postCard.querySelector('.post-image img').src;
    
    modalContent.innerHTML = `
        <div style="position: relative; height: 300px; overflow: hidden; border-radius: 20px 20px 0 0;">
            <img src="${postImage}" style="width: 100%; height: 100%; object-fit: cover;" alt="${title}">
            <div style="position: absolute; top: 1rem; left: 1rem; background: rgba(37, 99, 235, 0.9); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.8rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; backdrop-filter: blur(10px);">${category}</div>
            <button class="modal-close" style="position: absolute; top: 1rem; right: 1rem; background: rgba(255, 255, 255, 0.9); border: none; width: 40px; height: 40px; border-radius: 50%; font-size: 1.5rem; cursor: pointer; color: #64748b; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(10px);">&times;</button>
        </div>
        <div style="padding: 2rem;">
            <h2 style="color: #1e293b; margin: 0 0 1rem 0; font-size: 2rem; font-weight: 700; line-height: 1.3;">${title}</h2>
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; padding-bottom: 1rem; border-bottom: 1px solid #e2e8f0;">
                <img src="${authorAvatar}" style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover; border: 2px solid #e2e8f0;" alt="${authorName}">
                <div>
                    <div style="font-weight: 600; color: #374151; margin-bottom: 0.25rem;">By ${authorName}</div>
                    <div style="color: #94a3b8; font-size: 0.9rem;">${date} • ${readTime}</div>
                </div>
            </div>
            <div style="color: #374151; line-height: 1.7; font-size: 1.1rem;">
                <p style="margin-bottom: 1.5rem; font-size: 1.2rem; color: #64748b; font-style: italic;">${summary}</p>
                <p style="margin-bottom: 1.5rem;">
                    This comprehensive article delves deep into the topic, providing you with practical insights and actionable advice. Our expert authors have carefully researched and compiled the most up-to-date information to help you succeed in your learning journey.
                </p>
                <p style="margin-bottom: 1.5rem;">
                    Whether you're a beginner looking to get started or an experienced professional seeking to expand your knowledge, this article offers valuable perspectives and real-world examples that you can apply immediately.
                </p>
                <div style="background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%); padding: 1.5rem; border-radius: 12px; margin: 2rem 0; border-left: 4px solid #2563eb;">
                    <h4 style="color: #1e293b; margin-bottom: 0.75rem; font-size: 1.1rem;">Key Takeaways:</h4>
                    <ul style="color: #64748b; line-height: 1.6; margin: 0; padding-left: 1.5rem;">
                        <li>Learn industry best practices and proven methodologies</li>
                        <li>Discover practical tips you can implement right away</li>
                        <li>Understand common pitfalls and how to avoid them</li>
                        <li>Get insights from real-world case studies and examples</li>
                    </ul>
                </div>
                <p style="margin-bottom: 2rem;">
                    Continue reading to explore detailed explanations, step-by-step tutorials, and expert insights that will enhance your understanding and help you achieve your goals more effectively.
                </p>
            </div>
            <div style="text-align: center; padding-top: 1rem; border-top: 1px solid #e2e8f0;">
                <button class="modal-close" style="background: linear-gradient(135deg, #2563eb, #1d4ed8); color: white; border: none; padding: 0.75rem 2rem; border-radius: 25px; cursor: pointer; font-weight: 600; font-size: 1rem; box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3); transition: all 0.3s ease;">Close Article</button>
            </div>
        </div>
    `;
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Animate in
    setTimeout(() => {
        modalOverlay.style.opacity = '1';
        modalContent.style.transform = 'translateY(0)';
    }, 10);
    
    // Close modal functionality
    const closeButtons = modalContent.querySelectorAll('.modal-close');
    closeButtons.forEach(button => {
        button.addEventListener('click', closeModal);
        button.addEventListener('mouseenter', function() {
            if (this.style.background) {
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 8px 25px rgba(37, 99, 235, 0.4)';
            }
        });
        button.addEventListener('mouseleave', function() {
            if (this.style.background) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '0 4px 15px rgba(37, 99, 235, 0.3)';
            }
        });
    });
    
    modalOverlay.addEventListener('click', function(event) {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });
    
    function closeModal() {
        modalOverlay.style.opacity = '0';
        modalContent.style.transform = 'translateY(-50px)';
        
        setTimeout(() => {
            if (document.body.contains(modalOverlay)) {
                document.body.removeChild(modalOverlay);
            }
            document.body.style.overflow = '';
        }, 300);
    }
    
    // ESC key to close modal
    function handleEscKey(event) {
        if (event.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleEscKey);
        }
    }
    
    document.addEventListener('keydown', handleEscKey);
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced window resize handler
window.addEventListener('resize', debounce(function() {
    // Recalculate sidebar content height if needed
    const sidebar = document.getElementById('sidebar');
    const sidebarContent = document.getElementById('sidebar-content');
    
    if (sidebar && sidebarContent && !sidebar.classList.contains('collapsed')) {
        sidebarContent.style.maxHeight = sidebarContent.scrollHeight + 'px';
    }
}, 250));

// Add keyboard navigation support
document.addEventListener('keydown', function(event) {
    // Tab navigation for cards
    if (event.key === 'Tab') {
        const focusableElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (event.shiftKey) {
            if (document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            }
        } else {
            if (document.activeElement === lastElement) {
                event.preventDefault();
                firstElement.focus();
            }
        }
    }
});

// Simple analytics tracking (placeholder)
function trackEvent(eventName, eventData) {
    // In a real application, this would send data to analytics service
    console.log('Event tracked:', eventName, eventData);
}

// Track user interactions
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('read-more-btn')) {
        const postCard = event.target.closest('.post-card') || event.target.closest('.featured-card');
        const postTitle = postCard.querySelector('.post-title, h4').textContent;
        const category = postCard.querySelector('.post-category, .featured-badge')?.textContent || 'General';
        trackEvent('read_more_clicked', { 
            post_title: postTitle,
            category: category,
            card_type: postCard.classList.contains('featured-card') ? 'featured' : 'regular'
        });
    }
    
    if (event.target.classList.contains('nav-link')) {
        const linkText = event.target.textContent;
        trackEvent('navigation_clicked', { link: linkText });
    }
    
    if (event.target.classList.contains('tag')) {
        const tagName = event.target.textContent;
        trackEvent('tag_clicked', { tag: tagName });
    }
    
    if (event.target.classList.contains('category-link')) {
        const categoryName = event.target.textContent.split('(')[0].trim();
        trackEvent('category_clicked', { category: categoryName });
    }
});

// Add scroll progress indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #2563eb, #1d4ed8);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = Math.min(progress, 100) + '%';
    });
}

// Initialize scroll progress on load
document.addEventListener('DOMContentLoaded', initScrollProgress);

// Add reading time calculator
function calculateReadingTime(text) {
    const wordsPerMinute = 200;
    const words = text.split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return minutes;
}

// Add smooth hover effects for interactive elements
function initHoverEffects() {
    const interactiveElements = document.querySelectorAll('.post-card, .tag, .category-link, .social-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
}

// Initialize hover effects
document.addEventListener('DOMContentLoaded', initHoverEffects);
