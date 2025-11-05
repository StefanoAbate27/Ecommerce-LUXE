// Configuración global
const LUXE_CONFIG = {
    autoPlayInterval: 5000,
    animationDuration: 300,
    storageKey: 'luxeCart',
    currency: '$',
    locale: 'es-ES'
};

// Inicializar aplicación cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('🛍️ LUXE E-commerce iniciado');
    
    // Inicializar todos los módulos
    initializeApp();
});

// Función principal de inicialización
function initializeApp() {
    // 1. Inicializar efectos de scroll
    initScrollEffects();
    
    // 2. Inicializar newsletter
    initNewsletter();
    
    // 3. Inicializar animaciones
    initAnimations();
    
    // 4. Inicializar lazy loading para imágenes
    initLazyLoading();
    
    // 5. Inicializar tooltips y popovers
    initTooltips();
    
    // 6. Manejar errores de imágenes
    handleImageErrors();
    
    // 7. Log de estado
    logAppStatus();
}

// Inicializar efectos de scroll
function initScrollEffects() {
    window.addEventListener('scroll', function() {
        if (window.luxeUtils) {
            window.luxeUtils.handleScrollEffects();
        }
        
        // Revelar elementos al hacer scroll
        revealOnScroll();
    });
}

// Revelar elementos al hacer scroll
function revealOnScroll() {
    const elements = document.querySelectorAll('.collection-card, .product-card, .look-product');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Inicializar newsletter
function initNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', subscribeNewsletter);
    }
}

// Suscribirse al newsletter
function subscribeNewsletter(e) {
    e.preventDefault();
    
    const input = e.target.querySelector('input[type="email"]');
    const email = input.value;
    
    // Validar email
    if (window.luxeUtils && !window.luxeUtils.isValidEmail(email)) {
        window.luxeUtils.showNotification('Por favor ingresa un email válido', 'error');
        return;
    }
    
    // Simular suscripción (aquí iría la llamada al servidor)
    setTimeout(() => {
        if (window.luxeUtils) {
            window.luxeUtils.showNotification('¡Gracias por suscribirte! Te enviaremos las mejores ofertas.', 'success');
        }
        
        // Limpiar formulario
        e.target.reset();
        
        // Guardar en localStorage
        if (window.luxeUtils) {
            const subscribers = window.luxeUtils.getLocalStorage('subscribers', []);
            subscribers.push({
                email: email,
                date: new Date().toISOString()
            });
            window.luxeUtils.setLocalStorage('subscribers', subscribers);
        }
    }, 1000);
}

// Inicializar animaciones
function initAnimations() {
    // Añadir clase para elementos que se animarán
    const animatedElements = document.querySelectorAll('.collection-card, .product-card, .look-product');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    
    // Trigger inicial
    setTimeout(revealOnScroll, 100);
}

// Inicializar lazy loading para imágenes
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Inicializar tooltips
function initTooltips() {
    // Añadir tooltips a iconos de navegación
    const navIcons = document.querySelectorAll('.nav-icons i');
    const tooltips = ['Buscar', 'Mi Cuenta', 'Favoritos', 'Carrito'];
    
    navIcons.forEach((icon, index) => {
        if (index < tooltips.length) {
            icon.setAttribute('title', tooltips[index]);
        }
    });
}

// Manejar errores de carga de imágenes
function handleImageErrors() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Imagen placeholder en caso de error
            this.src = 'https://via.placeholder.com/600x800/e5e5e5/666?text=LUXE';
            this.style.opacity = '0.5';
        });
    });
}

// Log del estado de la aplicación
function logAppStatus() {
    console.log('%c🛍️ LUXE E-commerce', 'color: #c9a86a; font-size: 20px; font-weight: bold;');
    console.log('%cEstado de módulos:', 'color: #666; font-weight: bold;');
    console.log('✅ Utils:', typeof window.luxeUtils !== 'undefined');
    console.log('✅ Cart:', typeof window.cartFunctions !== 'undefined');
    console.log('✅ Slideshow:', typeof window.slideshowFunctions !== 'undefined');
    console.log('✅ Modal:', typeof window.modalFunctions !== 'undefined');
    console.log('✅ Navigation:', typeof window.navigationFunctions !== 'undefined');
    
    // Estado del carrito
    if (window.cartFunctions) {
        console.log('🛒 Items en carrito:', window.cartFunctions.getCartItemCount());
        console.log('💰 Total:', `$${window.cartFunctions.getCartTotal().toFixed(2)}`);
    }
}

// Performance monitoring
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                const perfData = window.performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                console.log(`⚡ Página cargada en: ${pageLoadTime}ms`);
            }, 0);
        });
    }
}

// Iniciar monitoreo de performance
monitorPerformance();

// Manejar cambios de red (online/offline)
function initNetworkMonitoring() {
    window.addEventListener('online', function() {
        if (window.luxeUtils) {
            window.luxeUtils.showNotification('Conexión restaurada', 'success');
        }
    });
    
    window.addEventListener('offline', function() {
        if (window.luxeUtils) {
            window.luxeUtils.showNotification('Sin conexión a internet', 'error');
        }
    });
}

initNetworkMonitoring();

// Service Worker para PWA (opcional - comentado por defecto)
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('✅ Service Worker registrado:', registration);
            })
            .catch(error => {
                console.log('❌ Error al registrar Service Worker:', error);
            });
    });
}
*/

// Prevenir comportamientos por defecto no deseados
document.addEventListener('DOMContentLoaded', function() {
    // Prevenir zoom en inputs en iOS
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            const viewport = document.querySelector('meta[name=viewport]');
            if (viewport) {
                viewport.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1');
            }
        });
        
        input.addEventListener('blur', function() {
            const viewport = document.querySelector('meta[name=viewport]');
            if (viewport) {
                viewport.setAttribute('content', 'width=device-width, initial-scale=1');
            }
        });
    });
});

// Debug mode (descomentar para desarrollo)
/*
window.LUXE_DEBUG = true;
if (window.LUXE_DEBUG) {
    console.log('🔧 Modo debug activado');
    window.luxe = {
        config: LUXE_CONFIG,
        cart: window.cartFunctions,
        slideshow: window.slideshowFunctions,
        modal: window.modalFunctions,
        navigation: window.navigationFunctions,
        utils: window.luxeUtils
    };
}
*/

// Exportar configuración global
window.LUXE_CONFIG = LUXE_CONFIG;

console.log('✅ Main.js cargado correctamente');