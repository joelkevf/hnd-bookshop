// JOELKEVF BOOKSHOP - Main JavaScript File

// Global Variables
let currentLanguage = 'en';
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = [];

// Admin credentials for demo purposes
const ADMIN_CREDENTIALS = {
    email: 'admin@joelkevfbookshop.com',
    password: 'admin123'
};

// Language Translations
const translations = {
  en: {
    // Navigation
    home: 'Home',
    shop: 'Shop',
    cart: 'Cart',
    contact: 'Contact',
    about: 'About',
    login: 'Login',
    register: 'Register',
    
    // Homepage
    welcome: 'Welcome to JOELKEVF BOOKSHOP',
    subtitle: 'Your premier destination for French and English books in Bamenda',
    shopNow: 'Shop Now',
    learnMore: 'Learn More',
    featuredProducts: 'Featured Products',
    whyChooseUs: 'Why Choose Us',
    
    // Features
    qualityBooks: 'Quality Books',
    qualityBooksDesc: 'Carefully selected books in French and English',
    fastDelivery: 'Fast Delivery',
    fastDeliveryDesc: 'Quick delivery throughout Bamenda and surrounding areas',
    expertAdvice: 'Expert Advice',
    expertAdviceDesc: 'Our team helps you find the perfect book',
    securePayment: 'Secure Payment',
    securePaymentDesc: 'Safe and reliable payment options',
    
    // Product
    addToCart: 'Add to Cart',
    price: 'Price',
    availability: 'Availability',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',
    
    // Cart
    cartEmpty: 'Your cart is empty',
    total: 'Total',
    checkout: 'Checkout',
    quantity: 'Quantity',
    remove: 'Remove',
    
    // Footer
    contactInfo: 'Contact Information',
    address: 'Commercial Avenue, Bamenda, Cameroon',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    quickLinks: 'Quick Links',
    followUs: 'Follow Us',
    copyright: '© 2025 JOELKEVF BOOKSHOP. All rights reserved.',
    
    // Forms
    name: 'Name',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    submit: 'Submit',
    cancel: 'Cancel',
    
    // Messages
    itemAdded: 'Item added to cart!',
    itemRemoved: 'Item removed from cart!',
    cartUpdated: 'Cart updated!',
    loginRequired: 'Please login to continue',
    orderPlaced: 'Order placed successfully!',
    
    // Categories
    textbooks: 'Textbooks',
    novels: 'Novels',
    academic: 'Academic Books',
    children: 'Children Books',
    accessories: 'Accessories'
  },
  fr: {
    // Navigation
    home: 'Accueil',
    shop: 'Boutique',
    cart: 'Panier',
    contact: 'Contact',
    about: 'À Propos',
    login: 'Connexion',
    register: 'Inscription',
    
    // Homepage
    welcome: 'Bienvenue chez JOELKEVF BOOKSHOP',
    subtitle: 'Votre destination privilégiée pour les livres français et anglais à Bamenda',
    shopNow: 'Acheter Maintenant',
    learnMore: 'En Savoir Plus',
    featuredProducts: 'Produits en Vedette',
    whyChooseUs: 'Pourquoi Nous Choisir',
    
    // Features
    qualityBooks: 'Livres de Qualité',
    qualityBooksDesc: 'Livres soigneusement sélectionnés en français et anglais',
    fastDelivery: 'Livraison Rapide',
    fastDeliveryDesc: 'Livraison rapide dans tout Bamenda et environs',
    expertAdvice: 'Conseils d\'Expert',
    expertAdviceDesc: 'Notre équipe vous aide à trouver le livre parfait',
    securePayment: 'Paiement Sécurisé',
    securePaymentDesc: 'Options de paiement sûres et fiables',
    
    // Product
    addToCart: 'Ajouter au Panier',
    price: 'Prix',
    availability: 'Disponibilité',
    inStock: 'En Stock',
    outOfStock: 'Rupture de Stock',
    
    // Cart
    cartEmpty: 'Votre panier est vide',
    total: 'Total',
    checkout: 'Commander',
    quantity: 'Quantité',
    remove: 'Supprimer',
    
    // Footer
    contactInfo: 'Informations de Contact',
    address: 'Commercial Avenue, Bamenda, Cameroun',
    phone: 'Téléphone',
    whatsapp: 'WhatsApp',
    quickLinks: 'Liens Rapides',
    followUs: 'Suivez-Nous',
    copyright: '© 2025 JOELKEVF BOOKSHOP. Tous droits réservés.',
    
    // Forms
    name: 'Nom',
    email: 'Email',
    password: 'Mot de Passe',
    confirmPassword: 'Confirmer le Mot de Passe',
    submit: 'Soumettre',
    cancel: 'Annuler',
    
    // Messages
    itemAdded: 'Article ajouté au panier!',
    itemRemoved: 'Article retiré du panier!',
    cartUpdated: 'Panier mis à jour!',
    loginRequired: 'Veuillez vous connecter pour continuer',
    orderPlaced: 'Commande passée avec succès!',
    
    // Categories
    textbooks: 'Manuels Scolaires',
    novels: 'Romans',
    academic: 'Livres Académiques',
    children: 'Livres pour Enfants',
    accessories: 'Accessoires'
  }
};

