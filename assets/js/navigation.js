// Estado del menú móvil
let mobileMenuOpen = false;

// Inicializar navegación
function initNavigation() {
    // Header scroll effect
    handleHeaderScroll();
    window.addEventListener('scroll', window.luxeUtils?.debounce(handleHeaderScroll, 10) || handleHeaderScroll);
    
    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Smooth scroll para enlaces internos
    initSmoothScroll();
    
    // Cerrar mega menú al hacer scroll
    window.addEventListener('scroll', closeMegaMenus);
    
    // Cerrar menú móvil al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mobileMenuOpen) {
                toggleMobileMenu();
            }
        });
    });
}

// Manejar efecto de scroll del header
function handleHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;
    
    if (window.pageYOffset > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// Toggle menú móvil
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const mobileToggle = document.querySelector('.mobile-menu-toggle i');
    const body = document.body;
    
    if (!navLinks || !mobileToggle) return;
    
    mobileMenuOpen = !mobileMenuOpen;
    
    if (mobileMenuOpen) {
        // Abrir menú
        navLinks.style.display = 'flex';
        navLinks.style.position = 'fixed';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.bottom = '0';
        navLinks.style.backgroundColor = 'white';
        navLinks.style.flexDirection = 'column';
        navLinks.style.padding = '40px 5%';
        navLinks.style.zIndex = '999';
        navLinks.style.animation = 'slideDown 0.3s ease';
        navLinks.style.overflowY = 'auto';
        
        mobileToggle.classList.remove('fa-bars');
        mobileToggle.classList.add('fa-times');
        
        body.style.overflow = 'hidden';
    } else {
        // Cerrar menú
        closeMobileMenu();
    }
}

// Cerrar menú móvil
function closeMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const mobileToggle = document.querySelector('.mobile-menu-toggle i');
    const body = document.body;
    
    if (!navLinks || !mobileToggle) return;
    
    if (window.innerWidth <= 768) {
        navLinks.style.display = 'none';
        navLinks.style.position = 'static';
    }
    
    mobileToggle.classList.remove('fa-times');
    mobileToggle.classList.add('fa-bars');
    
    body.style.overflow = 'auto';
    mobileMenuOpen = false;
}

// Cerrar mega menús
function closeMegaMenus() {
    const megaMenus = document.querySelectorAll('.mega-menu');
    megaMenus.forEach(menu => {
        menu.style.display = 'none';
    });
}

// Inicializar smooth scroll
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorar # solo
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.getElementById('header')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Destacar enlace activo según scroll
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    let currentSection = '';
    const scrollPosition = window.pageYOffset + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Manejar cambio de tamaño de ventana
function handleResize() {
    if (window.innerWidth > 768) {
        // Cerrar menú móvil si la ventana se agranda
        if (mobileMenuOpen) {
            closeMobileMenu();
        }
        
        // Restaurar estilos normales de nav-links
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.style.display = 'flex';
            navLinks.style.position = 'static';
            navLinks.style.flexDirection = 'row';
            navLinks.style.padding = '0';
        }
    } else {
        // En móvil, ocultar nav-links por defecto
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !mobileMenuOpen) {
            navLinks.style.display = 'none';
        }
    }
}

// Manejar hover del mega menú
function initMegaMenuHover() {
    const navItems = document.querySelectorAll('.nav-links > li');
    
    navItems.forEach(item => {
        const megaMenu = item.querySelector('.mega-menu');
        
        if (megaMenu) {
            let hoverTimeout;
            
            item.addEventListener('mouseenter', function() {
                clearTimeout(hoverTimeout);
                if (window.innerWidth > 768) {
                    megaMenu.style.display = 'grid';
                }
            });
            
            item.addEventListener('mouseleave', function() {
                hoverTimeout = setTimeout(() => {
                    megaMenu.style.display = 'none';
                }, 200);
            });
        }
    });
}

// Buscar productos (preparado para implementación futura)
function initSearch() {
    const searchIcon = document.querySelector('.nav-icons .fa-search');
    
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            // Aquí se puede implementar una barra de búsqueda
            console.log('Search clicked - Implementar búsqueda');
            if (window.luxeUtils) {
                window.luxeUtils.showNotification('Función de búsqueda próximamente', 'success');
            }
        });
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initMegaMenuHover();
    initSearch();
    
    // Destacar sección activa al hacer scroll
    window.addEventListener('scroll', window.luxeUtils?.debounce(highlightActiveSection, 100) || highlightActiveSection);
    
    // Manejar cambio de tamaño de ventana
    window.addEventListener('resize', window.luxeUtils?.debounce(handleResize, 250) || handleResize);
    
    // Configuración inicial según tamaño de ventana
    handleResize();
});

// Exportar funciones para uso global
window.navigationFunctions = {
    toggleMobileMenu,
    closeMobileMenu,
    closeMegaMenus,
    highlightActiveSection
};