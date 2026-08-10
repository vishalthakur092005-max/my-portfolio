document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    initNavbar();
    initHeroAnimations();
    initScrollAnimations();
    initStatsCounter();
    initSmoothScroll();
    initFormAnimations();
});

function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

function initHeroAnimations() {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-image', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2
    })
    .from('.hero-greeting', {
        y: 30,
        opacity: 0,
        duration: 0.8,
    }, '-=0.6')
    .from('.hero-name', {
        y: 50,
        opacity: 0,
        duration: 1,
    }, '-=0.6')
    .from('.hero-role', {
        y: 30,
        opacity: 0,
        duration: 0.8,
    }, '-=0.6')
    .from('.hero-cta', {
        y: 30,
        opacity: 0,
        duration: 0.8,
    }, '-=0.5')
    .from('.scroll-indicator', {
        y: 20,
        opacity: 0,
        duration: 0.6,
    }, '-=0.4');

    gsap.to('.orb-1', {
        x: 50,
        y: -50,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to('.orb-2', {
        x: -30,
        y: 40,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
}

function initScrollAnimations() {
    document.querySelectorAll('.section-header').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 80%',
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });

    document.querySelectorAll('.about-image, .about-content').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 75%',
            },
            y: 60,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        });
    });

    document.querySelectorAll('.project-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
            },
            y: 80,
            opacity: 0,
            duration: 1,
            delay: i * 0.15,
            ease: 'power3.out'
        });
    });

    document.querySelectorAll('.skill-category').forEach((category, i) => {
        gsap.from(category, {
            scrollTrigger: {
                trigger: category,
                start: 'top 85%',
            },
            y: 60,
            opacity: 0,
            duration: 1,
            delay: i * 0.2,
            ease: 'power3.out'
        });
    });

    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 80%',
        },
        x: -60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
    });

    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%',
        },
        x: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
    });
}

function initStatsCounter() {
    document.querySelectorAll('.stat-number').forEach(el => {
        const target = parseInt(el.dataset.count);
        
        gsap.fromTo(el, 
            { textContent: 0 },
            {
                textContent: target,
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                },
                duration: 2,
                snap: { textContent: 1 },
                ease: 'power2.out',
                onUpdate: function() {
                    this.targets()[0].textContent = Math.round(this.targets()[0].textContent) + '+';
                }
            }
        );
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: target,
                        offsetY: 80
                    },
                    ease: 'power3.inOut'
                });
            }
        });
    });
}

function initFormAnimations() {
    const form = document.querySelector('.contact-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        
        gsap.to(btn, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
        
        btn.textContent = 'Sending...';
        
        setTimeout(() => {
            btn.textContent = 'Sent!';
            btn.style.background = '#10b981';
            
            form.reset();
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 2000);
        }, 1500);
    });
}