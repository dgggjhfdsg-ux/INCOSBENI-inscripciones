// script.js - Funcionalidades generales del sistema

class SistemaInscripciones {
    constructor() {
        this.init();
    }

    init() {
        console.log('🚀 Sistema de Inscripciones INCOS Beni - Iniciado');
        this.configurarNavegacion();
        this.animarElementos();
        this.configurarScrollSuave();
        this.preloadPages();
    }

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

        const elementosAnimables = document.querySelectorAll('.beneficio-card, .requisito-categoria, .faq-item, .soporte-item');
        elementosAnimables.forEach(elemento => {
            elemento.style.opacity = '0';
            elemento.style.transform = 'translateY(30px)';
            elemento.style.transition = 'all 0.6s ease';
            observer.observe(elemento);
        });
    }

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

    preloadPages() {
        const pages = ['carreras.html', 'inscripcion.html', 'requisitos.html', 'contacto.html'];
        pages.forEach(page => {
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = page;
            document.head.appendChild(link);
        });
    }

    // Método para mostrar notificaciones
    mostrarNotificacion(mensaje, tipo = 'info') {
        const notification = document.createElement('div');
        notification.className = `notificacion notificacion-${tipo}`;
        notification.innerHTML = `
            <span>${mensaje}</span>
            <button onclick="this.parentElement.remove()">&times;</button>
        `;
        
        // Estilos para la notificación
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${tipo === 'error' ? '#e74c3c' : tipo === 'success' ? '#27ae60' : '#3498db'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 3000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remover después de 5 segundos
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }
}

// Funciones de utilidad
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function formatearNumero(numero) {
    return numero.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function guardarEnLocalStorage(clave, valor) {
    try {
        localStorage.setItem(clave, JSON.stringify(valor));
        return true;
    } catch (e) {
        console.error('Error guardando en localStorage:', e);
        return false;
    }
}

function obtenerDeLocalStorage(clave) {
    try {
        return JSON.parse(localStorage.getItem(clave));
    } catch (e) {
        console.error('Error obteniendo de localStorage:', e);
        return null;
    }
}

// Efectos de scroll en el header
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

// Inicializar el sistema cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new SistemaInscripciones();
});

// Polyfill para navegadores antiguos
if (!String.prototype.includes) {
    String.prototype.includes = function(search, start) {
        if (typeof start !== 'number') {
            start = 0;
        }
        if (start + search.length > this.length) {
            return false;
        } else {
            return this.indexOf(search, start) !== -1;
        }
    };
}