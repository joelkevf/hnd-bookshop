// Product Management JavaScript

let currentEditingProduct = null;

// Load and display products
function loadProducts() {
    const products = getProducts();
    displayProducts(products);
}

// Display products in table
function displayProducts(products) {
    const tbody = document.getElementById('productsTableBody');
    const noProductsMessage = document.getElementById('noProductsMessage');
    
    if (products.length === 0) {
        tbody.innerHTML = '';
        noProductsMessage.style.display = 'block';
        return;
    }
    
    noProductsMessage.style.display = 'none';
    
    tbody.innerHTML = products.map(product => `
        <tr>
            <td data-label="Image">
                <img src="${product.image}" alt="${product.title}" class="product-image" 
                     onerror="this.src='data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 250\"><rect width=\"200\" height=\"250\" fill=\"%23e0e0e0\"/><text x=\"100\" y=\"130\" text-anchor=\"middle\" fill=\"%23666\" font-size=\"20\">📚</text></svg>'">
            </td>
            <td data-label="Title">
                <div class="product-title">${product.title}</div>
                <div class="product-author">${product.author}</div>
            </td>
            <td data-label="Author">${product.author}</td>
            <td data-label="Genre">${getGenreTranslation(product.genre)}</td>
            <td data-label="Price" class="product-price">${formatPrice(product.price)}</td>
            <td data-label="Status">
                <span class="status-badge ${product.available ? 'status-available' : 'status-hidden'}">
                    ${product.available ? getAdminTranslation('available') || 'Available' : getAdminTranslation('hidden') || 'Hidden'}
                </span>
            </td>
            <td data-label="Actions">
                <div class="action-buttons">
                    <button class="btn btn-sm btn-primary" onclick="editProduct(${product.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm ${product.available ? 'btn-warning' : 'btn-secondary'}" 
                            onclick="toggleProductVisibility(${product.id})" 
                            title="${product.available ? 'Hide' : 'Show'}">
                        <i class="fas ${product.available ? 'fa-eye-slash' : 'fa-eye'}"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProduct(${product.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Show add product form
function showAddProductForm() {
    currentEditingProduct = null;
    document.getElementById('modalTitle').textContent = getAdminTranslation('addProduct') || 'Add Product';
    document.getElementById('submitBtnText').textContent = getAdminTranslation('addProduct') || 'Add Product';
    
    // Reset form
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('imagePreview').innerHTML = '';
    
    // Show modal
    document.getElementById('productModal').classList.add('show');
}

// Edit product
function editProduct(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        showMessage('Product not found!', 'error');
        return;
    }
    
    currentEditingProduct = product;
    
    // Update modal title
    document.getElementById('modalTitle').textContent = getAdminTranslation('editProduct') || 'Edit Product';
    document.getElementById('submitBtnText').textContent = getAdminTranslation('updateProduct') || 'Update Product';
    
    // Fill form with product data
    document.getElementById('productId').value = product.id;
    document.getElementById('productTitle').value = product.title;
    document.getElementById('productAuthor').value = product.author;
    document.getElementById('productGenre').value = product.genre;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productDescription').value = product.description || '';
    document.getElementById('productAvailable').checked = product.available;
    
    // Show image preview if exists
    if (product.image) {
        document.getElementById('imagePreview').innerHTML = `
            <img src="${product.image}" alt="Preview" style="max-width: 200px; max-height: 200px; border-radius: 10px;">
        `;
    }
    
    // Show modal
    document.getElementById('productModal').classList.add('show');
}

// Handle product form submission
function handleProductSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const productData = {
        title: formData.get('title').trim(),
        author: formData.get('author').trim(),
        genre: formData.get('genre'),
        price: parseInt(formData.get('price')),
        description: formData.get('description').trim(),
        available: formData.get('available') === 'on'
    };
    
    // Validation
    if (!productData.title || !productData.author || !productData.price) {
        showMessage('Please fill in all required fields!', 'error');
        return;
    }
    
    if (productData.price < 0) {
        showMessage('Price must be a positive number!', 'error');
        return;
    }
    
    const products = getProducts();
    
    if (currentEditingProduct) {
        // Update existing product
        const index = products.findIndex(p => p.id === currentEditingProduct.id);
        if (index !== -1) {
            products[index] = {
                ...products[index],
                ...productData,
                dateModified: new Date().toISOString()
            };
            
            // Handle image update
            const imageFile = formData.get('image');
            if (imageFile && imageFile.size > 0) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    products[index].image = e.target.result;
                    saveProducts(products);
                    loadProducts();
                    closeProductModal();
                    showMessage('Product updated successfully!', 'success');
                    addActivity('fa-edit text-warning', 'Product Updated', productData.title);
                };
                reader.readAsDataURL(imageFile);
                return;
            } else {
                saveProducts(products);
                loadProducts();
                closeProductModal();
                showMessage('Product updated successfully!', 'success');
                addActivity('fa-edit text-warning', 'Product Updated', productData.title);
            }
        }
    } else {
        // Add new product
        const newProduct = {
            id: Date.now(),
            ...productData,
            image: 'images/img/logo/bookshop.jpg',
            dateAdded: new Date().toISOString()
        };
        
        // Handle image upload
        const imageFile = formData.get('image');
        if (imageFile && imageFile.size > 0) {
            const reader = new FileReader();
            reader.onload = function(e) {
                newProduct.image = e.target.result;
                products.push(newProduct);
                saveProducts(products);
                loadProducts();
                closeProductModal();
                showMessage('Product added successfully!', 'success');
                addActivity('fa-plus text-success', 'Product Added', productData.title);
            };
            reader.readAsDataURL(imageFile);
            return;
        } else {
            products.push(newProduct);
            saveProducts(products);
            loadProducts();
            closeProductModal();
            showMessage('Product added successfully!', 'success');
            addActivity('fa-plus text-success', 'Product Added', productData.title);
        }
    }
}

// Toggle product visibility
function toggleProductVisibility(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        showMessage('Product not found!', 'error');
        return;
    }
    
    const action = product.available ? 'hide' : 'show';
    const confirmMessage = product.available 
        ? `Are you sure you want to hide "${product.title}"?`
        : `Are you sure you want to show "${product.title}"?`;
    
    showConfirmModal(
        'Confirm Action',
        confirmMessage,
        () => {
            product.available = !product.available;
            product.dateModified = new Date().toISOString();
            
            saveProducts(products);
            loadProducts();
            
            const actionText = product.available ? 'shown' : 'hidden';
            showMessage(`Product ${actionText} successfully!`, 'success');
            addActivity(
                product.available ? 'fa-eye text-success' : 'fa-eye-slash text-warning',
                `Product ${actionText.charAt(0).toUpperCase() + actionText.slice(1)}`,
                product.title
            );
        }
    );
}

// Delete product
function deleteProduct(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        showMessage('Product not found!', 'error');
        return;
    }
    
    showConfirmModal(
        'Confirm Deletion',
        `Are you sure you want to delete "${product.title}"? This action cannot be undone.`,
        () => {
            const updatedProducts = products.filter(p => p.id !== productId);
            saveProducts(updatedProducts);
            loadProducts();
            showMessage('Product deleted successfully!', 'success');
            addActivity('fa-trash text-danger', 'Product Deleted', product.title);
        }
    );
}

// Filter products
function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const genreFilter = document.getElementById('genreFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    const products = getProducts();
    
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm) ||
                            product.author.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm);
        
        const matchesGenre = !genreFilter || product.genre === genreFilter;
        
        const matchesStatus = !statusFilter || 
                            (statusFilter === 'available' && product.available) ||
                            (statusFilter === 'hidden' && !product.available);
        
        return matchesSearch && matchesGenre && matchesStatus;
    });
    
    displayProducts(filteredProducts);
}

// Preview image before upload
function previewImage(input) {
    const preview = document.getElementById('imagePreview');
    
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            preview.innerHTML = `
                <img src="${e.target.result}" alt="Preview" style="max-width: 200px; max-height: 200px; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
            `;
        };
        
        reader.readAsDataURL(input.files[0]);
    }
}

// Close product modal
function closeProductModal() {
    document.getElementById('productModal').classList.remove('show');
    currentEditingProduct = null;
}

// Show confirmation modal
function showConfirmModal(title, message, onConfirm) {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    
    const confirmBtn = document.getElementById('confirmBtn');
    
    // Remove existing event listeners
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    
    // Add new event listener
    newConfirmBtn.addEventListener('click', function() {
        onConfirm();
        closeConfirmModal();
    });
    
    document.getElementById('confirmModal').classList.add('show');
}

// Close confirmation modal
function closeConfirmModal() {
    document.getElementById('confirmModal').classList.remove('show');
}

// Get genre translation
function getGenreTranslation(genre) {
    const translations = {
        fiction: getAdminTranslation('fiction') || 'Fiction',
        'non-fiction': getAdminTranslation('nonFiction') || 'Non-Fiction',
        textbook: getAdminTranslation('textbook') || 'Textbook',
        novel: getAdminTranslation('novel') || 'Novel',
        academic: getAdminTranslation('academic') || 'Academic',
        children: getAdminTranslation('children') || 'Children\'s Books',
        biography: getAdminTranslation('biography') || 'Biography',
        history: getAdminTranslation('history') || 'History',
        science: getAdminTranslation('science') || 'Science',
        other: getAdminTranslation('other') || 'Other'
    };
    
    return translations[genre] || genre;
}

// Close modals when clicking outside
document.addEventListener('click', function(event) {
    const productModal = document.getElementById('productModal');
    const confirmModal = document.getElementById('confirmModal');
    
    if (event.target === productModal) {
        closeProductModal();
    }
    
    if (event.target === confirmModal) {
        closeConfirmModal();
    }
});

// Close modals with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeProductModal();
        closeConfirmModal();
    }
});

// Initialize product management
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for filter inputs
    document.getElementById('searchInput').addEventListener('input', filterProducts);
    document.getElementById('genreFilter').addEventListener('change', filterProducts);
    document.getElementById('statusFilter').addEventListener('change', filterProducts);
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        // Ctrl/Cmd + N to add new product
        if ((event.ctrlKey || event.metaKey) && event.key === 'n') {
            event.preventDefault();
            showAddProductForm();
        }
    });
});

