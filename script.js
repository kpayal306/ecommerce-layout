document.addEventListener('DOMContentLoaded', () => {

    // End-to-End Shopping Catalog Mock Data Array
    const catalogProducts = [
        { id: 1, title: "Minimalist Leather Chronograph", price: 120.00, category: "Accessories" },
        { id: 2, title: "Ergonomic Mechanical Keyboard", price: 85.50, category: "Electronics" },
        { id: 3, title: "Premium Waterproof Backpack", price: 65.00, category: "Travel" },
        { id: 4, title: "Wireless Noise-Cancelling Earbuds", price: 150.00, category: "Electronics" }
    ];

    // Client State Memory Tracker Data Layer
    let activeShoppingCart = [];
    let isUserAuthenticated = false;

    // View Components Referencing Nodes
    const catalogGrid = document.getElementById('catalog-grid');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const emptyCartMsg = document.getElementById('empty-cart-msg');
    const cartCounter = document.getElementById('cart-counter');
    const cartSubtotalText = document.getElementById('cart-subtotal');
    const cartDiscountText = document.getElementById('cart-discount');
    const cartTotalText = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const authLoginForm = document.getElementById('auth-login-form');
    const authStatusBtn = document.getElementById('auth-status-btn');

    // 1. Function to construct responsive catalog presentation modules dynamically
    function generateProductCatalog() {
        catalogGrid.innerHTML = '';
        
        catalogProducts.forEach((product) => {
            const cardColumn = document.createElement('div');
            cardColumn.className = 'col-sm-6 col-md-4 col-lg-3';
            
            cardColumn.innerHTML = `
                <div class="card h-100 catalog-card shadow-sm">
                    <div class="catalog-image-placeholder">
                        <i class="fas fa-box-open fs-1"></i>
                    </div>
                    <div class="card-body d-flex flex-column justify-content-between">
                        <div>
                            <span class="badge bg-secondary mb-2 small">${product.category}</span>
                            <h5 class="card-title fs-6 fw-bold text-dark mb-2">${product.title}</h5>
                            <p class="card-text text-primary fw-bold fs-5 mb-3">$${product.price.toFixed(2)}</p>
                        </div>
                        <button class="btn btn-dark btn-sm w-100 fw-bold py-2 add-to-cart-btn" data-id="${product.id}">
                            <i class="fas fa-cart-plus me-1"></i> Add to Cart
                        </button>
                    </div>
                </div>
            `;
            catalogGrid.appendChild(cardColumn);
        });

        attachCatalogClickListeners();
    }

    // 2. Client-side logic updating shopping cart arrays
    function attachCatalogClickListeners() {
        document.querySelectorAll('.add-to-cart-btn').forEach((button) => {
            button.addEventListener('click', () => {
                const productId = parseInt(button.getAttribute('data-id'));
                const targetedProduct = catalogProducts.find(p => p.id === productId);
                
                // Check if already items asset exists inside list boundary
                const catalogAssetMatch = activeShoppingCart.find(item => item.id === productId);
                
                if (catalogAssetMatch) {
                    catalogAssetMatch.quantity += 1;
                } else {
                    activeShoppingCart.push({ ...targetedProduct, quantity: 1 });
                }
                
                calculatePricingFlow();
            });
        });
    }

    // 3. Process calculations for pricing reductions and totals
    function calculatePricingFlow() {
        let subtotalAccumulator = 0;
        let piecesCounter = 0;

        if (activeShoppingCart.length === 0) {
            emptyCartMsg.style.display = 'block';
            cartItemsContainer.innerHTML = '';
            cartItemsContainer.appendChild(emptyCartMsg);
            checkoutBtn.disabled = true;
        } else {
            emptyCartMsg.style.display = 'none';
            cartItemsContainer.innerHTML = '';
            
            activeShoppingCart.forEach((item) => {
                subtotalAccumulator += (item.price * item.quantity);
                piecesCounter += item.quantity;

                const cartRow = document.createElement('div');
                cartRow.className = 'cart-item-row';
                cartRow.innerHTML = `
                    <div class="pe-2">
                        <h6 class="mb-0 fw-bold small text-dark">${item.title}</h6>
                        <small class="text-muted">$${item.price.toFixed(2)} x ${item.quantity}</small>
                    </div>
                    <button class="btn btn-sm text-danger remove-item-btn" data-id="${item.id}">
                        <i class="fas fa-times-circle"></i>
                    </button>
                `;
                cartItemsContainer.appendChild(cartRow);
            });
            checkoutBtn.disabled = false;
        }

        // Apply pricing discount rules displays (20% off deduction payload configuration)
        const discountFactor = subtotalAccumulator * 0.20;
        const totalPayableCost = subtotalAccumulator - discountFactor;

        // Sync visual data output metrics across viewports execution
        cartCounter.innerText = piecesCounter;
        cartSubtotalText.innerText = `$${subtotalAccumulator.toFixed(2)}`;
        cartDiscountText.innerText = `-$${discountFactor.toFixed(2)}`;
        cartTotalText.innerText = `$${totalPayableCost.toFixed(2)}`;

        attachCartRemovalListeners();
    }

    // 4. Cart item removals flow mechanism
    function attachCartRemovalListeners() {
        document.querySelectorAll('.remove-item-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const itemTargetId = parseInt(btn.getAttribute('data-id'));
                activeShoppingCart = activeShoppingCart.filter(item => item.id !== itemTargetId);
                calculatePricingFlow();
            });
        });
    }

    // 5. Client-Side User Authentication Inputs validation logic
    authLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!authLoginForm.checkValidity()) {
            e.stopPropagation();
            authLoginForm.classList.add('was-validated');
        } else {
            // Validation success behavior simulation
            isUserAuthenticated = true;
            authStatusBtn.className = "btn btn-success btn-sm fw-bold me-3";
            authStatusBtn.innerHTML = `<i class="fas fa-check-circle me-1"></i> Logged In`;
            
            // Clean modal view exit states
            const bootstrapModalReference = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
            bootstrapModalReference.hide();
            
            alert("Authentication token processed safely. Verification validated successfully!");
        }
    });

    // Checkout button execution routing action rule
    checkoutBtn.addEventListener('click', () => {
        if (!isUserAuthenticated) {
            alert("Security boundary rule blocked action. Please perform secure user authentication login access verification first!");
            const modalTrigger = new bootstrap.Modal(document.getElementById('loginModal'));
            modalTrigger.show();
        } else {
            alert("Order compilation request dispatched safely! Project execution state track maintained cleanly via Git.");
            activeShoppingCart = [];
            calculatePricingFlow();
        }
    });

    // Run execution stack initialization rules
    generateProductCatalog();
});