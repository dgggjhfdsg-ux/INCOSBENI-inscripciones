// script.js - Funcionalidades para la página de inicio

class SistemaInicio {
    constructor() {
        this.init();
    }

    init() {
        console.log('🚀 Sistema de Inscripciones INCOS Beni - Iniciado');
        this.configurarNavegacion();
        this.animarElementos();
        this.contadorEstadisticas();
        this.configurarScrollSuave();
    }

    // Configura la navegación activa
    configurarNavegacion() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-links a');
        
        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            if (linkPage === currentPage) {
                link.classList.add('nav-active');
            } else {
                link.classList.remove('nav-active');
            }
        });
    }

    // Animaciones al hacer scroll
    animarElementos() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observar tarjetas de beneficios
        const beneficioCards = document.querySelectorAll('.beneficio-card');
        beneficioCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });

        // Observar elementos del hero
        const heroElements = document.querySelectorAll('.hero h1, .hero-subtitle, .btn-principal');
        heroElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = `all 0.6s ease ${index * 0.2}s`;
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 500 + (index * 200));
        });
    }

    // Efecto de contador para las estadísticas
    contadorEstadisticas() {
        const stats = document.querySelectorAll('.stat-number');
        
        stats.forEach(stat => {
            const target = parseInt(stat.textContent.replace('+', ''));
            const duration = 2000; // 2 segundos
            const step = target / (duration / 16); // 60fps
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = stat.textContent.startsWith('+') ? 
                    `+${Math.floor(current)}` : Math.floor(current);
            }, 16);
        });
    }

    // Scroll suave para anchor links
    configurarScrollSuave() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Método para pre-cargar las siguientes páginas
    preloadPages() {
        const pages = ['carreras.html', 'inscripcion.html', 'requisitos.html', 'contacto.html'];
        pages.forEach(page => {
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = page;
            document.head.appendChild(link);
        });
    }
}

// Inicializar el sistema cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new SistemaInicio();
});

// Efectos adicionales para el header al hacer scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'linear-gradient(135deg, #1e3c72, #2a5298)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.15)';
    } else {
        header.style.background = 'linear-gradient(135deg, #1e3c72, #2a5298)';
        header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
    }
});

// Manejar el estado de carga de la página
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Mostrar tiempo de carga (para demostración)
    const loadTime = performance.now().toFixed(0);
    console.log(`📊 Página cargada en ${loadTime}ms`);
});