// Sample Products Data
const sampleProducts = [
  {
    id: 1,
    title: { en: 'Advanced Mathematics', fr: 'Mathématiques Avancées' },
    price: 15000,
    category: 'textbooks',
    language: 'en',
    image: 'images/img/ce2/maths ce2.png',
    description: { 
      en: 'Comprehensive mathematics textbook for advanced students',
      fr: 'Manuel de mathématiques complet pour étudiants avancés'
    },
    inStock: true
  },
  {
    id: 2,
    title: { en: 'French Literature Classics', fr: 'Classiques de la Littérature Française' },
    price: 12000,
    category: 'novels',
    language: 'fr',
    image: 'images/img/ce2/anglais ce2.png',
    description: { 
      en: 'Collection of classic French literature',
      fr: 'Collection de littérature française classique'
    },
    inStock: true
  },
  {
    id: 3,
    title: { en: 'Children\'s Story Book', fr: 'Livre d\'Histoires pour Enfants' },
    price: 8000,
    category: 'children',
    language: 'en',
    image: 'images/img/ce2/st ce2.png',
    description: { 
      en: 'Colorful storybook for young readers',
      fr: 'Livre d\'histoires coloré pour jeunes lecteurs'
    },
    inStock: true
  },
  {
    id: 4,
    title: { en: 'Academic Research Methods', fr: 'Méthodes de Recherche Académique' },
    price: 18000,
    category: 'academic',
    language: 'en',
    image: 'images/img/ce2/Oeuvre ce2.png',
    description: { 
      en: 'Essential guide for academic research',
      fr: 'Guide essentiel pour la recherche académique'
    },
    inStock: false
  },
  {
    id: 5,
    title: { en: 'Notebook Set', fr: 'Ensemble de Cahiers' },
    price: 5000,
    category: 'accessories',
    language: 'both',
    image: 'images/img/anucam N2.png',
    description: { 
      en: 'High-quality notebook set for students',
      fr: 'Ensemble de cahiers de haute qualité pour étudiants'
    },
    inStock: true
  },
  {
    id: 6,
    title: { en: 'English Grammar Guide', fr: 'Guide de Grammaire Anglaise' },
    price: 10000,
    category: 'textbooks',
    language: 'en',
    image: 'images/img/anucam N2.png',
    description: { 
      en: 'Complete English grammar reference',
      fr: 'Référence complète de grammaire anglaise'
    },
    inStock: true
  }
];

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Load saved language preference
  const savedLanguage = localStorage.getItem('language') || 'en';
  setLanguage(savedLanguage);
  
  // Initialize products
  products = sampleProducts;
  
  // Setup event listeners
  setupEventListeners();
  
  // Update cart display
  updateCartDisplay();
  
  // Load page-specific content
  loadPageContent();
  
  // Setup animations
  setupAnimations();

  // Update admin button visibility
  updateAdminButtonVisibility();
}

function setupEventListeners() {
  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const lang = this.dataset.lang;
      setLanguage(lang);
    });
  });
  
  // Mobile menu toggle
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
    });
  }
  
  // Add to cart buttons
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart')) {
      const productId = parseInt(e.target.dataset.productId);
      addToCart(productId);
    }
    
    if (e.target.classList.contains('remove-from-cart')) {
      const productId = parseInt(e.target.dataset.productId);
      removeFromCart(productId);
    }
  });
  
  // Quantity changes
  document.addEventListener('change', function(e) {
    if (e.target.classList.contains('quantity-input')) {
      const productId = parseInt(e.target.dataset.productId);
      const quantity = parseInt(e.target.value);
      updateCartQuantity(productId, quantity);
    }
  });
}

