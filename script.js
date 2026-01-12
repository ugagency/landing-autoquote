/**
 * AutoQuote Landing Page - JavaScript
 * Premium interactions and animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initNavbar();
    initMobileMenu();
    initFAQ();
    initStatsCounter();
    initScrollAnimations();
    initSmoothScroll();
    initAIChat(); // Initialize AI Chat
});

/**
 * Navbar scroll effect
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state
}

/**
 * Mobile menu toggle
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (!menuBtn || !mobileMenu) return;

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuBtn.classList.toggle('active');

        // Toggle hamburger animation
        const spans = menuBtn.querySelectorAll('span');
        if (mobileMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuBtn.classList.remove('active');
            const spans = menuBtn.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

/**
 * FAQ accordion
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
            question.setAttribute('aria-expanded', !isActive);
        });
    });
}

/**
 * Stats counter animation
 */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number[data-value]');

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const animateCounter = (element) => {
        const target = parseInt(element.dataset.value);
        const duration = 2000;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (ease-out-quart)
            const easeProgress = 1 - Math.pow(1 - progress, 4);

            const current = Math.round(target * easeProgress);
            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };

        requestAnimationFrame(updateCounter);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => counterObserver.observe(stat));
}

/**
 * Scroll-triggered animations
 */
function initScrollAnimations() {
    // Add animation classes to elements
    const animatedElements = document.querySelectorAll(
        '.challenge-card, .step-card, .feature-card, .result-card, .audience-card, ' +
        '.stat-card, .solution-text, .solution-visual, .results-text, .why-text, .why-visual'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation for grid items
                const parent = entry.target.parentElement;
                const siblings = parent ? Array.from(parent.children).filter(
                    child => child.classList.contains(entry.target.classList[0])
                ) : [];
                const elementIndex = siblings.indexOf(entry.target);

                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, elementIndex * 100);

                animationObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => animationObserver.observe(el));
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const navbar = document.getElementById('navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Parallax effect for hero section (optional, performance-conscious)
 */
function initParallax() {
    const heroGlow = document.querySelector('.hero-glow');

    if (!heroGlow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                heroGlow.style.transform = `translate(0, ${scrollY * 0.3}px)`;
                ticking = false;
            });
            ticking = true;
        }
    });
}

/**
 * Progress bar animation in dashboard mockup
 */
function animateDashboardProgress() {
    const progressFill = document.querySelector('.progress-fill');

    if (!progressFill) return;

    const animateProgress = () => {
        let width = 0;
        const targetWidth = 67;
        const duration = 3000;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            width = targetWidth * easeProgress;

            progressFill.style.width = `${width}%`;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                // Restart animation after a delay
                setTimeout(animateProgress, 5000);
            }
        };

        requestAnimationFrame(update);
    };

    // Start when hero is visible
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateProgress();
            observer.disconnect();
        }
    });

    const hero = document.querySelector('.hero');
    if (hero) observer.observe(hero);
}

// Initialize dashboard animation
animateDashboardProgress();

/**
 * Typing effect for hero title (optional)
 */
function initTypingEffect() {
    const title = document.querySelector('.hero-title');
    if (!title) return;

    // Already rendered, just add a subtle animation
    title.style.opacity = '0';
    title.style.transform = 'translateY(20px)';

    setTimeout(() => {
        title.style.transition = 'opacity 1s ease, transform 1s ease';
        title.style.opacity = '1';
        title.style.transform = 'translateY(0)';
    }, 300);
}

// Initialize typing effect
initTypingEffect();

/**
 * Button hover ripple effect
 */
function initButtonRipple() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-glass');

    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();

            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;

            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

initButtonRipple();

/**
 * Cursor glow effect (optional, for desktop)
 */
