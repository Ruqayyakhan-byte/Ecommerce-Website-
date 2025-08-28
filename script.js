// Global Variables
let cart = [];
let currentCategory = 'all';

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const categoryButtons = document.querySelectorAll('.category-btn');
const menuGrid = document.getElementById('menuGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const orderForm = document.getElementById('orderForm');

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupEventListeners();
    displayMenuItems('all');
    updateCartDisplay();
    addScrollEffect();
    
    // Add welcome animation
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
}

// Setup Event Listeners
function setupEventListeners() {
    // Mobile navigation toggle
    hamburger?.addEventListener('click', toggleMobileMenu);
    
    // Category buttons
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', handleCategoryChange);
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', handleSmoothScroll);
    });
    
    // Order form submission
    orderForm?.addEventListener('submit', handleOrderSubmission);
    
    // Close mobile menu when clicking on nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Close cart when clicking overlay
    cartOverlay?.addEventListener('click', closeCart);
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
}

// Mobile Menu Functions
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Animate hamburger bars
    const bars = hamburger.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
        bar.style.transform = hamburger.classList.contains('active') 
            ? `rotate(${index === 0 ? 45 : index === 2 ? -45 : 0}deg) translate(${index === 1 ? '0, -100%' : '0, 0'})`
            : 'none';
        bar.style.opacity = hamburger.classList.contains('active') && index === 1 ? '0' : '1';
    });
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    
    // Reset hamburger bars
    const bars = hamburger.querySelectorAll('.bar');
    bars.forEach(bar => {
        bar.style.transform = 'none';
        bar.style.opacity = '1';
    });
}

// Smooth Scrolling
function handleSmoothScroll(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Navbar Scroll Effect
function addScrollEffect() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Menu Display Functions
function displayMenuItems(category) {
    const items = getItemsByCategory(category);
    currentCategory = category;
    
    // Clear existing items
    menuGrid.innerHTML = '';
    
    // Add loading animation
    menuGrid.style.opacity = '0';
    
    setTimeout(() => {
        // Create menu items HTML
        items.forEach((item, index) => {
            const menuItemHTML = createMenuItemHTML(item, index);
            menuGrid.innerHTML += menuItemHTML;
        });
        
        // Fade in animation
        menuGrid.style.opacity = '1';
        
        // Add stagger animation to items
        const menuItems = menuGrid.querySelectorAll('.menu-item');
        menuItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
            item.classList.add('fade-in-up');
        });
        
    }, 200);
}

