// =========================
// PRODUCT DATA
// =========================
const products = [
    { id: 1, name: "GMT 'Rootbeer'", price: 1218000.00, category: "Mens", image: "https://placehold.co/300x300/1f2937/dcb059?text=Rootbeer" },
    { id: 2, name: "Submariner 'Sprite'", price: 1159000.00, category: "Mens", image: "https://placehold.co/300x300/1f2937/dcb059?text=Sprite" },
    { id: 3, name: "Datejust 41mm", price: 880000.00, category: "Unisex", image: "https://placehold.co/300x300/1f2937/dcb059?text=Datejust" },
    { id: 4, name: "Explorer II", price: 529000.00, category: "Mens", image: "https://placehold.co/300x300/1f2937/dcb059?text=Explorer" },
    { id: 5, name: "Daytona Chrono", price: 1614063.00, category: "Mens", image: "https://placehold.co/300x300/1f2937/dcb059?text=Daytona" },
    { id: 6, name: "Oyster Perpetual 36", price: 2013480.00, category: "Unisex", image: "https://placehold.co/300x300/1f2937/dcb059?text=Oyster" },
    { id: 7, name: "Lady-Datejust 28", price: 875180.00, category: "Ladies", image: "https://placehold.co/300x300/1f2937/dcb059?text=Lady-DJ" },
];

const CART_KEY = "gentry_cart";

// =========================
// CART STORAGE FUNCTIONS
// =========================
function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function updateCartCounter() {
    const count = getCart().reduce((t, i) => t + i.quantity, 0);
    const badge = document.getElementById("cart-count");
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? "inline-flex" : "none";
    }
}

// =========================
// ADD TO CART
// =========================
function addToCart(id) {
    const cart = getCart();
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }

    saveCart(cart);
    updateCartCounter();
    window.location.href = "cart.html";  // redirect to cart
}

// =========================
// RENDER PRODUCTS (index.html)
// =========================
function renderProducts() {
    const grid = document.getElementById("product-grid");
    if (!grid) return;

    grid.innerHTML = "";

    products.forEach(product => {
        grid.innerHTML += `
        <div class="p-4 bg-white shadow rounded-lg">
            <img src="${product.image}" class="w-full h-48 object-cover rounded mb-2">
            <h3 class="font-semibold">${product.name}</h3>
            <p class="text-gray-500">${product.category}</p>
            <p class="text-lg font-bold mt-2">₱${product.price.toLocaleString()}</p>
            <button 
                class="add-to-cart-btn bg-yellow-600 text-white w-full mt-3 py-2 rounded"
                data-id="${product.id}">
                Add to Cart
            </button>
        </div>
        `;
    });
}

// =========================
// RENDER CART (cart.html)
// =========================
function renderCart() {
    const container = document.getElementById("cart-items");
    if (!container) return;

    const cart = getCart();
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = `<p class="text-gray-600">Your cart is empty.</p>`;
        document.getElementById("cart-total").textContent = "0.00";
        return;
    }

    container.innerHTML = "";

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        container.innerHTML += `
        <div class="flex justify-between p-4 bg-white shadow rounded mb-3">
            <div>
                <h3 class="font-semibold">${item.name}</h3>
                <p>₱${item.price.toLocaleString()}</p>
            </div>

            <div class="flex items-center gap-2">
                <button class="qty-change px-3 py-1 bg-gray-300 rounded" data-id="${item.id}" data-action="minus">-</button>
                <span>${item.quantity}</span>
                <button class="qty-change px-3 py-1 bg-gray-300 rounded" data-id="${item.id}" data-action="plus">+</button>
            </div>

            <div class="text-right">
                <p class="font-bold">₱${subtotal.toLocaleString()}</p>
                <button class="remove-item text-red-500 text-sm mt-2" data-id="${item.id}">Remove</button>
            </div>
        </div>
        `;
    });

    document.getElementById("cart-total").textContent = total.toLocaleString();
}

// =========================
// CART BUTTON ACTIONS
// =========================
document.addEventListener("click", e => {
    // Add to Cart
    if (e.target.classList.contains("add-to-cart-btn")) {
        addToCart(parseInt(e.target.dataset.id));
    }

    // Quantity Change
    if (e.target.classList.contains("qty-change")) {
        const id = parseInt(e.target.dataset.id);
        const action = e.target.dataset.action;
        let cart = getCart();

        const item = cart.find(i => i.id === id);
        if (!item) return;

        if (action === "plus") item.quantity++;
        if (action === "minus") {
            item.quantity--;
            if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
        }

        saveCart(cart);
        renderCart();
        updateCartCounter();
    }

    // Remove item
    if (e.target.classList.contains("remove-item")) {
        const id = parseInt(e.target.dataset.id);
        saveCart(getCart().filter(i => i.id !== id));
        renderCart();
        updateCartCounter();
    }
});

// =========================
// INIT
// =========================
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderCart();
    updateCartCounter();
});