function initCursorGlow() {
    if (window.matchMedia('(hover: none)').matches) return;

    const hero = document.querySelector('.hero');
    if (!hero) return;

    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed;
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(0, 255, 136, 0.08) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
        transition: transform 0.1s ease-out;
        transform: translate(-50%, -50%);
        opacity: 0;
    `;
    document.body.appendChild(glow);

    let isInHero = false;

    hero.addEventListener('mouseenter', () => {
        isInHero = true;
        glow.style.opacity = '1';
    });

    hero.addEventListener('mouseleave', () => {
        isInHero = false;
        glow.style.opacity = '0';
    });

    document.addEventListener('mousemove', (e) => {
        if (isInHero) {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        }
    });
}

// Optional: uncomment to enable cursor glow
// initCursorGlow();

/**
 * AI Chat functionality
 * Connects to the AutoQuote AI assistant via webhook
 */
function initAIChat() {
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatMessages = document.getElementById('chatMessages');

    if (!chatInput || !chatSendBtn || !chatMessages) return;

    const WEBHOOK_URL = 'https://automacoes-n8n.infrassys.com/webhook/autoquote';

    // Format current time
    function getCurrentTime() {
        return new Date().toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Create message element
    function createMessage(content, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${isUser ? 'user' : 'bot'}`;

        const avatarHTML = isUser ?
            `<div class="message-avatar">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            </div>` :
            `<div class="message-avatar">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="10" rx="2"></rect>
                    <circle cx="12" cy="5" r="2"></circle>
                    <path d="M12 7v4"></path>
                </svg>
            </div>`;

        messageDiv.innerHTML = `
            ${avatarHTML}
            <div class="message-content">
                <p>${content}</p>
                <span class="message-time">${getCurrentTime()}</span>
            </div>
        `;

        return messageDiv;
    }

    // Create typing indicator
    function createTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chat-message bot';
        typingDiv.id = 'typingIndicator';

        typingDiv.innerHTML = `
            <div class="message-avatar">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="10" rx="2"></rect>
                    <circle cx="12" cy="5" r="2"></circle>
                    <path d="M12 7v4"></path>
                </svg>
            </div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;

        return typingDiv;
    }

    // Remove typing indicator
    function removeTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }

    // Scroll to bottom of chat
    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Send message to webhook
    async function sendMessage(message) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout

            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    timestamp: new Date().toISOString(),
                    source: 'landing-page'
                }),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            return data.response || data.message || data.output || 'Obrigado pela sua mensagem! Em breve entraremos em contato.';
        } catch (error) {
            console.error('Chat error:', error);
            return 'Desculpe, houve um problema ao processar sua mensagem. Por favor, tente novamente ou entre em contato conosco diretamente.';
        }
    }

    // Handle send message
    async function handleSendMessage() {
        const message = chatInput.value.trim();

        if (!message) return;

        // Disable input while processing
        chatInput.disabled = true;
        chatSendBtn.disabled = true;

        // Add user message
        const userMessage = createMessage(message, true);
        chatMessages.appendChild(userMessage);
        scrollToBottom();

        // Clear input
        chatInput.value = '';

        // Show typing indicator
        const typingIndicator = createTypingIndicator();
        chatMessages.appendChild(typingIndicator);
        scrollToBottom();

        // Send to webhook and get response
        const response = await sendMessage(message);

        // Remove typing indicator
        removeTypingIndicator();

        // Add bot response
        const botMessage = createMessage(response, false);
        chatMessages.appendChild(botMessage);
        scrollToBottom();

        // Re-enable input
        chatInput.disabled = false;
        chatSendBtn.disabled = false;
        chatInput.focus();
    }

    // Event listeners
    chatSendBtn.addEventListener('click', handleSendMessage);

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    });

    // Focus on input when chat section is visible
    const chatObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            // Optional: auto-focus when visible
            // chatInput.focus();
        }
    }, { threshold: 0.5 });

    const chatContainer = document.getElementById('chatContainer');
    if (chatContainer) {
        chatObserver.observe(chatContainer);
    }
}

console.log('✨ AutoQuote Landing Page loaded successfully');

