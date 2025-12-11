// Admin Panel JavaScript

// Authentication state
let isAdminAuthenticated = false;

// Sample admin credentials (in real app, this would be handled by backend)
const ADMIN_CREDENTIALS = {
    email: 'admin@joelkevfbookshop.com',
    password: 'admin123'
};

// Check if user is authenticated
function isAuthenticated() {
    return localStorage.getItem('adminAuthenticated') === 'true';
}

// Set authentication status
function setAuthenticated(status) {
    localStorage.setItem('adminAuthenticated', status.toString());
    isAdminAuthenticated = status;
}

// Logout function
function logout() {
    if (confirm(getTranslation('confirmLogout') || 'Are you sure you want to logout?')) {
        setAuthenticated(false);
        localStorage.removeItem('adminAuthenticated');
        // Redirect to main website instead of login page
        window.location.href = 'index.html';
    }
}

// Enhanced login handler for admin access
function handleAdminLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Check admin credentials
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        setAuthenticated(true);
        showMessage('Login successful! Redirecting to admin panel...', 'success');
        
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 1500);
    } else {
        // Check regular user login (existing functionality)
        handleLogin(event);
    }
}

// Override the existing login handler if we're on the login page
if (typeof handleLogin !== 'undefined') {
    const originalHandleLogin = handleLogin;
    handleLogin = function(event) {
        const formData = new FormData(event.target);
        const email = formData.get('email');
        const password = formData.get('password');
        
        // Check if it's admin login
        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
            handleAdminLogin(event);
        } else {
            originalHandleLogin(event);
        }
    };
}

// Dashboard functions
function loadDashboardStats() {
    const products = getProducts();
    const availableProducts = products.filter(p => p.available);
    const hiddenProducts = products.filter(p => !p.available);
    
    // Update stats
    document.getElementById('totalProducts').textContent = products.length;
    document.getElementById('availableProducts').textContent = availableProducts.length;
    document.getElementById('hiddenProducts').textContent = hiddenProducts.length;
    document.getElementById('totalOrders').textContent = getOrders().length;
}

