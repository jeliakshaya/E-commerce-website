
const products = [
    {
        id: 1,
        name: "Wireless Headphone",
        price: 2500
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 4000
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        price: 1800
    },
    {
        id: 4,
        name: "Laptop Bag",
        price: 1200
    }
];


let cart = [];

// Add Product
function addCart(name, price) {

    const product = cart.find(item => item.name === name);

    if (product) {
        product.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}


function displayCart() {

    const cartList = document.getElementById("cartList");
    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartList.innerHTML += `
        <li>
            <strong>${item.name}</strong><br>
            ₹${item.price} × ${item.quantity}

            <button onclick="increaseQty(${index})">+</button>

            <button onclick="decreaseQty(${index})">-</button>

            <button onclick="removeItem(${index})">
            Remove
            </button>
        </li>
        `;
    });

    document.getElementById("total").innerText = total;
}


function increaseQty(index) {
    cart[index].quantity++;
    displayCart();
}


function decreaseQty(index) {

    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    displayCart();
}


function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}


function clearCart() {

    cart = [];

    displayCart();

    alert("Cart Cleared Successfully!");
}


const search = document.getElementById("search");

search.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const title = card.querySelector("h3").innerText.toLowerCase();

        if (title.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


function sortLowToHigh() {

    products.sort((a, b) => a.price - b.price);

    console.log(products);

}


function sortHighToLow() {

    products.sort((a, b) => b.price - a.price);

    console.log(products);

}


function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    alert("Order Placed Successfully!");

    cart = [];

    displayCart();

}


window.onload = function () {

    console.log("Welcome to ShopEasy!");

};