function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  
  // Update language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.lang === lang) {
      btn.classList.add('active');
    }
  });
  
  // Update all translatable elements
  updateTranslations();
}

function updateTranslations() {
  document.querySelectorAll('[data-translate]').forEach(element => {
    const key = element.dataset.translate;
    if (translations[currentLanguage] && translations[currentLanguage][key]) {
      element.textContent = translations[currentLanguage][key];
    }
  });
  
  // Update placeholders
  document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
    const key = element.dataset.translatePlaceholder;
    if (translations[currentLanguage] && translations[currentLanguage][key]) {
      element.placeholder = translations[currentLanguage][key];
    }
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product || !product.inStock) {
    showAlert(translations[currentLanguage].outOfStock, 'error');
    return;
  }
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: productId,
      title: product.title[currentLanguage] || product.title.en,
      price: product.price,
      quantity: 1,
      image: product.image
    });
  }
  
  saveCart();
  updateCartDisplay();
  showAlert(translations[currentLanguage].itemAdded, 'success');
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartDisplay();
  showAlert(translations[currentLanguage].itemRemoved, 'success');
}

function updateCartQuantity(productId, quantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      saveCart();
      updateCartDisplay();
      showAlert(translations[currentLanguage].cartUpdated, 'success');
    }
  }
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartDisplay() {
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartBadges = document.querySelectorAll('.cart-badge');
  
  cartBadges.forEach(badge => {
    badge.textContent = cartCount;
    badge.style.display = cartCount > 0 ? 'flex' : 'none';
  });
  
  // Update cart total
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalElements = document.querySelectorAll('.cart-total');
  
  totalElements.forEach(element => {
    element.textContent = formatPrice(cartTotal);
  });
}

function formatPrice(price) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XAF',
    minimumFractionDigits: 0
  }).format(price).replace('XAF', 'FCFA');
}

function showAlert(message, type = 'info') {
  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.textContent = message;
  
  // Insert at top of page
  const main = document.querySelector('.main-content') || document.body;
  main.insertBefore(alert, main.firstChild);
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    alert.remove();
  }, 3000);
}

function loadPageContent() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  switch (currentPage) {
    case 'index.html':
    case '':
      loadHomePage();
      break;
    case 'boutique.html':
      loadShopPage();
      break;
    case 'panier.html':
      loadCartPage();
      break;
    default:
      break;
  }
}

function loadHomePage() {
  const featuredContainer = document.querySelector('.featured-products');
  if (featuredContainer) {
    const featuredProducts = products.slice(0, 3);
    featuredContainer.innerHTML = generateProductGrid(featuredProducts);
  }
}

function loadShopPage() {
  const productContainer = document.querySelector('.product-grid');
  if (productContainer) {
    productContainer.innerHTML = generateProductGrid(products);
  }
  
  // Setup filters
  setupFilters();
}

function loadCartPage() {
  const cartContainer = document.querySelector('.cart-items');
  if (cartContainer) {
    if (cart.length === 0) {
      cartContainer.innerHTML = `
        <div class="empty-cart">
          <h3 data-translate="cartEmpty">${translations[currentLanguage].cartEmpty}</h3>
          <a href="boutique.html" class="btn" data-translate="shopNow">${translations[currentLanguage].shopNow}</a>
        </div>
      `;
    } else {
      cartContainer.innerHTML = generateCartItems();
    }
  }
}

function generateProductGrid(productList) {
  return productList.map(product => `
    <div class="product-card fade-in">
      <div class="product-image"><img src="${product.image}" alt="${product.title.en}"></div>
      <div class="product-info">
        <h3 class="product-title">${product.title[currentLanguage] || product.title.en}</h3>
        <p class="product-description">${product.description[currentLanguage] || product.description.en}</p>
        <div class="product-price">${formatPrice(product.price)}</div>
        <button class="add-to-cart ${!product.inStock ? 'disabled' : ''}" 
                data-product-id="${product.id}" 
                ${!product.inStock ? 'disabled' : ''}>
          ${product.inStock ? translations[currentLanguage].addToCart : translations[currentLanguage].outOfStock}
        </button>
      </div>
    </div>
  `).join('');
}

