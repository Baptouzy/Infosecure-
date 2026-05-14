const PRODUCTS = {
    personal: {
        title: 'INFOSECURE+ Personal',
        price: 29.0,
        label: 'Particuliers',
        description: 'Protection antivirus temps réel',
    },
    'business-lite': {
        title: 'INFOSECURE+ Business Lite',
        price: 49.0,
        label: 'PME (5-50 postes)',
        description: 'Protection réseau centralisée',
    },
    enterprise: {
        title: 'INFOSECURE+ Enterprise',
        price: 0.0,
        label: 'Grandes entreprises',
        description: 'Devis sur demande',
    },
};

const STORAGE_KEY = 'infosecure_cart';

function loadCart() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Impossible de lire le panier depuis localStorage', error);
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function getCount(cart) {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function formatPrice(value) {
    return value.toLocaleString('fr-FR', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) {
        return;
    }

    toast.textContent = message;
    toast.classList.add('show');

    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function updateCartCount() {
    const cart = loadCart();
    const countNodes = document.querySelectorAll('#cart-count');
    const count = getCount(cart);
    countNodes.forEach((node) => {
        node.textContent = count === 0 ? '0 article' : `${count} article${count > 1 ? 's' : ''}`;
    });
}

function addToCart(productKey) {
    if (!PRODUCTS[productKey]) {
        console.warn('Produit inconnu :', productKey);
        showToast('Produit non trouvé.');
        return;
    }

    const cart = loadCart();
    const existingItem = cart.find((item) => item.key === productKey);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            key: productKey,
            quantity: 1,
            price: PRODUCTS[productKey].price,
        });
    }

    saveCart(cart);
    updateCartCount();
    showToast(`${PRODUCTS[productKey].title} ajouté au panier.`);
}

function renderCart() {
    const cart = loadCart();
    const cartContent = document.getElementById('cart-content');
    const subtotalNode = document.getElementById('subtotal');
    const taxNode = document.getElementById('tax');
    const totalNode = document.getElementById('total');
    const cartCount = document.getElementById('cart-count');

    if (!cartContent || !subtotalNode || !taxNode || !totalNode || !cartCount) {
        return;
    }

    cartContent.innerHTML = '';
    if (cart.length === 0) {
        cartContent.innerHTML = '<p>Aucun produit dans le panier pour le moment.</p>';
    } else {
        cart.forEach((item) => {
            const product = PRODUCTS[item.key] || {};
            const lineTotal = item.price * item.quantity;
            const card = document.createElement('div');
            card.className = 'cart-item';
            card.innerHTML = `
                <div class="cart-item__details">
                    <strong>${product.title || item.key}</strong>
                    <span>${product.label || ''}</span>
                    <span>${product.description || ''}</span>
                </div>
                <div class="cart-item__meta">
                    <span>${item.quantity} x ${item.price > 0 ? formatPrice(item.price) : 'Devis sur demande'}</span>
                    <strong>${item.price > 0 ? formatPrice(lineTotal) : 'Devis sur demande'}</strong>
                </div>
            `;
            cartContent.appendChild(card);
        });
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.2;
    const total = subtotal + tax;

    subtotalNode.textContent = formatPrice(subtotal);
    taxNode.textContent = formatPrice(tax);
    totalNode.textContent = formatPrice(total);
    cartCount.textContent = cart.length === 0 ? '0 article' : `${getCount(cart)} article${getCount(cart) > 1 ? 's' : ''}`;
}

function clearCart() {
    saveCart([]);
    renderCart();
    updateCartCount();
    showToast('Le panier a été vidé.');
}

function initAddCartButtons() {
    document.querySelectorAll('.btn--add-cart').forEach((button) => {
        button.addEventListener('click', () => {
            const productKey = button.dataset.product;
            addToCart(productKey);
        });
    });
}

function initClearCartButton() {
    const clearButton = document.getElementById('clear-cart');
    if (!clearButton) {
        return;
    }
    clearButton.addEventListener('click', (event) => {
        event.preventDefault();
        clearCart();
    });
}

function init() {
    updateCartCount();
    initAddCartButtons();
    initClearCartButton();
    renderCart();
}

document.addEventListener('DOMContentLoaded', init);
