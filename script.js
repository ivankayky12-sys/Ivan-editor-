document.addEventListener('DOMContentLoaded', () => {
            
    // 1. Atualizar Ano no Footer
    document.getElementById('anoAtual').textContent = new Date().getFullYear();

    // 2. Menu Fixo (Efeito Glassmorphism ao rolar)
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Mostrar/Esconder botão de voltar ao topo
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // 3. Funcionalidade do Botão Voltar ao Topo
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 4. Animações de Scroll (Reveal)
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15, // O elemento aparece quando 15% dele estiver visível
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Anima apenas uma vez
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 5. Funcionalidade de Acordeão Premium para FAQ (CORRIGIDO PARA EVITAR BUG DE SCROLL)
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const content = item.querySelector('.faq-content');

        question.addEventListener('click', () => {
            // Usando 'faq-open' em vez de 'active' para não conflitar com a animação de reveal
            const isOpen = item.classList.contains('faq-open');

            // Fecha todos os outros itens abertos
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('faq-open')) {
                    otherItem.classList.remove('faq-open');
                    otherItem.querySelector('.faq-content').style.maxHeight = null;
                }
            });

            // Alterna o estado do item clicado
            if (isOpen) {
                item.classList.remove('faq-open');
                content.style.maxHeight = null;
            } else {
                item.classList.add('faq-open');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

});