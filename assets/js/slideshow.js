// Variables del slideshow
let currentSlide = 0;
let slides = [];
let dots = [];
let slideInterval = null;
let isTransitioning = false;

// Inicializar slideshow
function initSlideshow() {
    slides = document.querySelectorAll('.slide');
    dots = document.querySelectorAll('.slide-dot');
    
    if (slides.length === 0) {
        console.warn('No slides found');
        return;
    }
    
    // Mostrar primer slide
    showSlide(0);
    
    // Iniciar auto-play
    startAutoPlay();
    
    // Añadir event listeners a los dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
    });
    
    // Pausar auto-play al pasar el mouse sobre el slideshow
    const heroSection = document.querySelector('.hero-slideshow');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', pauseAutoPlay);
        heroSection.addEventListener('mouseleave', startAutoPlay);
    }
    
    // Navegación con teclado
    document.addEventListener('keydown', handleKeyboardNavigation);
}

// Mostrar slide específico
function showSlide(n) {
    if (isTransitioning || slides.length === 0) return;
    
    isTransitioning = true;
    
    // Remover clase active de todos los slides y dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Normalizar el índice
    currentSlide = ((n % slides.length) + slides.length) % slides.length;
    
    // Añadir clase active al slide y dot actual
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) {
        dots[currentSlide].classList.add('active');
    }
    
    // Permitir nueva transición después de la animación
    setTimeout(() => {
        isTransitioning = false;
    }, 1500);
}

// Ir a un slide específico
function goToSlide(n) {
    if (n === currentSlide) return;
    
    stopAutoPlay();
    showSlide(n);
    startAutoPlay();
}

// Slide siguiente
function nextSlide() {
    showSlide(currentSlide + 1);
}

// Slide anterior
function prevSlide() {
    showSlide(currentSlide - 1);
}

// Iniciar auto-play
function startAutoPlay(interval = 5000) {
    stopAutoPlay();
    slideInterval = setInterval(nextSlide, interval);
}

// Pausar auto-play
function pauseAutoPlay() {
    stopAutoPlay();
}

// Detener auto-play
function stopAutoPlay() {
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
}

// Navegación con teclado
function handleKeyboardNavigation(e) {
    // Solo funciona si el usuario está viendo el hero
    const heroSection = document.querySelector('.hero-slideshow');
    if (!heroSection) return;
    
    const heroRect = heroSection.getBoundingClientRect();
    const isHeroVisible = heroRect.top < window.innerHeight && heroRect.bottom > 0;
    
    if (!isHeroVisible) return;
    
    if (e.key === 'ArrowLeft') {
        prevSlide();
        stopAutoPlay();
        setTimeout(startAutoPlay, 5000);
    } else if (e.key === 'ArrowRight') {
        nextSlide();
        stopAutoPlay();
        setTimeout(startAutoPlay, 5000);
    }
}

// Swipe para móviles
function initTouchNavigation() {
    const heroSection = document.querySelector('.hero-slideshow');
    if (!heroSection) return;
    
    let touchStartX = 0;
    let touchEndX = 0;
    
    heroSection.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    heroSection.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next slide
                nextSlide();
            } else {
                // Swipe right - previous slide
                prevSlide();
            }
            
            stopAutoPlay();
            setTimeout(startAutoPlay, 5000);
        }
    }
}

// Detener slideshow cuando la página no está visible
function handleVisibilityChange() {
    if (document.hidden) {
        pauseAutoPlay();
    } else {
        startAutoPlay();
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initSlideshow();
    initTouchNavigation();
    document.addEventListener('visibilitychange', handleVisibilityChange);
});

// Limpiar al salir de la página
window.addEventListener('beforeunload', function() {
    stopAutoPlay();
});

// Exportar funciones para uso global
window.slideshowFunctions = {
    goToSlide,
    nextSlide,
    prevSlide,
    startAutoPlay,
    pauseAutoPlay,
    stopAutoPlay
};