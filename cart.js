function renderCart() {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const list = document.getElementById('cart-list');
    if (cart.length === 0) {
        list.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }
    let total = 0;
    list.innerHTML = cart.map((item, idx) => {
        total += item.price;
        return `<div class="cart-item">
            <h4>${item.name}</h4>
            <p>Price: $${item.price.toFixed(2)}</p>
            <button onclick="removeFromCart(${idx})">Remove</button>
        </div>`;
    }).join('') + `<h3>Total: $${total.toFixed(2)}</h3>`;
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

function checkout() {
    alert('Checkout functionality coming soon!');
}

renderCart();