function generateCartItems() {
  return cart.map(item => `
    <div class="cart-item">
      <div class="item-image"><img src="${item.image}" alt="${item.title}"></div>
      <div class="item-details">
        <h4>${item.title}</h4>
        <div class="item-price">${formatPrice(item.price)}</div>
      </div>
      <div class="item-quantity">
        <input type="number" class="quantity-input" 
               value="${item.quantity}" 
               min="1" 
               data-product-id="${item.id}">
      </div>
      <div class="item-total">${formatPrice(item.price * item.quantity)}</div>
      <button class="remove-from-cart" data-product-id="${item.id}">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');
}

function setupFilters() {
  const categoryFilter = document.querySelector('#category-filter');
  const languageFilter = document.querySelector('#language-filter');
  const searchInput = document.querySelector('#search-input');
  
  if (categoryFilter) {
    categoryFilter.addEventListener('change', filterProducts);
  }
  
  if (languageFilter) {
    languageFilter.addEventListener('change', filterProducts);
  }
  
  if (searchInput) {
    searchInput.addEventListener('input', filterProducts);
  }
}

function filterProducts() {
  const category = document.querySelector('#category-filter')?.value || 'all';
  const language = document.querySelector('#language-filter')?.value || 'all';
  const search = document.querySelector('#search-input')?.value.toLowerCase() || '';
  
  let filteredProducts = products.filter(product => {
    const matchesCategory = category === 'all' || product.category === category;
    const matchesLanguage = language === 'all' || product.language === language || product.language === 'both';
    const matchesSearch = search === '' || 
      product.title[currentLanguage].toLowerCase().includes(search) ||
      product.title.en.toLowerCase().includes(search) ||
      product.description[currentLanguage].toLowerCase().includes(search);
    
    return matchesCategory && matchesLanguage && matchesSearch;
  });
  
  const productContainer = document.querySelector('.product-grid');
  if (productContainer) {
    productContainer.innerHTML = generateProductGrid(filteredProducts);
    setupAnimations();
  }
}

function setupAnimations() {
  // Intersection Observer for fade-in animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1
  });
  
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
}

// Utility Functions
function debounce(func, wait) {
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

// Contact Form Handler
function handleContactForm(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  
  // Simulate form submission
  showAlert(translations[currentLanguage].orderPlaced, 'success');
  event.target.reset();
}

// Export functions for use in other files
window.BookshopApp = {
  setLanguage,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  formatPrice,
  showAlert,
  handleContactForm
};



// Login functionality
function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Check if it's admin login
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        localStorage.setItem('adminAuthenticated', 'true');
        showLoginMessage('Admin login successful! Redirecting to admin panel...', 'success');
        
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 1500);
        return;
    }
    
    // Regular user login simulation
    if (email && password) {
        // Simulate successful login for demo
        localStorage.setItem('userAuthenticated', 'true');
        localStorage.setItem('userEmail', email);
        showLoginMessage('Login successful! Welcome back.', 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        showLoginMessage('Please fill in all fields.', 'error');
    }
}

// Show login message
function showLoginMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.login-message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `login-message ${type}`;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        ${type === 'success' ? 'background: #4caf50;' : 'background: #f44336;'}
    `;
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('password-eye');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        eyeIcon.className = 'fas fa-eye';
    }
}

// Social login simulation
function socialLogin(provider) {
    showLoginMessage(`${provider} login is not implemented in this demo.`, 'error');
}

// Get current language
function getCurrentLanguage() {
    return currentLanguage;
}

// Set current language
function setCurrentLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
}

// Get translation
function getTranslation(key) {
    return translations[currentLanguage] && translations[currentLanguage][key] 
        ? translations[currentLanguage][key] 
        : translations.en[key] || key;
}

