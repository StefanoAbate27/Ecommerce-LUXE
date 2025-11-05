// Función para formatear precios
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

// Función para scroll suave
function smoothScrollTo(element) {
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Función para scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Detectar scroll y mostrar botón scroll-to-top
function handleScrollEffects() {
    const scrollTop = document.getElementById('scrollTop');
    const header = document.getElementById('header');
    
    if (window.pageYOffset > 300) {
        if (scrollTop) scrollTop.classList.add('active');
        if (header) header.classList.add('scrolled');
    } else {
        if (scrollTop) scrollTop.classList.remove('active');
        if (header) header.classList.remove('scrolled');
    }
}

// Debounce function para optimizar eventos
function debounce(func, wait = 20) {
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

// Función para generar ID único
function generateUniqueId() {
    return '_' + Math.random().toString(36).substr(2, 9);
}

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para mostrar notificación
function showNotification(message, type = 'success') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#c9a86a' : '#ff4444'};
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Función para animar elementos al entrar en viewport
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
}

// Función para obtener datos del localStorage de manera segura
function getLocalStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return defaultValue;
    }
}

// Función para guardar datos en localStorage de manera segura
function setLocalStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error('Error writing to localStorage:', error);
        return false;
    }
}

// Exportar funciones para uso global
window.luxeUtils = {
    formatPrice,
    smoothScrollTo,
    scrollToTop,
    handleScrollEffects,
    debounce,
    generateUniqueId,
    isValidEmail,
    showNotification,
    animateOnScroll,
    getLocalStorage,
    setLocalStorage
};