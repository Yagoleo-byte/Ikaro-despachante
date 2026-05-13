// ===== CONFIGURAÇÕES INICIAIS =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupMobileMenu();
    setupSmoothScroll();
    setupNavbarEffects();
    setupScrollReveal();
    setupContactButtons();
    setupVisitCounter();
    loadLazyImages();
}

// ===== MENU MOBILE ===== 
function setupMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!mobileMenuToggle || !navMenu) return;
    
    mobileMenuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        toggleMenuAnimation(this);
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            // Resetar o toggle
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans.forEach(span => span.style.transform = '');
        });
    });
}

function toggleMenuAnimation(toggle) {
    const spans = toggle.querySelectorAll('span');
    if (toggle.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
        spans.forEach(span => span.style.transform = '');
        spans[1].style.opacity = '1';
    }
}

// ===== SMOOTH SCROLL =====
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Fechar menu mobile se aberto
                const navMenu = document.querySelector('.nav-menu');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });
}

// ===== NAVBAR EFEITOS =====
function setupNavbarEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        
        // Sombra dinâmica
        if (scrollTop > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        }
        
        // Detectar seção ativa
        updateActiveNavLink(scrollTop);
        lastScroll = scrollTop;
    });
}

// ===== ATUALIZAR LINK ATIVO =====
function updateActiveNavLink(scrollTop) {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        if (scrollTop >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = 'var(--white)';
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.style.color = 'var(--accent-color)';
        }
    });
}

// ===== SCROLL REVEAL ANIMAÇÃO =====
function setupScrollReveal() {
    const observerOptions = {
        threshold: 0.15,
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

    // Aplicar aos elementos
    document.querySelectorAll('.servico-card, .info-card, .sobre-text').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== BOTÕES DE CONTATO =====
function setupContactButtons() {
    const contactButtons = document.querySelectorAll('.btn-contact');
    
    contactButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.4s ease-in-out';
        });

        btn.addEventListener('click', function(e) {
            // Feedback visual
            addClickFeedback(this);
        });
    });
}

function addClickFeedback(element) {
    const feedback = document.createElement('span');
    feedback.textContent = '✓';
    feedback.style.position = 'absolute';
    feedback.style.color = 'rgba(255,255,255,0.8)';
    feedback.style.fontSize = '20px';
    feedback.style.pointerEvents = 'none';
    
    element.style.position = 'relative';
    element.appendChild(feedback);
    
    setTimeout(() => {
        feedback.style.animation = 'fadeOut 0.5s ease-out forwards';
    }, 100);
    
    setTimeout(() => feedback.remove(), 600);
}

// ===== ANIMAÇÃO PULSE =====
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    @keyframes fadeOut {
        0% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-20px); }
    }
`;
document.head.appendChild(pulseStyle);

// ===== CONTADOR DE VISITAS =====
function setupVisitCounter() {
    const visitKey = 'ÍkaroVisits';
    let visits = localStorage.getItem(visitKey) || 0;
    visits = parseInt(visits) + 1;
    localStorage.setItem(visitKey, visits);
    
    console.log(`✨ Bem-vindo ao Íkaro! Visitas: ${visits}`);
    
    // Mostrar uma saudação a cada 5 visitas
    if (visits % 5 === 0) {
        console.log(`🎉 Você visitou ${visits} vezes! Obrigado pelo apoio!`);
    }
}

// ===== LAZY LOADING DE IMAGENS =====
function loadLazyImages() {
    const images = document.querySelectorAll('img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.style.opacity = '1';
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.5s ease';
            imageObserver.observe(img);
        });
    } else {
        // Fallback para navegadores mais antigos
        images.forEach(img => img.style.opacity = '1');
    }
}

// ===== VALIDAÇÃO DE EMAIL =====
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ===== VALIDAÇÃO DE TELEFONE =====
function validarTelefone(telefone) {
    const regex = /^\(\d{2}\)\s?\d{4,5}-?\d{4}$/;
    return regex.test(telefone);
}

// ===== EFEITO PARALLAX OPCIONAL =====
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollTop = window.scrollY;
        hero.style.backgroundPosition = `0 ${scrollTop * 0.5}px`;
    }
});

// ===== NOTIFICAÇÕES DO CONSOLE =====
console.log('%c🚗 Bem-vindo ao Íkaro Despachante Veicular!', 'color: #0099ff; font-size: 16px; font-weight: bold;');
console.log('%cEntre em contato conosco via WhatsApp: (27) 99203-0142', 'color: #25D366; font-size: 14px;');

// ===== PREVENÇÃO DE ERRO EM NAVEGADORES ANTIGOS =====
if (!window.localStorage) {
    window.localStorage = {};
}

// ===== INICIALIZAR AO CARREGAR =====
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar animação de entrada
    document.body.style.animation = 'fadeIn 0.6s ease-out';
});

// ===== ANIMAÇÃO FADE IN =====
const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(fadeInStyle);

console.log('✅ Script carregado com sucesso!');