// Update translations
function updateTranslations() {
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        const translation = getTranslation(key);
        if (translation && translation !== key) {
            if (element.tagName === 'INPUT' && element.type === 'submit') {
                element.value = translation;
            } else if (element.tagName === 'INPUT' && element.placeholder) {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
}

// Add CSS for login message animation
const loginMessageStyle = document.createElement('style');
loginMessageStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(loginMessageStyle);


// User Authentication Functions
function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    if (!email || !password) {
        showLoginMessage('Please fill in all fields.', 'error');
        return;
    }
    
    const submitBtn = event.target.querySelector('.login-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<div class="loading"></div> Signing in...';
    submitBtn.disabled = true;
    
    // Simulate login process
    setTimeout(() => {
        // For demo purposes, accept any email/password combination
        const userData = {
            email: email,
            firstName: email.split('@')[0],
            lastName: 'User',
            role: 'customer',
            loginDate: new Date().toISOString()
        };
        
        // Set user as logged in
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('loggedInUser', JSON.stringify(userData));
        
        showLoginMessage('Login successful!', 'success');
        
        // Check if user came from checkout
        const checkoutRedirect = localStorage.getItem('checkoutRedirect');
        if (checkoutRedirect === 'true') {
            localStorage.removeItem('checkoutRedirect');
            setTimeout(() => {
                window.location.href = 'paiement.html';
            }, 1500);
        } else {
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }
        
    }, 2000);
}

// Check if user is logged in
function isUserLoggedIn() {
    return localStorage.getItem('userLoggedIn') === 'true';
}

// Get logged in user info
function getLoggedInUser() {
    const userInfo = localStorage.getItem('loggedInUser');
    return userInfo ? JSON.parse(userInfo) : null;
}

// Logout user
function logoutUser() {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('loggedInUser');
    showAlert('Logged out successfully', 'success');
}

// Update header based on login status
function updateHeaderForUser() {
    const loginLink = document.querySelector('a[href="connexion.html"]');
    if (loginLink && isUserLoggedIn()) {
        const user = getLoggedInUser();
        loginLink.innerHTML = `<i class="fas fa-user"></i> ${user.firstName}`;
        loginLink.href = '#';
        loginLink.onclick = function(e) {
            e.preventDefault();
            if (confirm('Do you want to logout?')) {
                logoutUser();
                window.location.reload();
            }
        };
    }
}


// Admin functionality for main website
function isAdminLoggedIn() {
    return localStorage.getItem('adminAuthenticated') === 'true';
}

// Add "Back to Admin" button when admin is logged in
function addAdminBackButton() {
    if (isAdminLoggedIn()) {
        // Check if button already exists
        if (document.getElementById('admin-back-btn')) return;
        
        const adminBtn = document.createElement('div');
        adminBtn.id = 'admin-back-btn';
        adminBtn.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            background: #2d7d32;
            color: white;
            padding: 10px 15px;
            border-radius: 25px;
            cursor: pointer;
            z-index: 1000;
            font-size: 14px;
            font-weight: bold;
            box-shadow: 0 2px 10px rgba(0,0,0,0.3);
            transition: all 0.3s ease;
        `;
        adminBtn.innerHTML = '<i class="fas fa-shield-alt"></i> Back to Admin';
        
        adminBtn.onclick = function() {
            window.location.href = 'admin.html';
        };
        
        adminBtn.onmouseenter = function() {
            this.style.background = '#1b5e20';
            this.style.transform = 'translateY(-2px)';
        };
        
        adminBtn.onmouseleave = function() {
            this.style.background = '#2d7d32';
            this.style.transform = 'translateY(0)';
        };
        
        document.body.appendChild(adminBtn);
    }
}

// Initialize admin functionality on page load
document.addEventListener('DOMContentLoaded', function() {
    addAdminBackButton();
    updateHeaderForUser();
});




function updateAdminButtonVisibility() {
  const adminButton = document.getElementById("admin-btn");
  if (adminButton) {
    if (isAdminLoggedIn()) {
      adminButton.style.display = "block";
    } else {
      adminButton.style.display = "none";
    }
  }
}

// Call this function when the app initializes and after login/logout
document.addEventListener("DOMContentLoaded", updateAdminButtonVisibility);

// Modify the login function to call updateAdminButtonVisibility after successful login
// (Assuming a login function exists and can be modified, or a new one created)
// For now, we'll just ensure it's called on page load.




function isAdminLoggedIn() {
  return sessionStorage.getItem("isAdmin") === "true";
}




function updateAdminButtonVisibility() {
  const adminButton = document.getElementById("admin-btn");
  if (adminButton) {
    if (isAdminLoggedIn()) {
      adminButton.style.display = "block";
    } else {
      adminButton.style.display = "none";
    }
  }
}


