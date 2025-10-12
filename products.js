
const products = [
    { id: 1, name: "Paracetamol", price: 35, description: "Pain reliever and fever reducer.", image: "https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg?auto=compress&w=200" },
    { id: 2, name: "Amoxicillin", price: 120, description: "Antibiotic for bacterial infections.", image: "https://images.pexels.com/photos/208512/pexels-photo-208512.jpeg?auto=compress&w=200" },
    { id: 3, name: "Vitamin C", price: 60, description: "Immune system booster.", image: "https://images.pexels.com/photos/3683077/pexels-photo-3683077.jpeg?auto=compress&w=200" },
    { id: 4, name: "Ibuprofen", price: 50, description: "Nonsteroidal anti-inflammatory drug.", image: "https://images.pexels.com/photos/3683078/pexels-photo-3683078.jpeg?auto=compress&w=200" },
    { id: 5, name: "Aspirin", price: 40, description: "Pain reliever and anti-inflammatory.", image: "https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg?auto=compress&w=200" },
    { id: 6, name: "Metformin", price: 150, description: "Used to treat type 2 diabetes.", image: "https://images.pexels.com/photos/593451/pexels-photo-593451.jpeg?auto=compress&w=200" },
    { id: 7, name: "Atorvastatin", price: 200, description: "Used to lower cholesterol.", image: "https://images.pexels.com/photos/161688/pexels-photo-161688.jpeg?auto=compress&w=200" },
    { id: 8, name: "Omeprazole", price: 90, description: "Used to treat acid reflux.", image: "https://images.pexels.com/photos/161688/pexels-photo-161688.jpeg?auto=compress&w=200" },
    { id: 9, name: "Lisinopril", price: 110, description: "Used to treat high blood pressure.", image: "https://images.pexels.com/photos/161688/pexels-photo-161688.jpeg?auto=compress&w=200" },
    { id: 10, name: "Amlodipine", price: 115, description: "Used to treat high blood pressure and angina.", image: "https://images.pexels.com/photos/161688/pexels-photo-161688.jpeg?auto=compress&w=200" },
    { id: 11, name: "Simvastatin", price: 180, description: "Used to lower cholesterol.", image: "https://images.pexels.com/photos/161688/pexels-photo-161688.jpeg?auto=compress&w=200" }
];

function renderProducts() {
    const list = document.getElementById('product-list');
    list.innerHTML = `
        <style>
            .product-grid { display: flex; flex-wrap: wrap; gap: 2em; justify-content: center; }
            .product-card {
                background: #fff;
                border-radius: 12px;
                box-shadow: 0 4px 16px rgba(42,122,226,0.10), 0 1.5px 6px rgba(0,0,0,0.07);
                padding: 1.5em;
                width: 260px;
                text-align: center;
                transition: transform 0.2s, box-shadow 0.2s;
                margin-bottom: 1em;
            }
            .product-card:hover {
                transform: translateY(-6px) scale(1.03);
                box-shadow: 0 8px 24px rgba(42,122,226,0.18), 0 3px 12px rgba(0,0,0,0.10);
            }
            .product-card img {
                border-radius: 8px;
                margin-bottom: 1em;
                width: 120px;
                height: 120px;
                object-fit: cover;
                background: #f0f0f0;
            }
            .product-card h3 { color: #2a7ae2; margin: 0.5em 0 0.2em; }
            .product-card p { margin: 0.2em 0; }
            .add-btn {
                background: linear-gradient(90deg, #2a7ae2 60%, #4fc3f7 100%);
                color: #fff;
                border: none;
                border-radius: 6px;
                padding: 0.7em 1.5em;
                font-size: 1em;
                margin-top: 1em;
                cursor: pointer;
                box-shadow: 0 2px 8px rgba(42,122,226,0.10);
                transition: background 0.2s, transform 0.2s;
            }
            .add-btn:hover {
                background: linear-gradient(90deg, #1565c0 60%, #29b6f6 100%);
                transform: scale(1.06);
            }
        </style>
        <div class="product-grid">
            ${products.map(product => `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}" />
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <p style="font-weight:bold; color:#1565c0;">Birr ${product.price}</p>
                    <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            `).join('')}
        </div>
    `;
}

function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const product = products.find(p => p.id === productId);
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    showToast(`${product.name} added to cart!`);
}

function showToast(message) {
    let toast = document.createElement('div');
    toast.textContent = message;
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.background = '#2a7ae2';
    toast.style.color = '#fff';
    toast.style.padding = '1em 2em';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = '0 2px 8px rgba(42,122,226,0.18)';
    toast.style.fontSize = '1.1em';
    toast.style.zIndex = 9999;
    document.body.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 1800);
}

renderProducts();