function loadRecentActivity() {
    const activities = getRecentActivities();
    const activityList = document.getElementById('activityList');
    
    if (activities.length === 0) {
        activityList.innerHTML = `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas fa-info text-info"></i>
                </div>
                <div class="activity-content">
                    <p><span data-translate="noRecentActivity">No recent activity</span></p>
                    <span class="activity-time">-</span>
                </div>
            </div>
        `;
        return;
    }
    
    activityList.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fas ${activity.icon} ${activity.type}"></i>
            </div>
            <div class="activity-content">
                <p><strong>${activity.action}:</strong> ${activity.description}</p>
                <span class="activity-time">${activity.time}</span>
            </div>
        </div>
    `).join('');
}

// Sample data management
function getProducts() {
    const products = localStorage.getItem('adminProducts');
    return products ? JSON.parse(products) : getSampleProducts();
}

function saveProducts(products) {
    localStorage.setItem('adminProducts', JSON.stringify(products));
    addActivity('fa-save text-success', 'Data Saved', 'Products data updated');
}

function getSampleProducts() {
    return [
        {
            id: 1,
            title: 'Advanced Mathematics',
            author: 'Dr. John Smith',
            genre: 'textbook',
            price: 15000,
            description: 'Comprehensive mathematics textbook for advanced students',
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250"><rect width="200" height="250" fill="%234caf50"/><text x="100" y="130" text-anchor="middle" fill="white" font-size="20">📚</text></svg>',
            available: true,
            dateAdded: new Date().toISOString()
        },
        {
            id: 2,
            title: 'French Literature',
            author: 'Marie Dubois',
            genre: 'novel',
            price: 8500,
            description: 'Classic French literature collection',
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250"><rect width="200" height="250" fill="%232d7d32"/><text x="100" y="130" text-anchor="middle" fill="white" font-size="20">📖</text></svg>',
            available: true,
            dateAdded: new Date().toISOString()
        },
        {
            id: 3,
            title: 'Science Experiments',
            author: 'Prof. Johnson',
            genre: 'academic',
            price: 12000,
            description: 'Hands-on science experiments for students',
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250"><rect width="200" height="250" fill="%231b5e20"/><text x="100" y="130" text-anchor="middle" fill="white" font-size="20">🔬</text></svg>',
            available: false,
            dateAdded: new Date().toISOString()
        }
    ];
}

function getOrders() {
    const orders = localStorage.getItem('adminOrders');
    return orders ? JSON.parse(orders) : [
        { id: 12345, status: 'pending', total: 25000, date: new Date().toISOString() },
        { id: 12346, status: 'completed', total: 15000, date: new Date().toISOString() },
        { id: 12347, status: 'completed', total: 32000, date: new Date().toISOString() }
    ];
}

function getRecentActivities() {
    const activities = localStorage.getItem('adminActivities');
    return activities ? JSON.parse(activities) : [];
}

function addActivity(icon, action, description) {
    const activities = getRecentActivities();
    const newActivity = {
        id: Date.now(),
        icon: icon,
        action: action,
        description: description,
        time: formatTimeAgo(new Date()),
        timestamp: new Date().toISOString()
    };
    
    activities.unshift(newActivity);
    
    // Keep only last 10 activities
    if (activities.length > 10) {
        activities.splice(10);
    }
    
    localStorage.setItem('adminActivities', JSON.stringify(activities));
}

// Utility functions
function formatTimeAgo(date) {
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
}

function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
}

function showMessage(message, type = 'info', duration = 5000) {
    const container = document.getElementById('messageContainer') || createMessageContainer();
    
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    
    const icon = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    }[type] || 'fa-info-circle';
    
    messageEl.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(messageEl);
    
    // Auto remove after duration
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 300);
        }
    }, duration);
}

function createMessageContainer() {
    const container = document.createElement('div');
    container.id = 'messageContainer';
    container.className = 'message-container';
    document.body.appendChild(container);
    return container;
}

// Quick action functions
function viewOrders() {
    showMessage('Orders management feature coming soon!', 'info');
}

// Translation support for admin panel
const adminTranslations = {
    en: {
        dashboard: 'Dashboard',
        products: 'Products',
        viewSite: 'View Site',
        logout: 'Logout',
        welcomeAdmin: 'Welcome to Admin Dashboard',
        adminSubtitle: 'Manage your bookshop efficiently with our comprehensive admin tools',
        totalProducts: 'Total Products',
        availableProducts: 'Available Products',
        hiddenProducts: 'Hidden Products',
        totalOrders: 'Total Orders',
        quickActions: 'Quick Actions',
        addProduct: 'Add New Product',
        addProductDesc: 'Add books and accessories to your inventory',
        manageProducts: 'Manage Products',
        manageProductsDesc: 'Edit, hide, or remove existing products',
        viewOrders: 'View Orders',
        viewOrdersDesc: 'Check pending and completed orders',
        previewSite: 'Preview Site',
        previewSiteDesc: 'View your bookshop as customers see it',
        recentActivity: 'Recent Activity',
        noRecentActivity: 'No recent activity',
        productAdded: 'Product Added',
        productUpdated: 'Product Updated',
        newOrder: 'New Order',
        sampleBook: 'Sample Book Title',
        sampleNovel: 'Sample Novel',
        confirmLogout: 'Are you sure you want to logout?',
        productManagement: 'Product Management',
        productTitle: 'Product Title',
        author: 'Author',
        genre: 'Genre',
        price: 'Price',
        description: 'Description',
        productImage: 'Product Image',
        productAvailable: 'Product Available',
        cancel: 'Cancel',
        confirm: 'Confirm',
        image: 'Image',
        title: 'Title',
        status: 'Status',
        actions: 'Actions',
        noProducts: 'No products found',
        noProductsDesc: 'Start by adding your first product to the inventory',
        addFirstProduct: 'Add First Product',
        clickToUpload: 'Click to upload image',
        supportedFormats: 'Supported formats: JPG, PNG, GIF',
        fiction: 'Fiction',
        nonFiction: 'Non-Fiction',
        textbook: 'Textbook',
        novel: 'Novel',
        academic: 'Academic',
        children: 'Children\'s Books',
        biography: 'Biography',
        history: 'History',
        science: 'Science',
        other: 'Other'
    },
    fr: {
        dashboard: 'Tableau de Bord',
        products: 'Produits',
        viewSite: 'Voir le Site',
        logout: 'Déconnexion',
        welcomeAdmin: 'Bienvenue dans le Tableau de Bord Admin',
        adminSubtitle: 'Gérez votre librairie efficacement avec nos outils d\'administration complets',
        totalProducts: 'Total des Produits',
        availableProducts: 'Produits Disponibles',
        hiddenProducts: 'Produits Masqués',
        totalOrders: 'Total des Commandes',
        quickActions: 'Actions Rapides',
        addProduct: 'Ajouter un Nouveau Produit',
        addProductDesc: 'Ajoutez des livres et accessoires à votre inventaire',
        manageProducts: 'Gérer les Produits',
        manageProductsDesc: 'Modifier, masquer ou supprimer les produits existants',
        viewOrders: 'Voir les Commandes',
        viewOrdersDesc: 'Vérifier les commandes en attente et terminées',
        previewSite: 'Aperçu du Site',
        previewSiteDesc: 'Voir votre librairie comme la voient les clients',
        recentActivity: 'Activité Récente',
        noRecentActivity: 'Aucune activité récente',
        productAdded: 'Produit Ajouté',
        productUpdated: 'Produit Mis à Jour',
        newOrder: 'Nouvelle Commande',
        sampleBook: 'Titre de Livre Exemple',
        sampleNovel: 'Roman Exemple',
        confirmLogout: 'Êtes-vous sûr de vouloir vous déconnecter?',
        productManagement: 'Gestion des Produits',
        productTitle: 'Titre du Produit',
        author: 'Auteur',
        genre: 'Genre',
        price: 'Prix',
        description: 'Description',
        productImage: 'Image du Produit',
        productAvailable: 'Produit Disponible',
        cancel: 'Annuler',
        confirm: 'Confirmer',
        image: 'Image',
        title: 'Titre',
        status: 'Statut',
        actions: 'Actions',
        noProducts: 'Aucun produit trouvé',
        noProductsDesc: 'Commencez par ajouter votre premier produit à l\'inventaire',
        addFirstProduct: 'Ajouter le Premier Produit',
        clickToUpload: 'Cliquez pour télécharger une image',
        supportedFormats: 'Formats supportés: JPG, PNG, GIF',
        fiction: 'Fiction',
        nonFiction: 'Non-Fiction',
        textbook: 'Manuel Scolaire',
        novel: 'Roman',
        academic: 'Académique',
        children: 'Livres pour Enfants',
        biography: 'Biographie',
        history: 'Histoire',
        science: 'Science',
        other: 'Autre'
    }
};

// Get translation for admin panel
function getAdminTranslation(key) {
    const currentLang = getCurrentLanguage();
    return adminTranslations[currentLang] && adminTranslations[currentLang][key] 
        ? adminTranslations[currentLang][key] 
        : adminTranslations.en[key] || key;
}

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    // Update translations for admin elements
    if (typeof updateTranslations === 'function') {
        // Extend the existing translation function
        const originalUpdateTranslations = updateTranslations;
        updateTranslations = function() {
            originalUpdateTranslations();
            
            // Update admin-specific translations
            document.querySelectorAll('[data-translate]').forEach(element => {
                const key = element.getAttribute('data-translate');
                const translation = getAdminTranslation(key);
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
        };
    }
    
    // Initialize language switcher for admin
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setCurrentLanguage(lang);
            
            // Update active state
            langButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update translations
            if (typeof updateTranslations === 'function') {
                updateTranslations();
            }
        });
    });
});

// CSS animation for slideOutRight
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


// Load and display booking statistics
function loadBookingStats() {
    const stats = JSON.parse(localStorage.getItem('bookingStats') || '{}');
    
    document.getElementById('totalCustomers').textContent = stats.totalCustomers || 0;
    document.getElementById('totalRevenue').textContent = formatPrice(stats.totalRevenue || 0);
}

// Format price function
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
}

// Show admin profile modal
function showAdminProfile() {
    const modal = createModal('Admin Profile', `
        <div class="profile-info">
            <div class="profile-section">
                <h3><i class="fas fa-user"></i> Account Information</h3>
                <div class="info-row">
                    <label>Email:</label>
                    <span>${ADMIN_CREDENTIALS.email}</span>
                </div>
                <div class="info-row">
                    <label>Role:</label>
                    <span>Administrator</span>
                </div>
                <div class="info-row">
                    <label>Last Login:</label>
                    <span>${new Date().toLocaleString()}</span>
                </div>
            </div>
            
            <div class="profile-section">
                <h3><i class="fas fa-chart-bar"></i> Statistics Overview</h3>
                <div class="stats-summary">
                    <div class="stat-item">
                        <span class="stat-label">Total Products:</span>
                        <span class="stat-value" id="profileTotalProducts">0</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Total Orders:</span>
                        <span class="stat-value" id="profileTotalOrders">0</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Total Customers:</span>
                        <span class="stat-value" id="profileTotalCustomers">0</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Total Revenue:</span>
                        <span class="stat-value" id="profileTotalRevenue">0 FCFA</span>
                    </div>
                </div>
            </div>
        </div>
    `);
    
    // Update profile stats
    const stats = JSON.parse(localStorage.getItem('bookingStats') || '{}');
    const products = getProducts();
    const orders = getOrders();
    
    document.getElementById('profileTotalProducts').textContent = products.length;
    document.getElementById('profileTotalOrders').textContent = orders.length;
    document.getElementById('profileTotalCustomers').textContent = stats.totalCustomers || 0;
    document.getElementById('profileTotalRevenue').textContent = formatPrice(stats.totalRevenue || 0);
}

// Show change password modal
function showChangePassword() {
    const modal = createModal('Change Password', `
        <form id="changePasswordForm" onsubmit="handlePasswordChange(event)">
            <div class="form-group">
                <label class="form-label">Current Password *</label>
                <div class="form-input-group">
                    <i class="fas fa-lock form-icon"></i>
                    <input type="password" class="form-input" name="currentPassword" required>
                </div>
            </div>
            
            <div class="form-group">
                <label class="form-label">New Password *</label>
                <div class="form-input-group">
                    <i class="fas fa-key form-icon"></i>
                    <input type="password" class="form-input" name="newPassword" required minlength="6">
                </div>
            </div>
            
            <div class="form-group">
                <label class="form-label">Confirm New Password *</label>
                <div class="form-input-group">
                    <i class="fas fa-key form-icon"></i>
                    <input type="password" class="form-input" name="confirmPassword" required minlength="6">
                </div>
            </div>
            
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Change Password</button>
            </div>
        </form>
    `);
}

// Handle password change
function handlePasswordChange(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const currentPassword = formData.get('currentPassword');
    const newPassword = formData.get('newPassword');
    const confirmPassword = formData.get('confirmPassword');
    
    // Validate current password
    if (currentPassword !== ADMIN_CREDENTIALS.password) {
        showMessage('Current password is incorrect', 'error');
        return;
    }
    
    // Validate new password
    if (newPassword !== confirmPassword) {
        showMessage('New passwords do not match', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showMessage('New password must be at least 6 characters long', 'error');
        return;
    }
    
    // Update password (in real app, this would be sent to backend)
    ADMIN_CREDENTIALS.password = newPassword;
    
    showMessage('Password changed successfully!', 'success');
    closeModal();
}

// Create modal function
function createModal(title, content) {
    // Remove existing modal
    const existingModal = document.getElementById('adminModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.id = 'adminModal';
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2>${title}</h2>
                <button class="modal-close" onclick="closeModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    return modal;
}

// Close modal function
function closeModal() {
    const modal = document.getElementById('adminModal');
    if (modal) {
        modal.remove();
    }
}

// Enhanced dashboard stats loading
function loadDashboardStats() {
    const products = getProducts();
    const availableProducts = products.filter(p => p.available);
    const hiddenProducts = products.filter(p => !p.available);
    const orders = getOrders();
    const stats = JSON.parse(localStorage.getItem('bookingStats') || '{}');
    
    // Update stats
    document.getElementById('totalProducts').textContent = products.length;
    document.getElementById('availableProducts').textContent = availableProducts.length;
    document.getElementById('hiddenProducts').textContent = hiddenProducts.length;
    document.getElementById('totalOrders').textContent = orders.length;
    document.getElementById('totalCustomers').textContent = stats.totalCustomers || 0;
    document.getElementById('totalRevenue').textContent = formatPrice(stats.totalRevenue || 0);
}

// Get products function (placeholder)
function getProducts() {
    return JSON.parse(localStorage.getItem('products') || '[]');
}

// Get orders function
function getOrders() {
    return JSON.parse(localStorage.getItem('orders') || '[]');
}

