// Product Array
const products = [
    { id: 1, name: "Aloe Vera Gel", price: 199, image: "image/alevera.jpg" },
    { id: 2, name: "Herbal Face Wash", price: 249, image: "image/Herbal.jpg" },
    { id: 3, name: "Natural Hair Oil", price: 299, image: "image/Hair Oil.jpg" }
];

// Cart Array
let cart = [];

// Select Elements
const container = document.getElementById("product-container");
const cartBody = document.getElementById("cart-body");
const grandTotalElement = document.getElementById("grand-total");

// Display Products
products.forEach(product => {
    container.innerHTML += `
        <div class="product-card">
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p class="price">₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;
});

// Add To Cart Function
function addToCart(id) {

    const selectedProduct = products.find(p => p.id === id);

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({ ...selectedProduct, quantity: 1 });
    }

    updateCart();
}

// Update Cart UI
function updateCart() {

    cartBody.innerHTML = "";
    let grandTotal = 0;

    cart.forEach(item => {

        let total = item.price * item.quantity;
        grandTotal += total;

        cartBody.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
                <td>
                    <button onclick="decreaseQty(${item.id})">➖</button>
                    ${item.quantity}
                    <button onclick="increaseQty(${item.id})">➕</button>
                </td>
                <td>₹${total}</td>
                <td>
                    <button onclick="removeItem(${item.id})">❌</button>
                </td>
            </tr>
        `;
    });

    grandTotalElement.innerText = "Grand Total: ₹" + grandTotal;
}

// Increase Quantity
function increaseQty(id) {
    const item = cart.find(i => i.id === id);
    item.quantity += 1;
    updateCart();
}

// Decrease Quantity
function decreaseQty(id) {
    const item = cart.find(i => i.id === id);
    if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        removeItem(id);
    }
    updateCart();
}

// Remove Item
function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    updateCart();
}