
const foodItems = [
    { id: "1", name: "Veg Fried Rice", price: 80 },
    { id: "2", name: "Chicken Biryani", price: 150 },
    { id: "3", name: "Masala Dosa", price: 60 },
    { id: "4", name: "Sandwich", price: 50 },
    { id: "5", name: "Fresh Juice", price: 40 },
    { id: "6", name: "Noodles", price: 70 }
];
let cart = [];
let orderCount = 0;
function showCanteenName() {
    let canteenName = "RGUKT Campus Canteen";
    console.log("Welcome to " + canteenName);
}
showCanteenName();
function addToCart(foodId) {
    const selectedFood = foodItems.find(
        item => item.id === foodId
    );
    if (!selectedFood) return;
    const existingItem = cart.find(
        item => item.id === foodId
    );
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedFood,
            quantity: 1
        });
    }
    document.getElementById("orderOutput6").textContent =
        selectedFood.name + " added to cart!";
    displayCart();
}
function displayCart() {
    const cartItems = document.getElementById("cartItems6");
    cartItems.innerHTML = "";
    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
        calculateBill();
        return;
    }

    cart.forEach(function (item) {

        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";

        const itemText = document.createElement("p");

        itemText.textContent =
            item.name + " - ₹" + item.price +
            " × " + item.quantity +
            " = ₹" + (item.price * item.quantity);
        const minusButton = document.createElement("button");
        minusButton.textContent = "−";
        minusButton.addEventListener("click", function () {
            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(
                    food => food.id !== item.id
                );
            }

            displayCart();
        });
        const plusButton = document.createElement("button");
        plusButton.textContent = "+";

        plusButton.addEventListener("click", function () {
            item.quantity++;
            displayCart();
        });
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", function () {
            cart = cart.filter(
                food => food.id !== item.id
            );

            displayCart();
        });

        itemDiv.appendChild(itemText);
        itemDiv.appendChild(minusButton);
        itemDiv.appendChild(plusButton);
        itemDiv.appendChild(removeButton);

        cartItems.appendChild(itemDiv);
    });
    const clearButton = document.createElement("button");
    clearButton.textContent = "Clear Entire Cart";

    clearButton.addEventListener("click", function () {

        if (confirm("Do you want to clear the entire cart?")) {
            cart = [];
            displayCart();
        }
    });
    cartItems.appendChild(clearButton);

    calculateBill();
}
function calculateBill() {
    let subtotal = 0;
    cart.forEach(function (item) {
        subtotal += item.price * item.quantity;
    });
    const gst = subtotal * 0.05;
    const discount = subtotal * 0.10;
    const total = subtotal + gst - discount;
    document.getElementById("subtotal6").textContent =
        "Subtotal: ₹" + subtotal.toFixed(2);
    document.getElementById("gst6").textContent =
        "GST (5%): ₹" + gst.toFixed(2);
    document.getElementById("discount6").textContent =
        "Discount (10%): ₹" + discount.toFixed(2);
    document.getElementById("total6").textContent =
        "Final Total: ₹" + total.toFixed(2);
}
const foodSearch = document.getElementById("foodSearch6");
foodSearch.addEventListener("input", function () {
    const searchText = this.value.toLowerCase().trim();

    document.querySelectorAll(".menu-card").forEach(function (card) {

        const foodName = card.querySelector("h4")
            .textContent.toLowerCase();

        card.style.display =
            foodName.includes(searchText) ? "" : "none";
    });

});
document.getElementById("menuContainer6")
    .addEventListener("click", function (event) {
        if (event.target.classList.contains("addToCart6")) {
            const foodId = event.target.dataset.id;
            addToCart(foodId);
        }
    });
const aboutButton = document.getElementById("aboutButton");
if (aboutButton) {
    aboutButton.addEventListener("click", function () {

        alert(
            "Welcome to RGUKT Campus Canteen!\n\n" +
            "We provide delicious food at affordable prices."
        );

    });
}
window.addEventListener("load", function () {
    alert("Welcome to RGUKT Campus Canteen!");

});
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 100) {
        header.style.borderBottom = "3px solid #ffcc99";
    } else {
        header.style.borderBottom = "none";
    }

});
const placeOrderButton =
    document.getElementById("placeOrder6");
placeOrderButton.addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add food items.");
        return;
    }
    const subtotal = cart.reduce(function (sum, item) {
        return sum + item.price * item.quantity;
    }, 0);
    const total = subtotal * 0.95;
    const confirmOrder = confirm(
        "Do you want to confirm your order?\n\n" +
        "Total Amount: ₹" + total.toFixed(2)
    );
    if (confirmOrder) {
        orderCount++;
        const orderId = "RGUKT-" + orderCount;
        alert(
            "Order placed successfully!\n\n" +
            "Order ID: " + orderId
        );
        document.getElementById("orderOutput6").textContent =
            "Your order " + orderId + " has been placed successfully!";
        cart = [];
        displayCart();

    } else {

        document.getElementById("orderOutput6").textContent =
            "Order cancelled. Your cart is still available.";
    }
});
displayCart();
const typewriter = new Typewriter("#welcome-text", {
    loop: true,
    delay: 75,
    deleteSpeed: 40
});
typewriter
    .typeString("Delicious Food, Happy Campus!")
    .pauseFor(1500)
    .deleteAll()
    .start();
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});
if (typeof particlesJS !== "undefined") {

    particlesJS("particles-js", {

        particles: {
            number: {
                value: 40,
                density: {
                    enable: true,
                    value_area: 800
                }
            },

            color: {
                value: "#159b8c"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.5
            },

            size: {
                value: 4,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 150,
                color: "#159b8c",
                opacity: 0.3,
                width: 1
            },

            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out"
            }
        },

        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: false
                },
                onclick: {
                    enable: false
                },
                resize: true
            }
        },

        retina_detect: true
    });
}