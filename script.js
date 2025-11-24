// Main JavaScript functionality for UAE Car Services Website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initContactForm();
    initScrollAnimations();
    initWhatsAppIntegration();
    initSearchFunctionality();
    initServiceBooking();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Toggle icon
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking on links
        const menuLinks = navMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

// Contact Form Handler
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {
                name: formData.get('name'),
                phone: formData.get('phone'),
                service: formData.get('service'),
                location: formData.get('location'),
                message: formData.get('message')
            };
            
            // Validate form
            if (validateForm(data)) {
                // Show loading
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<span class="loading"></span> جاري الإرسال...';
                submitBtn.disabled = true;
                
                // Simulate form submission (replace with actual API call)
                setTimeout(() => {
                    // Create WhatsApp message
                    const whatsappMessage = createWhatsAppMessage(data);
                    
                    // Open WhatsApp
                    window.open(`https://wa.me/971555902118?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
                    
                    // Show success message
                    showSuccessMessage('تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً.');
                    
                    // Reset form
                    this.reset();
                    
                    // Reset button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
    }
}

// Form Validation
function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('يرجى إدخال الاسم الكامل');
    }
    
    if (!data.phone || !isValidPhoneNumber(data.phone)) {
        errors.push('يرجى إدخال رقم هاتف صحيح');
    }
    
    if (!data.service) {
        errors.push('يرجى اختيار نوع الخدمة');
    }
    
    if (!data.location) {
        errors.push('يرجى اختيار الإمارة');
    }
    
    if (errors.length > 0) {
        showErrorMessage(errors.join('\n'));
        return false;
    }
    
    return true;
}

// Phone Number Validation
function isValidPhoneNumber(phone) {
    const phoneRegex = /^(\+971|00971|971|0)?[0-9]{8,9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Create WhatsApp Message
function createWhatsAppMessage(data) {
    const serviceNames = {
        'winch': 'خدمة الونش',
        'towing': 'خدمة السطحة',
        'repair': 'إصلاح السيارات',
        'emergency': 'خدمة طوارئ',
        'maintenance': 'صيانة دورية'
    };
    
    const locationNames = {
        'dubai': 'دبي',
        'abudhabi': 'أبوظبي',
        'sharjah': 'الشارقة',
        'ajman': 'عجمان',
        'rak': 'رأس الخيمة',
        'fujairah': 'الفجيرة',
        'uaq': 'أم القيوين'
    };
    
    return `
*طلب خدمة سيارات جديد*

👤 الاسم: ${data.name}
📱 الهاتف: ${data.phone}
🛠️ نوع الخدمة: ${serviceNames[data.service] || data.service}
📍 الموقع: ${locationNames[data.location] || data.location}

${data.message ? `💬 تفاصيل إضافية: ${data.message}` : ''}

*خدمات السيارات الإمارات - 24 ساعة*
    `.trim();
}

// Success Message
function showSuccessMessage(message) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message show';
    messageDiv.textContent = message;
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.insertBefore(messageDiv, contactForm.firstChild);
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            messageDiv.style.animation = 'fadeOut 0.5s ease-out';
            setTimeout(() => messageDiv.remove(), 500);
        }, 5000);
    }
}

// Error Message
function showErrorMessage(message) {
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'error-message show';
    messageDiv.style.cssText = `
        background: #e74c3c;
        color: white;
        padding: 15px;
        border-radius: 5px;
        margin: 20px 0;
        text-align: center;
        white-space: pre-line;
    `;
    messageDiv.textContent = message;
    
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.insertBefore(messageDiv, contactForm.firstChild);
        
        setTimeout(() => {
            messageDiv.style.animation = 'fadeOut 0.5s ease-out';
            setTimeout(() => messageDiv.remove(), 500);
        }, 5000);
    }
}

// Scroll Animations
function initScrollAnimations() {
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    const elementsToAnimate = document.querySelectorAll(
        '.service-card, .emirate-card, .contact-item, .section-header'
    );
    
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// WhatsApp Integration
function initWhatsAppIntegration() {
    // Quick action buttons
    const quickActionButtons = [
        {
            selector: '.btn-whatsapp',
            message: 'مرحباً، أحتاج خدمة سيارات عاجلة'
        },
        {
            selector: '.whatsapp-float a',
            message: 'مرحباً، أرغب في الاستفسار عن خدماتكم'
        }
    ];
    
    quickActionButtons.forEach(button => {
        const elements = document.querySelectorAll(button.selector);
        elements.forEach(element => {
            if (!element.href.includes('text=')) {
                const currentHref = element.href;
                element.href = `${currentHref}?text=${encodeURIComponent(button.message)}`;
            }
        });
    });
    
    // Emergency contact buttons
    createEmergencyButtons();
}

// Create Emergency Contact Buttons
function createEmergencyButtons() {
    const emergencyServices = [
        { name: 'ونش طوارئ', message: 'أحتاج خدمة ونش طوارئ الآن' },
        { name: 'إصلاح فوري', message: 'سيارتي معطلة وأحتاج إصلاح فوري' },
        { name: 'خدمة بطارية', message: 'بطارية السيارة فارغة، أحتاج مساعدة' }
    ];
    
    // Add emergency buttons to hero section if not exists
    const heroButtons = document.querySelector('.hero-buttons');
    if (heroButtons && !document.querySelector('.emergency-actions')) {
        const emergencyDiv = document.createElement('div');
        emergencyDiv.className = 'emergency-actions';
        emergencyDiv.style.cssText = `
            margin-top: 30px;
            display: flex;
            gap: 10px;
            justify-content: center;
            flex-wrap: wrap;
        `;
        
        emergencyServices.forEach(service => {
            const btn = document.createElement('a');
            btn.href = `https://wa.me/971555902118?text=${encodeURIComponent(service.message)}`;
            btn.target = '_blank';
            btn.textContent = service.name;
            btn.style.cssText = `
                padding: 8px 16px;
                background: rgba(255,255,255,0.2);
                color: white;
                text-decoration: none;
                border-radius: 20px;
                font-size: 0.9rem;
                border: 1px solid rgba(255,255,255,0.3);
                transition: all 0.3s ease;
            `;
            
            btn.addEventListener('mouseover', () => {
                btn.style.background = 'rgba(255,255,255,0.3)';
            });
            
            btn.addEventListener('mouseout', () => {
                btn.style.background = 'rgba(255,255,255,0.2)';
            });
            
            emergencyDiv.appendChild(btn);
        });
        
        heroButtons.appendChild(emergencyDiv);
    }
}