function createMenuItemHTML(item, index) {
    const isPopularBadge = item.isPopular ? '<span class="popular-badge">🔥 Popular</span>' : '';
    
    return `
        <div class="menu-item" data-id="${item.id}">
            ${isPopularBadge}
            <div class="menu-item-image">
                <span class="item-emoji">${item.emoji}</span>
            </div>
            <h3>${item.name}</h3>
            <p class="menu-item-description">${item.description}</p>
            <div class="menu-item-footer">
                <span class="price">Rs. ${item.price.toLocaleString()}</span>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fas fa-plus"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

// Category Handling
function handleCategoryChange(e) {
    const category = e.target.dataset.category;
    
    // Update active button
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Display items for selected category
    displayMenuItems(category);
    
    // Add click animation
    e.target.style.transform = 'scale(0.95)';
    setTimeout(() => {
        e.target.style.transform = 'scale(1)';
    }, 150);
}

// Cart Functions
function addToCart(itemId) {
    const item = getItemById(itemId);
    if (!item) return;
    
    // Check if item already exists in cart
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showNotification(`${item.name} added to cart!`, 'success');
    
    // Add animation to cart icon
    const cartIcon = document.querySelector('.cart-link');
    cartIcon.classList.add('bounce');
    setTimeout(() => {
        cartIcon.classList.remove('bounce');
    }, 600);
}

function removeFromCart(itemId) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex > -1) {
        const item = cart[itemIndex];
        
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            cart.splice(itemIndex, 1);
        }
        
        updateCartDisplay();
        showNotification(`${item.name} removed from cart`, 'info');
    }
}

function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <small>Add some delicious pizzas!</small>
            </div>
        `;
        cartTotal.textContent = '0';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Rs. ${item.price.toLocaleString()} × ${item.quantity}</p>
                </div>
                <div class="cart-item-controls">
                    <button onclick="removeFromCart(${item.id})" class="remove-btn">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button onclick="addToCart(${item.id})" class="add-btn">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <div class="cart-item-price">
                    Rs. ${(item.price * item.quantity).toLocaleString()}
                </div>
            </div>
        `).join('');
        
        // Update total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toLocaleString();
    }
}

function toggleCart() {
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('open') ? 'hidden' : 'auto';
}

function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    // Close cart
    closeCart();
    
    // Scroll to contact form
    const contactSection = document.getElementById('contact');
    contactSection.scrollIntoView({ behavior: 'smooth' });
    
    // Populate order details in form
    const orderSummary = cart.map(item => `${item.name} (${item.quantity}x)`).join(', ');
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update form with order details
    const instructionsField = orderForm.querySelector('textarea');
    if (instructionsField) {
        instructionsField.value = `ORDER SUMMARY:\n${orderSummary}\n\nTotal: Rs. ${totalAmount.toLocaleString()}\n\nAdditional Instructions:`;
    }
    
    showNotification('Please fill the order form below', 'info');
}

// Order Form Handling
function handleOrderSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = e.target.querySelector('input[type="text"]').value;
    const phone = e.target.querySelector('input[type="tel"]').value;
    const area = e.target.querySelector('select').value;
    
    // Validation
    if (!name || !phone || !area) {
        showNotification('Please fill all required fields!', 'error');
        return;
    }
    
    if (cart.length === 0) {
        showNotification('Please add items to cart first!', 'error');
        return;
    }
    
    // Simulate order processing
    const submitBtn = e.target.querySelector('.btn-order');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Success simulation
        showNotification('Order placed successfully! We will call you soon.', 'success');
        
        // Reset form and cart
        e.target.reset();
        cart = [];
        updateCartDisplay();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
    }, 2000);
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Style notification
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#17a2b8'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 1;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 5px;
        opacity: 0.8;
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
}

// Keyboard Navigation
function handleKeyboardNavigation(e) {
    // ESC to close cart
    if (e.key === 'Escape') {
        closeCart();
        closeMobileMenu();
    }
    
    // Enter to add first item to cart (for demo)
    if (e.key === 'Enter' && e.ctrlKey) {
        const firstAddButton = document.querySelector('.add-to-cart');
        if (firstAddButton) {
            firstAddButton.click();
        }
    }
}

// Search Functionality (bonus feature)
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let searchTimeout;
        
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const query = e.target.value.trim();
                if (query.length >= 2) {
                    const results = searchItems(query);
                    displaySearchResults(results);
                } else if (query.length === 0) {
                    displayMenuItems(currentCategory);
                }
            }, 300);
        });
    }
}

function displaySearchResults(results) {
    menuGrid.innerHTML = '';
    
    if (results.length === 0) {
        menuGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No items found</h3>
                <p>Try searching for something else</p>
            </div>
        `;
        return;
    }
    
    results.forEach((item, index) => {
        const menuItemHTML = createMenuItemHTML(item, index);
        menuGrid.innerHTML += menuItemHTML;
    });
}

// Add CSS animations for fade in effect
const style = document.createElement('style');
style.textContent = `
    .fade-in-up {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .bounce {
        animation: bounceCart 0.6s ease;
    }
    
    @keyframes bounceCart {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
    
    .popular-badge {
        position: absolute;
        top: 10px;
        right: 10px;
        background: linear-gradient(135deg, #ff6b35, #f39c12);
        color: white;
        padding: 5px 10px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 600;
        z-index: 10;
    }
    
    .cart-item-controls {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 10px 0;
    }
    
    .remove-btn, .add-btn {
        width: 30px;
        height: 30px;
        border: none;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .remove-btn {
        background: #dc3545;
        color: white;
    }
    
    .add-btn {
        background: #28a745;
        color: white;
    }
    
    .remove-btn:hover {
        background: #c82333;
        transform: scale(1.1);
    }
    
    .add-btn:hover {
        background: #218838;
        transform: scale(1.1);
    }
    
    .quantity {
        min-width: 30px;
        text-align: center;
        font-weight: 600;
    }
    
    .no-results {
        grid-column: 1 / -1;
        text-align: center;
        padding: 3rem;
        color: #7f8c8d;
    }
    
    .no-results i {
        font-size: 3rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }
`;

document.head.appendChild(style);

// Initialize search when DOM is ready
document.addEventListener('DOMContentLoaded', initializeSearch);