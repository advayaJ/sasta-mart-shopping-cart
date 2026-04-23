const API = "https://fakestoreapi.com/products";

/* ================================
   CART INITIALIZATION (BUG FIX)
================================ */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Remove invalid / undefined items
cart = cart.filter(item => item && item.title && item.price);
localStorage.setItem("cart", JSON.stringify(cart));

/* ================================
   CART COUNTER
================================ */
function updateCartCount() {
    document.querySelectorAll("#cartCount").forEach(el => {
        el.textContent = cart.length;
    });
}
updateCartCount();

/* ================================
   PRODUCTS PAGE
================================ */
const productsDiv = document.getElementById("products");

if (productsDiv) {
    fetch(API)
        .then(res => res.json())
        .then(data => {
            data.forEach(p => {
                const card = document.createElement("div");
                card.className = "product-card";
                card.innerHTML = `
                    <img src="${p.image}">
                    <h4>${p.title}</h4>
                    <p>₹${p.price}</p>
                    <button onclick="addToCart(${p.id}, '${p.title.replace(/'/g, "")}', ${p.price})">
                        Add to Cart
                    </button>
                `;
                productsDiv.appendChild(card);
            });
        });
}

/* ================================
   ADD TO CART (VALIDATED)
================================ */
function addToCart(id, title, price) {
    if (!title || !price) return;

    cart.push({ id, title, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showPopup();
}

/* ================================
   POPUP
================================ */
function showPopup() {
    const popup = document.getElementById("popup");
    popup.classList.add("show");
    setTimeout(() => popup.classList.remove("show"), 1500);
}

/* ================================
   CART PAGE (REMOVE FEATURE)
================================ */
const cartContainer = document.getElementById("cartContainer");

if (cartContainer) {
    renderCart();
}

function renderCart() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `<div class="empty-cart">No product added</div>`;
        updateCartCount();
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartContainer.innerHTML += `
            <div class="cart-item">
                <span>${item.title}</span>
                <span>₹${item.price}</span>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });

    const discount = total > 1000 ? total * 0.1 : 10;
    const finalAmount = total - discount;

    cartContainer.innerHTML += `
        <h3>Total: ₹${finalAmount.toFixed(2)}</h3>
        <p>Discount: ₹${discount.toFixed(2)}</p>
    `;
}

/* ================================
   REMOVE FROM CART
================================ */
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCartCount();
}
