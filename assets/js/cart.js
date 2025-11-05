// Estado del carrito
let cart = [];

// Inicializar carrito desde localStorage
function initCart() {
    const savedCart = localStorage.getItem('luxeCart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCart();
        } catch (error) {
            console.error('Error loading cart:', error);
            cart = [];
        }
    }
}

// Guardar carrito en localStorage
function saveCart() {
    try {
        localStorage.setItem('luxeCart', JSON.stringify(cart));
    } catch (error) {
        console.error('Error saving cart:', error);
    }
}

// Toggle carrito (abrir/cerrar)
function toggleCart() {
    const cartSlide = document.getElementById('cartSlide');
    const cartOverlay = document.getElementById('cartOverlay');
    
    if (cartSlide && cartOverlay) {
        cartSlide.classList.toggle('active');
        cartOverlay.classList.toggle('active');
        
        // Prevenir scroll del body cuando el carrito está abierto
        if (cartSlide.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }
}

// Agregar producto al carrito
function addToCart(name, price, image, size = 'M', color = 'Negro') {
    const existingItem = cart.find(item => 
        item.name === name && 
        item.size === size && 
        item.color === color
    );
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: Date.now().toString(),
            name: name,
            price: price,
            image: image,
            quantity: 1,
            size: size,
            color: color
        });
    }
    
    updateCart();
    saveCart();
    
    // Mostrar notificación
    if (window.luxeUtils) {
        window.luxeUtils.showNotification('Producto agregado al carrito', 'success');
    }
    
    // Abrir carrito automáticamente
    const cartSlide = document.getElementById('cartSlide');
    const cartOverlay = document.getElementById('cartOverlay');
    if (cartSlide && !cartSlide.classList.contains('active')) {
        toggleCart();
    }
}

// Actualizar cantidad de un producto
function updateQuantity(index, change) {
    if (cart[index]) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            removeItem(index);
        } else {
            updateCart();
            saveCart();
        }
    }
}

// Remover producto del carrito
function removeItem(index) {
    if (cart[index]) {
        cart.splice(index, 1);
        updateCart();
        saveCart();
        
        if (window.luxeUtils) {
            window.luxeUtils.showNotification('Producto eliminado del carrito', 'success');
        }
    }
}

// Actualizar la visualización del carrito
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartFooter = document.getElementById('cartFooter');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTotal = document.getElementById('cartTotal');
    
    // Actualizar contador del carrito
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Animar el contador si hay cambios
        cartCount.style.animation = 'none';
        setTimeout(() => {
            cartCount.style.animation = 'bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }, 10);
    }
    
    // Si el carrito está vacío
    if (cart.length === 0) {
        if (cartItems) {
            cartItems.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-bag"></i>
                    <p>Tu carrito está vacío</p>
                    <a href="#shop" class="btn-primary" onclick="toggleCart()">Comenzar a Comprar</a>
                </div>
            `;
        }
        if (cartFooter) {
            cartFooter.style.display = 'none';
        }
        return;
    }
    
    // Renderizar items del carrito
    if (cartItems) {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Talla: ${item.size} | Color: ${item.color}</p>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                    <span class="remove-item" onclick="removeItem(${index})">
                        <i class="fas fa-trash"></i> Eliminar
                    </span>
                </div>
            </div>
        `).join('');
    }
    
    // Calcular totales
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cartSubtotal) {
        cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    }
    
    if (cartTotal) {
        cartTotal.textContent = `$${subtotal.toFixed(2)}`;
    }
    
    if (cartFooter) {
        cartFooter.style.display = 'block';
    }
}

// Limpiar carrito completamente
function clearCart() {
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        cart = [];
        updateCart();
        saveCart();
        
        if (window.luxeUtils) {
            window.luxeUtils.showNotification('Carrito vaciado', 'success');
        }
    }
}

// Obtener total del carrito
function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Obtener cantidad total de items
function getCartItemCount() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Cerrar carrito al hacer clic en el overlay
document.addEventListener('DOMContentLoaded', function() {
    const cartOverlay = document.getElementById('cartOverlay');
    if (cartOverlay) {
        cartOverlay.addEventListener('click', function(e) {
            if (e.target === cartOverlay) {
                toggleCart();
            }
        });
    }
    
    // Inicializar carrito al cargar la página
    initCart();
});

// Exportar funciones para uso global
window.cartFunctions = {
    toggleCart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    getCartTotal,
    getCartItemCount
};