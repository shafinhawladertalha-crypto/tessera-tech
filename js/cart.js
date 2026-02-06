// Cart functionality for Tessera Tech

// Cart state
let cart = JSON.parse(localStorage.getItem('tesseraCart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('tesseraCart', JSON.stringify(cart));
    updateCartCount();
}

// Add item to cart
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            category: product.category,
            description: product.description
        });
    }
    
    saveCart();
    showNotification(`${product.name} added to cart!`);
    
    // If on cart page, refresh display
    if (window.location.pathname.includes('cart.html')) {
        renderCart();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    showNotification('Item removed from cart');
}

// Update item quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        renderCart();
    }
}

// Calculate cart total
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Render cart items
function renderCart() {
    const cartContainer = document.getElementById('cartItemsContainer');
    const summaryContainer = document.getElementById('cartSummaryContainer');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products from our catalog to get started.</p>
                <a href="products.html" class="btn btn-primary" style="margin-top: 1rem;">
                    <i class="fas fa-robot"></i> Browse Products
                </a>
            </div>
        `;
        summaryContainer.style.display = 'none';
        return;
    }
    
    // Render cart items
    let itemsHTML = `
        <div class="cart-items">
            <div class="cart-item" style="background-color: var(--gray-50); font-weight: 600;">
                <div>Product</div>
                <div>Quantity</div>
                <div>Price</div>
                <div>Action</div>
            </div>
    `;
    
    cart.forEach(item => {
        itemsHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.description.substring(0, 80)}...</p>
                </div>
                <div class="cart-quantity">
                    <button class="quantity-btn decrease-btn" data-id="${item.id}">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn increase-btn" data-id="${item.id}">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <div class="cart-item-price">
                    $${item.price * item.quantity}
                </div>
                <div>
                    <button class="remove-item" data-id="${item.id}" title="Remove item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    itemsHTML += `</div>`;
    cartContainer.innerHTML = itemsHTML;
    
    // Render summary
    const subtotal = calculateTotal();
    summaryContainer.innerHTML = `
        <div class="cart-summary">
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal</span>
                <span>$${subtotal}</span>
            </div>
            <div class="summary-row">
                <span>Service Fee</span>
                <span>$0</span>
            </div>
            <div class="summary-row total">
                <span>Total</span>
                <span>$${subtotal}</span>
            </div>
            <div class="form-note">
                <p><i class="fas fa-info-circle"></i> All prices in USD. No hidden fees.</p>
            </div>
            <a href="order.html" class="btn btn-primary checkout-btn">
                <i class="fas fa-shopping-bag"></i> Proceed to Order
            </a>
            <p style="text-align: center; margin-top: 1rem; color: var(--gray-600); font-size: 0.875rem;">
                You'll enter your details on the next page
            </p>
        </div>
    `;
    summaryContainer.style.display = 'block';
    
    // Add event listeners
    document.querySelectorAll('.decrease-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.closest('.decrease-btn').dataset.id;
            const item = cart.find(item => item.id === productId);
            if (item) {
                updateQuantity(productId, item.quantity - 1);
            }
        });
    });
    
    document.querySelectorAll('.increase-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.closest('.increase-btn').dataset.id;
            const item = cart.find(item => item.id === productId);
            if (item) {
                updateQuantity(productId, item.quantity + 1);
            }
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.closest('.remove-item').dataset.id;
            removeFromCart(productId);
        });
    });
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('cart.html')) {
        renderCart();
    }
    
    // Make addToCart function globally available
    window.addToCart = addToCart;
});