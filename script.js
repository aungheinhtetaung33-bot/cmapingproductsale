// Shared page scripts

document.addEventListener('DOMContentLoaded', () => {
    initResponsiveNav();
    if (document.getElementById('cartList')) {
        displayCart();
    }
});

function initResponsiveNav() {
    const header = document.querySelector('header');
    if (!header) return;
    const nav = header.querySelector('nav');
    const toggle = header.querySelector('.nav-toggle');
    if (!nav || !toggle) return;
    toggle.addEventListener('click', () => nav.classList.toggle('show'));
}

function ShopNow() {
    window.location.href = 'products.html';
}

function addToCart(name, price = 0) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price: Number(price), quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} added to cart!`);
}

function filterProducts(event, category) {
    const cards = document.querySelectorAll('.card[data-category]');
    cards.forEach(card => {
        const cat = card.dataset.category || 'all';
        card.style.display = category === 'all' || cat === category ? 'block' : 'none';
    });

    document.querySelectorAll('.buttons button').forEach(btn => btn.classList.remove('active-btn'));
    if (event && event.target) {
        event.target.classList.add('active-btn');
    }

    const countText = document.querySelector('.ShowingProducts h5');
    if (countText) {
        const visible = Array.from(cards).filter(card => card.style.display !== 'none').length;
        countText.textContent = `Showing ${visible} products`;
    }
}

function login(event) {
    event.preventDefault();
    const form = event.target;
    const email = form.querySelector('input[type="email"]').value.trim();
    const password = form.querySelector('input[type="password"]').value.trim();
    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }
    alert('Login successful!');
}

function register(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const passwords = form.querySelectorAll('input[type="password"]');
    const password = passwords[0]?.value.trim() || '';
    const confirm = passwords[1]?.value.trim() || '';

    if (!name || !email || !password || !confirm) {
        alert('Please fill all fields');
        return;
    }
    if (password !== confirm) {
        alert('Passwords do not match');
        return;
    }
    alert('Registration successful!');
    form.reset();
}

function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartList = document.getElementById('cartList');
    const emptyMessage = document.getElementById('emptyCartMessage');
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (!cartList) return;

    cartList.innerHTML = '';
    if (cart.length === 0) {
        if (emptyMessage) emptyMessage.style.display = 'block';
        if (checkoutBtn) checkoutBtn.disabled = true;
        updateSummary();
        return;
    }

    if (emptyMessage) emptyMessage.style.display = 'none';
    if (checkoutBtn) checkoutBtn.disabled = false;

    cart.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'cart-item';
        card.innerHTML = `
            <div class="item-details">
                <h3>${item.name}</h3>
                <p>Price: $${item.price.toFixed(2)}</p>
                <div class="quantity">
                    <button type="button" onclick="changeQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button type="button" onclick="changeQuantity(${index}, 1)">+</button>
                </div>
            </div>
            <div class="item-right">
                <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" type="button" onclick="removeItem(${index})">Remove</button>
            </div>
        `;
        cartList.appendChild(card);
    });

    updateSummary();
}

function changeQuantity(index, delta) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!cart[index]) return;
    cart[index].quantity += delta;
    if (cart[index].quantity < 1) {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

function removeItem(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (!cart[index]) return;
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

function checkout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Your cart is empty.');
        return;
    }
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = 10.0;
    const total = subtotal + shipping;
    localStorage.removeItem('cart');
    displayCart();
    alert(`Checkout complete. Total: $${total.toFixed(2)}. Thank you!`);
}

function updateSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = cart.length ? 10.0 : 0.0;
    const total = subtotal + shipping;
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const totalElement = document.getElementById('total');
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingElement) shippingElement.textContent = `$${shipping.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
}