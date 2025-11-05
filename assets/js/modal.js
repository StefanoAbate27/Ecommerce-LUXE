/* ============================================
   LUXE - modal.js ACTUALIZADO
   Gestión de Modales con Datos Específicos
   ============================================ */

// Base de datos de productos
const productsDatabase = {
    'vestido-elegante': {
        id: 'vestido-elegante',
        name: 'Vestido Elegante de Noche',
        price: 99.99,
        image: 'https://img.kwcdn.com/product/fancy/40c3f5b0-7285-4dc6-9405-7232fd59afde.jpg?imageMogr2/auto-orient|imageView2/2/w/800/q/70/format/webp',
        description: 'Vestido largo de noche confeccionado en seda italiana premium. Diseño sofisticado con caída elegante, perfecto para eventos formales y ocasiones especiales.',
        sku: 'VES-2025-001',
        rating: 4.5,
        reviews: 127,
        stock: 'En Stock',
        colors: [
            { name: 'Verde', hex: '#0b360aff' },
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        hasSize: true
    },
    'blusa-premium': {
        id: 'blusa-premium',
        name: 'Blusa de Seda Premium',
        price: 69,
        image: 'https://cdnx.jumpseller.com/fardoschic/image/32684920/Captura_de_Pantalla_2023-03-01_a_la_s__17.02.02.png?1677700985',
        description: 'Blusa confeccionada en 100% seda natural con acabados artesanales. Diseño versátil que combina elegancia y comodidad.',
        sku: 'BLU-2025-002',
        rating: 5,
        reviews: 89,
        stock: 'En Stock',
        colors: [
            { name: 'Negro', hex: '#000000' }
        ],
        sizes: ['XS', 'S', 'M', 'L'],
        hasSize: true
    },
    'abrigo-lana': {
        id: 'abrigo-lana',
        name: 'Abrigo de Lana Premium',
        price: 149.99,
        image: 'https://thequalis.com/cdn/shop/files/abrigo-de-mujer-lana-premium-handmade-gris-grafito-the-qualis-512_640x.jpg?v=1758150392',
        description: 'Abrigo largo confeccionado en lana merino de primera calidad. Diseño clásico atemporal con forro interior de satén.',
        sku: 'ABR-2025-003',
        rating: 4.8,
        reviews: 156,
        stock: 'Últimas unidades',
        colors: [
            { name: 'Camel', hex: '#8b7355' },
            { name: 'Azul Marino', hex: '#2c3e50' }
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        hasSize: true
    },
    'bolso-disenador': {
        id: 'bolso-disenador',
        name: 'Bolso de Diseñador',
        price: 120,
        image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=800&fit=crop',
        description: 'Bolso de mano en cuero genuino italiano con herrajes bañados en oro. Diseño exclusivo con múltiples compartimentos internos.',
        sku: 'BOL-2025-004',
        rating: 4.9,
        reviews: 203,
        stock: 'En Stock',
        colors: [
            { name: 'Negro', hex: '#b50f0fff' },
            { name: 'Dorado', hex: '#b37d0aff' }
        ],
        sizes: null,
        hasSize: false
    },
    'zapatos-tacon': {
        id: 'zapatos-tacon',
        name: 'Zapatos de Tacón Elegantes',
        price: 79.99,
        image: 'https://ae01.alicdn.com/kf/S69841cf830ea49a7b2720991d4072166q/Fashionable-And-Sexy-Nightclub-Slimming-Single-Banquet-High-heels-shoes-ladies-luxury-bride-stiletto-Mouth-elegant.jpg',
        description: 'Zapatos de tacón alto en cuero premium con plantilla acolchada. Diseño elegante con punta fina y tacón de 10cm.',
        sku: 'ZAP-2025-005',
        rating: 4.7,
        reviews: 178,
        stock: 'En Stock',
        colors: [
            { name: 'Negro', hex: '#000000' },
            { name: 'Rojo', hex: '#15310bff' },
        ],
        sizes: ['35', '36', '37', '38', '39', '40', '41'],
        hasSize: true
    },
    'collar-perlas': {
        id: 'collar-perlas',
        name: 'Collar de Perlas Finas',
        price: 179,
        image: 'https://i.etsystatic.com/15312785/r/il/b6d759/4576821532/il_794xN.4576821532_mgf8.jpg',
        description: 'Collar de perlas cultivadas de agua dulce con cierre de plata esterlina. Cada perla seleccionada manualmente.',
        sku: 'JOY-2025-006',
        rating: 5,
        reviews: 92,
        stock: 'En Stock',
        colors: [
            { name: 'Blanco Perla', hex: '#ffffff', border: true },
        ],
        sizes: null,
        hasSize: false
    },
    'gafas-sol': {
        id: 'gafas-sol',
        name: 'Gafas de Sol de Diseñador',
        price: 90,
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop',
        description: 'Gafas de sol con montura de acetato italiano y lentes polarizadas con protección UV400.',
        sku: 'GAF-2025-007',
        rating: 4.6,
        reviews: 145,
        stock: 'En Stock',
        colors: [
            { name: 'Negro', hex: '#000000' },
            { name: 'Tortuga', hex: '#d6c352ff' }
        ],
        sizes: null,
        hasSize: false
    },
    'pantalon-premium': {
        id: 'pantalon-premium',
        name: 'Pantalón de Vestir Premium',
        price: 60,
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=800&fit=crop',
        description: 'Pantalón de vestir en lana tropical italiana de alta calidad. Corte slim fit moderno con pinzas.',
        sku: 'PAN-2025-008',
        rating: 4.8,
        reviews: 134,
        stock: 'En Stock',
        colors: [
            { name: 'Negro', hex: '#e97878ff' },
            { name: 'Azul Marino', hex: '#2c3e50' },
        ],
        sizes: ['28', '30', '32', '34', '36', '38'],
        hasSize: true
    }
};

// Estado del modal actual
let currentModal = {};

// Función para buscar producto por nombre
function findProductByName(productName) {
    return Object.values(productsDatabase).find(product => 
        product.name === productName
    );
}

// Abrir Quick View Modal con datos específicos
function openQuickView(productName, price, image) {
    const product = findProductByName(productName);
    
    if (!product) {
        console.warn('Producto no encontrado:', productName);
        // Usar datos por defecto
        currentModal = { name: productName, price, image };
        displayDefaultProduct(productName, price, image);
    } else {
        displayProductDetails(product);
    }
    
    // Mostrar modal
    const modal = document.getElementById('quickViewModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Mostrar detalles específicos del producto
function displayProductDetails(product) {
    // Información básica
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modalMainImage').src = product.image;
    document.getElementById('modalProductDescription').textContent = product.description;
    document.getElementById('modalSku').textContent = product.sku;
    document.getElementById('modalStock').textContent = product.stock;
    document.getElementById('modalReviewCount').textContent = `(${product.reviews} reseñas)`;
    
    // Color del stock
    const stockElement = document.getElementById('modalStock');
    if (stockElement) {
        stockElement.style.color = product.stock === 'En Stock' ? '#4CAF50' : '#ff6b6b';
    }
    
    // Rating
    updateRating(product.rating);
    
    // Colores
    updateColors(product.colors);
    
    // Tallas
    updateSizes(product.sizes, product.hasSize);
    
    // Guardar en currentModal
    currentModal = {
        name: product.name,
        price: product.price,
        image: product.image,
        selectedSize: product.hasSize && product.sizes ? product.sizes[Math.floor(product.sizes.length / 2)] : null,
        selectedColor: product.colors ? product.colors[0].name : 'Negro',
        sku: product.sku
    };
}

// Mostrar producto con datos por defecto
function displayDefaultProduct(name, price, image) {
    document.getElementById('modalProductName').textContent = name;
    document.getElementById('modalProductPrice').textContent = `$${price.toFixed(2)}`;
    document.getElementById('modalMainImage').src = image;
    document.getElementById('modalProductDescription').textContent = 'Pieza exclusiva diseñada con los mejores materiales.';
    document.getElementById('modalSku').textContent = 'N/A';
    document.getElementById('modalStock').textContent = 'Consultar';
    document.getElementById('modalReviewCount').textContent = '(0 reseñas)';
    
    updateRating(4.5);
    updateColors([{ name: 'Negro', hex: '#000000' }]);
    updateSizes(['S', 'M', 'L'], true);
}

// Actualizar rating de estrellas
function updateRating(rating) {
    const starsContainer = document.getElementById('modalStars');
    if (!starsContainer) return;
    
    starsContainer.innerHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        starsContainer.innerHTML += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        starsContainer.innerHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsContainer.innerHTML += '<i class="far fa-star"></i>';
    }
}

// Actualizar opciones de color
function updateColors(colors) {
    const colorSelector = document.getElementById('modalColorSelector');
    const colorOptions = document.getElementById('modalColorOptions');
    
    if (!colors || colors.length === 0) {
        if (colorSelector) colorSelector.style.display = 'none';
        return;
    }
    
    if (colorSelector) colorSelector.style.display = 'block';
    if (colorOptions) {
        colorOptions.innerHTML = '';
        
        colors.forEach((color, index) => {
            const colorSpan = document.createElement('span');
            colorSpan.className = 'color-option' + (index === 0 ? ' selected' : '');
            colorSpan.style.background = color.hex;
            if (color.border) {
                colorSpan.style.border = '2px solid #ddd';
            }
            colorSpan.setAttribute('data-color', color.name);
            colorSpan.title = color.name;
            colorOptions.appendChild(colorSpan);
        });
    }
}

// Actualizar opciones de talla
function updateSizes(sizes, hasSize) {
    const sizeSelector = document.getElementById('modalSizeSelector');
    const sizeOptions = document.getElementById('modalSizeOptions');
    
    if (!hasSize || !sizes || sizes.length === 0) {
        if (sizeSelector) sizeSelector.style.display = 'none';
        return;
    }
    
    if (sizeSelector) sizeSelector.style.display = 'block';
    if (sizeOptions) {
        sizeOptions.innerHTML = '';
        const middleIndex = Math.floor(sizes.length / 2);
        
        sizes.forEach((size, index) => {
            const sizeSpan = document.createElement('span');
            sizeSpan.className = 'size-option' + (index === middleIndex ? ' selected' : '');
            sizeSpan.textContent = size;
            sizeOptions.appendChild(sizeSpan);
        });
    }
}

// Cerrar Quick View Modal
function closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Agregar al carrito desde el modal
function addFromModal() {
    if (typeof addToCart === 'function') {
        addToCart(
            currentModal.name,
            currentModal.price,
            currentModal.image,
            currentModal.selectedSize || 'Único',
            currentModal.selectedColor || 'Negro'
        );
        closeQuickView();
    } else {
        console.error('addToCart function not found');
    }
}

// Manejar selección de talla
function handleSizeSelection(event) {
    if (event.target.classList.contains('size-option')) {
        document.querySelectorAll('.size-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        event.target.classList.add('selected');
        currentModal.selectedSize = event.target.textContent;
    }
}

// Manejar selección de color
function handleColorSelection(event) {
    if (event.target.classList.contains('color-option')) {
        document.querySelectorAll('.color-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        event.target.classList.add('selected');
        currentModal.selectedColor = event.target.getAttribute('data-color') || 'Negro';
    }
}

// Cerrar modal al hacer clic fuera
function handleModalOutsideClick(event) {
    const modal = document.getElementById('quickViewModal');
    if (event.target === modal) {
        closeQuickView();
    }
}

// Cerrar modal con tecla ESC
function handleModalKeyPress(event) {
    if (event.key === 'Escape') {
        closeQuickView();
    }
}

// Inicializar event listeners
function initModalListeners() {
    const modal = document.getElementById('quickViewModal');
    if (modal) {
        modal.addEventListener('click', handleModalOutsideClick);
    }
    
    document.addEventListener('keydown', handleModalKeyPress);
    document.addEventListener('click', function(e) {
        handleSizeSelection(e);
        handleColorSelection(e);
    });
    
    const closeBtn = document.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeQuickView);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initModalListeners);

// Exportar funciones
window.modalFunctions = {
    openQuickView,
    closeQuickView,
    addFromModal,
    productsDatabase
};