// Search Functionality
function initSearchFunctionality() {
    // Create search box if not exists
    createSearchBox();
    
    // Search data
    const searchData = [
        // Services
        { title: 'خدمة الونش', url: '#winch', keywords: ['ونش', 'نقل', 'سيارة', 'معطلة'] },
        { title: 'خدمة السطحة', url: '#towing', keywords: ['سطحة', 'نقل', 'تحميل'] },
        { title: 'إصلاح السيارات', url: '#repair', keywords: ['إصلاح', 'ميكانيكي', 'تصليح'] },
        { title: 'خدمة طوارئ', url: '#emergency', keywords: ['طوارئ', 'عاجل', 'فوري'] },
        
        // Emirates
        { title: 'خدمات دبي', url: 'dubai.html', keywords: ['دبي', 'ونش دبي', 'سطحة دبي'] },
        { title: 'خدمات أبوظبي', url: 'abudhabi.html', keywords: ['أبوظبي', 'العاصمة'] },
        { title: 'خدمات الشارقة', url: 'sharjah.html', keywords: ['الشارقة', 'ونش الشارقة'] },
        { title: 'خدمات عجمان', url: 'ajman.html', keywords: ['عجمان'] },
        { title: 'خدمات رأس الخيمة', url: 'ras-al-khaimah.html', keywords: ['رأس الخيمة', 'راك'] },
        { title: 'خدمات الفجيرة', url: 'fujairah.html', keywords: ['الفجيرة', 'الساحل الشرقي'] },
        { title: 'خدمات أم القيوين', url: 'umm-al-quwain.html', keywords: ['أم القيوين'] }
    ];
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (searchInput && searchResults) {
        searchInput.addEventListener('input', function() {
            const query = this.value.trim();
            
            if (query.length < 2) {
                searchResults.style.display = 'none';
                return;
            }
            
            const results = searchData.filter(item => 
                item.title.includes(query) || 
                item.keywords.some(keyword => keyword.includes(query))
            );
            
            displaySearchResults(results, searchResults);
        });
        
        // Hide results when clicking outside
        document.addEventListener('click', function(e) {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }
}

// Create Search Box
function createSearchBox() {
    const navbar = document.querySelector('.navbar .container');
    if (navbar && !document.getElementById('searchInput')) {
        const searchBox = document.createElement('div');
        searchBox.className = 'search-box';
        searchBox.style.cssText = `
            position: relative;
            display: none;
        `;
        
        searchBox.innerHTML = `
            <input type="text" id="searchInput" placeholder="ابحث عن خدمة أو إمارة..." style="
                padding: 10px 40px 10px 15px;
                border: none;
                border-radius: 25px;
                width: 250px;
                font-family: 'Cairo', Arial, sans-serif;
                direction: rtl;
            ">
            <i class="fas fa-search" style="
                position: absolute;
                right: 15px;
                top: 50%;
                transform: translateY(-50%);
                color: #666;
            "></i>
            <div id="searchResults" style="
                position: absolute;
                top: 100%;
                right: 0;
                width: 100%;
                background: white;
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                max-height: 300px;
                overflow-y: auto;
                z-index: 1000;
                display: none;
            "></div>
        `;
        
        navbar.appendChild(searchBox);
        
        // Show search box on desktop
        if (window.innerWidth > 768) {
            searchBox.style.display = 'block';
        }
        
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                searchBox.style.display = 'block';
            } else {
                searchBox.style.display = 'none';
            }
        });
    }
}

