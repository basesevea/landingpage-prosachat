// ProsaChat Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 30;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 800; // 800ms para scroll suave
                let start = null;

                // Função de scroll suave personalizada
                function smoothScroll(timestamp) {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    const percentage = Math.min(progress / duration, 1);
                    
                    // Função de easing (suavização)
                    const ease = function(t) {
                        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
                    };
                    
                    window.scrollTo(0, startPosition + distance * ease(percentage));
                    
                    if (progress < duration) {
                        requestAnimationFrame(smoothScroll);
                    }
                }
                
                requestAnimationFrame(smoothScroll);
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
        
        lastScrollTop = scrollTop;
    });

    // Feature items modal functionality
    const featureItems = document.querySelectorAll('.feature-item');
    const modalOverlay = document.getElementById('modal-overlay');
    const modal = document.querySelector('.modal');
    const modalClose = document.querySelector('.modal-close');
    const modalTitle = document.getElementById('modal-title');
    const modalIcon = document.getElementById('modal-icon');
    const modalSubtitle = document.getElementById('modal-subtitle');
    const modalDescription = document.getElementById('modal-description');

    // Feature data
    const featureData = {
        'dashboard': {
            title: 'Dashboard',
            image: 'assets/images/icon-dashboard.svg',
            subtitle: 'Controle total e centralizado.',
            description: 'Visualize todos os seus atendimentos em tempo real. Dashboard intuitivo que mostra métricas importantes, status das conversas e performance da equipe. Tudo em um só lugar para você tomar decisões mais rápidas e precisas.'
        },
        'multi-atendente': {
            title: 'Multi Atendente',
            image: 'assets/images/icon-multi-atendente.svg',
            subtitle: 'Vários atendentes, um número.',
            description: 'Um único número do WhatsApp com múltiplos atendentes trabalhando simultaneamente. Cada cliente vê quem está respondendo, criando transparência e confiança. Distribuição automática de conversas para otimizar o atendimento.'
        },
        'mensagens-automaticas': {
            title: 'Mensagens Automáticas',
            image: 'assets/images/icon-mensagens-automaticas.svg',
            subtitle: 'Automação inteligente.',
            description: 'Configure mensagens automáticas para diferentes situações. Respostas instantâneas para horário comercial, ausência de atendentes ou fluxos específicos. Mantenha o cliente sempre informado e engajado.'
        },
        'etiquetas': {
            title: 'Etiquetas (Tags)',
            image: 'assets/images/icon-etiquetas.svg',
            subtitle: 'Organize e categorize.',
            description: 'Classifique conversas com etiquetas personalizadas. Facilite a identificação de leads, clientes VIP, suporte técnico e outras categorias importantes para seu negócio. Organização que aumenta a eficiência.'
        },
        'filas': {
            title: 'Filas de Atendimento',
            image: 'assets/images/icon-filas-atendimento.svg',
            subtitle: 'Distribuição inteligente.',
            description: 'Crie filas especializadas para diferentes tipos de atendimento. Distribua automaticamente conversas para vendas, suporte, financeiro ou outros departamentos. Otimize o tempo de resposta e a qualidade do atendimento.'
        },
        'visualizacao': {
            title: 'Visualização de Atendimento',
            image: 'assets/images/icon-visualizacao-atendimento.svg',
            subtitle: 'Monitoramento em tempo real.',
            description: 'Acompanhe o status de cada atendimento em tempo real. Veja quem está online, conversas em andamento, tempo médio de resposta e outras métricas importantes para gestão eficiente.'
        },
        'transferencia': {
            title: 'Transferência de Conversas',
            image: 'assets/images/icon-transferencia-conversas.svg',
            subtitle: 'Mude sem perder o contexto.',
            description: 'Transfira conversas entre atendentes ou departamentos sem perder o histórico. Cliente não percebe a mudança, mantendo a continuidade do atendimento e a experiência fluida.'
        },
        'campanhas': {
            title: 'Campanhas',
            image: 'assets/images/icon-campanhas-automacao.svg',
            subtitle: 'Marketing automatizado.',
            description: 'Crie e gerencie campanhas de marketing no WhatsApp. Envio em massa com personalização, agendamento de mensagens e acompanhamento de resultados. Automatize seu funil de vendas.'
        },
        'agendamentos': {
            title: 'Agendamentos',
            image: 'assets/images/icon-agendamentos.svg',
            subtitle: 'Organize sua agenda.',
            description: 'Agende atendimentos, follow-ups e reuniões diretamente pelo WhatsApp. Integração com calendário para nunca perder um compromisso importante. Cliente recebe lembretes automáticos.'
        },
        'chat-interno': {
            title: 'Chat Interno',
            image: 'assets/images/icon-chat-interno.svg',
            subtitle: 'Comunicação entre equipes.',
            description: 'Chat interno para comunicação entre atendentes e gestores. Compartilhe informações, tire dúvidas e coordene ações sem sair da plataforma. Colaboração que aumenta a eficiência.'
        },
        'ia': {
            title: 'Inteligência Artificial',
            image: 'assets/images/icon-inteligencia-artificial.svg',
            subtitle: 'Atendimento com IA.',
            description: 'Automatize respostas com inteligência e rapidez. Esteja presente 24/7 com menos esforço, e mais precisão para encantar o cliente. IA que aprende e melhora continuamente.'
        },
        'kanban': {
            title: 'Kanban',
            image: 'assets/images/icon-kanban.svg',
            subtitle: 'Kanban visual e organizado.',
            description: 'Visualize e gerencie seus fluxos de atendimento com clareza. O Kanban permite controlar etapas em tempo real, otimizando processos e aumentando a produtividade da equipe.'
        },
        'maturacao': {
            title: 'Maturação de Chip',
            image: 'assets/images/icon-maturacao-chip.svg',
            subtitle: 'Maturação estratégica de chip.',
            description: 'Evite bloqueios e garanta alta performance. A maturação prepara seu número com uso gradual e inteligente, criando credibilidade para disparos seguros e contínuos.'
        },
        'integracoes': {
            title: 'Integrações',
            image: 'assets/images/icon-integracoes.svg',
            subtitle: 'Integrações poderosas.',
            description: 'Conecte o ProsaChat® ao DialogFlow, N8N, WebHooks, Typebot. Automatize fluxos, centralize dados e otimize operações com integrações que ampliam sua performance digital.'
        }
    };

    // Open modal
    featureItems.forEach(item => {
        item.addEventListener('click', function() {
            const featureType = this.getAttribute('data-feature');
            const data = featureData[featureType];
            
            if (data) {
                modalTitle.textContent = data.title;
                modalIcon.src = data.image;
                modalIcon.alt = data.title;
                modalSubtitle.textContent = data.subtitle;
                modalDescription.textContent = data.description;
                
                // Aplica a cor de fundo do card no modal
                const cardBackground = window.getComputedStyle(this).backgroundColor;
                modal.style.backgroundColor = cardBackground;
                
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
        // Reseta a cor de fundo do modal
        modal.style.backgroundColor = '';
    }

    modalClose.addEventListener('click', closeModal);
    
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Scroll to top functionality
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Scroll-triggered animations - SISTEMA PADRONIZADO
    function setupScrollAnimations() {
        // Remove animações automáticas do CSS e configura para fade-in
        const animatedElements = document.querySelectorAll('.hero-image img, .hero h1, .hero p, .hero-actions, .stat-item, .features .section-header, .features-image, .feature-item, .detailed-features .section-header, .feature-detail, .pricing .section-header, .pricing-card, .cta-content');
        
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.animation = 'none';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        });

        // ===== HERO SECTION - PADRÃO SEQUENCIAL =====
        const heroImage = document.querySelector('.hero-image img');
        if (heroImage) {
            heroImage.setAttribute('data-animate', 'fadeInUp');
            heroImage.setAttribute('data-delay', '0');
        }

        const heroTitle = document.querySelector('.hero h1');
        if (heroTitle) {
            heroTitle.setAttribute('data-animate', 'fadeInUp');
            heroTitle.setAttribute('data-delay', '200');
        }

        const heroText = document.querySelector('.hero p');
        if (heroText) {
            heroText.setAttribute('data-animate', 'fadeInUp');
            heroText.setAttribute('data-delay', '400');
        }

        const heroActions = document.querySelector('.hero-actions');
        if (heroActions) {
            heroActions.setAttribute('data-animate', 'fadeInUp');
            heroActions.setAttribute('data-delay', '600');
        }

        // ===== STATS SECTION - PADRÃO CASCATA =====
        const statItems = document.querySelectorAll('.stat-item');
        statItems.forEach((item, index) => {
            item.setAttribute('data-animate', 'fadeInUp');
            item.setAttribute('data-delay', (index * 150).toString()); // 0, 150, 300
        });

        // ===== FEATURES SECTION - PADRÃO SEQUENCIAL =====
        const featuresHeader = document.querySelector('.features .section-header');
        if (featuresHeader) {
            featuresHeader.setAttribute('data-animate', 'fadeInUp');
            featuresHeader.setAttribute('data-delay', '0');
        }

        const featuresImage = document.querySelector('.features-image');
        if (featuresImage) {
            featuresImage.setAttribute('data-animate', 'fadeInUp');
            featuresImage.setAttribute('data-delay', '200');
        }

        // ===== FEATURE ITEMS - PADRÃO GRID CASCATA =====
        const featureItems = document.querySelectorAll('.feature-item');
        featureItems.forEach((item, index) => {
            item.setAttribute('data-animate', 'fadeInUp');
            // Delays escalonados para criar efeito cascata visual
            const row = Math.floor(index / 6); // 6 itens por linha
            const col = index % 6;
            const delay = (row * 200) + (col * 100); // 0, 100, 200, 300, 400, 500, 200, 300...
            item.setAttribute('data-delay', delay.toString());
        });
    }

    // Função para verificar se elemento está visível
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        
        return (
            rect.top <= windowHeight * 0.8 && // 80% da tela
            rect.bottom >= 0
        );
    }

    // Função para animar elementos
    function animateOnScroll() {
        const elements = document.querySelectorAll('[data-animate]');
        
        elements.forEach(element => {
            if (isElementInViewport(element) && !element.classList.contains('animated')) {
                element.classList.add('animated');
                
                const delay = element.getAttribute('data-delay') || '0';
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, parseInt(delay));
            }
        });
    }

    // Inicializa animações após DOM estar pronto
    setTimeout(() => {
        setupScrollAnimations();
        
        // Configura elementos específicos da detailed-features, pricing e CTA
        const detailedFeaturesElements = document.querySelectorAll('.detailed-features .section-header, .feature-detail, .pricing .section-header, .pricing-card, .cta-content');
        detailedFeaturesElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        });
        
        // Executa uma vez no carregamento
        animateOnScroll();
    }, 100);

    // Adiciona listener de scroll
    // Throttle scroll events for better performance
    let scrollTimeout;
    function throttledAnimateOnScroll() {
        if (scrollTimeout) return;
        scrollTimeout = setTimeout(() => {
            animateOnScroll();
            scrollTimeout = null;
        }, 16); // ~60fps
    }
    
    window.addEventListener('scroll', throttledAnimateOnScroll);

    // Mobile menu toggle (if needed in future)
    function initMobileMenu() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileMenuBtn && navMenu) {
            mobileMenuBtn.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                this.classList.toggle('active');
            });
        }
    }

    initMobileMenu();

    // WhatsApp button tracking (analytics placeholder)
    const whatsappButtons = document.querySelectorAll('a[href*="wa.me"]');
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Analytics tracking placeholder
            // console.log('WhatsApp button clicked:', this.href);
        });
    });

    // Pricing card hover effects
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Form validation (if forms are added later)
    function initFormValidation() {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                // Form validation logic here
            });
        });
    }

    initFormValidation();

    // Performance optimization
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    lazyLoadImages();

    // Console welcome message (development only)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('%c🚀 ProsaChat® Landing Page', 'color: #247d64; font-size: 20px; font-weight: bold;');
        console.log('%cDesenvolvido por sévea®digital', 'color: #666; font-size: 14px;');
        console.log('%cVersão local funcionando perfeitamente!', 'color: #2a9d8f; font-size: 12px;');
    }
});

    // Initialize masonry layout after page load
    window.addEventListener('load', function() {
        initMasonryLayout();
        initPricingAccordion();
    });

    // Pricing Accordion functionality
    function initPricingAccordion() {
        const accordionHeaders = document.querySelectorAll('.accordion-header');
        accordionHeaders.forEach((header, index) => {
            header.addEventListener('click', function() {
                const accordionItem = this.parentElement;
                const isActive = accordionItem.classList.contains('active');
                
                // Close all accordion items
                document.querySelectorAll('.accordion-item').forEach(item => {
                    item.classList.remove('active');
                });
                
                // Open clicked item if it wasn't active
                if (!isActive) {
                    accordionItem.classList.add('active');
                }
            });
        });
    }

// Masonry layout for pricing cards - Optimized
function initMasonryLayout() {
    const grid = document.querySelector('.pricing-grid');
    const cards = document.querySelectorAll('.pricing-card');
    
    if (!grid || cards.length === 0) return;
    
    // Use CSS Grid instead of absolute positioning for better performance
    const gap = 30;
    const columns = 3;
    const cardWidth = (grid.offsetWidth - (gap * (columns - 1))) / columns;
    
    // Set card widths
    cards.forEach(card => {
        card.style.width = cardWidth + 'px';
    });
    
    // Position cards using CSS Grid
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
    grid.style.gap = gap + 'px';
    grid.style.gridAutoRows = 'min-content';
    
    // Reset individual positioning
    cards.forEach(card => {
        card.style.position = 'static';
        card.style.left = 'auto';
        card.style.top = 'auto';
    });
}