// Display Search Results
function displaySearchResults(results, container) {
    if (results.length === 0) {
        container.innerHTML = '<div style="padding: 15px; text-align: center; color: #666;">لا توجد نتائج</div>';
    } else {
        container.innerHTML = results.map(result => `
            <a href="${result.url}" style="
                display: block;
                padding: 12px 15px;
                text-decoration: none;
                color: #333;
                border-bottom: 1px solid #eee;
                transition: background-color 0.2s;
            " onmouseover="this.style.backgroundColor='#f8f9fa'" onmouseout="this.style.backgroundColor='white'">
                ${result.title}
            </a>
        `).join('');
    }
    
    container.style.display = 'block';
}

// Service Booking System
function initServiceBooking() {
    // Quick booking buttons
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        if (!card.querySelector('.quick-book-btn')) {
            const bookBtn = document.createElement('button');
            bookBtn.className = 'quick-book-btn btn btn-primary';
            bookBtn.innerHTML = '<i class="fas fa-phone"></i> احجز الآن';
            bookBtn.style.cssText = `
                margin-top: 15px;
                width: 100%;
            `;
            
            bookBtn.addEventListener('click', () => {
                const serviceName = card.querySelector('h3').textContent;
                const message = `أريد حجز ${serviceName} - اتصل بي من فضلك`;
                window.open(`https://wa.me/971555902118?text=${encodeURIComponent(message)}`, '_blank');
            });
            
            card.appendChild(bookBtn);
        }
    });
    
    // Emirate quick contact
    const emirateCards = document.querySelectorAll('.emirate-card');
    emirateCards.forEach(card => {
        const emirateLink = card.querySelector('.emirate-link');
        if (emirateLink) {
            emirateLink.addEventListener('click', (e) => {
                e.preventDefault();
                const emirateName = card.querySelector('h3').textContent;
                const message = `أحتاج خدمة سيارات في ${emirateName} - يرجى التواصل معي`;
                window.open(`https://wa.me/971555902118?text=${encodeURIComponent(message)}`, '_blank');
            });
        }
    });
}

// Utility Functions
function getCurrentLocation() {
    return new Promise((resolve, reject) => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(resolve, reject);
        } else {
            reject(new Error('Geolocation not supported'));
        }
    });
}

function formatPhoneNumber(phone) {
    // Format UAE phone numbers
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.startsWith('971')) {
        return `+${cleaned}`;
    } else if (cleaned.startsWith('0')) {
        return `+971${cleaned.substring(1)}`;
    } else {
        return `+971${cleaned}`;
    }
}

// Initialize tracking (Google Analytics, Facebook Pixel, etc.)
function initTracking() {
    // Add tracking code here
    console.log('Tracking initialized');
}

// Performance optimization
function initPerformanceOptimizations() {
    // Lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // Log errors to analytics service
});

// Export functions for use in other files
window.CarServicesUAE = {
    showSuccessMessage,
    showErrorMessage,
    createWhatsAppMessage,
    formatPhoneNumber,
    getCurrentLocation
};

// Initialize performance optimizations
initPerformanceOptimizations();

// Initialize tracking
initTracking();
