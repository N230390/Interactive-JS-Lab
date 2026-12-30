/*function showVariables() {
    var food = "Dosa";
    food = "Biryani";
    let price = 60;
    price = 80;
    const canteen = "Campus Canteen";
    document.getElementById("output").innerHTML =
        "<h3>Output</h3>" +
        "<p>food: " + food + "</p>" +
        "<p>price: " + price + "</p>" +
        "<p>canteen Name: " + canteen + "</p>" +
        "<p>var and let allow reassignment, but const does not.</p>";
}
const scopeoutput = document.getElementById("scopeoutput");
const canteenName = "RGUKT Canteen";
function showOrder() {
    let foodItem = "Biryani";
    return "Food Item: " + foodItem;
}
function showBlock() {
    let result = "";
    if (true) {
        let customer = "Student";
        result = "Customer: " + customer;
    }
    return result;
}
function orderFood() {
    let food = "Veg Fried Rice";
    function displayFood() {
        return "Selected Food: " + food;
    }
    return displayFood();
}
function showAllScopes() {
    let result =
        "GLOBAL SCOPE\n" +
        "Canteen Name: " + canteenName + "\n\n" +
        "FUNCTION SCOPE\n" +
        showOrder() + "\n\n" +
        "BLOCK SCOPE\n" +
        showBlock() + "\n\n" +
        "LEXICAL SCOPE\n" +
        orderFood();
    scopeoutput.textContent = result;
    console.log(result);
}
const functionsOutput = document.getElementById("functionsOutput");
function showFunctionExamples() {
    // 1. Function Declaration
    function greet() {
        return "Welcome to RGUKT Canteen";
    }
    // 2. Function Expression
    const welcome = function() {
        return "Welcome Student";
    };
    // 3. Arrow Function with parameters
    const add = (a, b) => {
        return a + b;
    };
    // 4. Anonymous Function
    const message = function() {
        return "Order placed successfully";
    };
    // 5. IIFE
    const iifeResult = (function() {
        return "IIFE executed successfully";
    })();
    // Function with parameters
    function calculateBill(price, quantity) {
        return price * quantity;
    }
    // Function without parameters
    function getCanteenName() {
        return "RGUKT Canteen";
    }
    // Display all results
    let result =
        "1. FUNCTION DECLARATION\n" +
        greet() + "\n\n" +
        "2. FUNCTION EXPRESSION\n" +
        welcome() + "\n\n" +
        "3. ARROW FUNCTION\n" +
        "Addition of 10 and 20: " + add(10, 20) + "\n\n" +
        "4. ANONYMOUS FUNCTION\n" +
        message() + "\n\n" +
        "5. IIFE\n" +
        iifeResult + "\n\n" +
        "6. FUNCTION WITH PARAMETERS\n" +
        "Bill Amount: Rs. " + calculateBill(150, 2) + "\n\n" +
        "7. FUNCTION WITHOUT PARAMETERS\n" +
        getCanteenName();
    functionsOutput.textContent = result;
    console.log(result);
}
const mouseOutput = document.getElementById("mouseOutput");
const mouseTestButton = document.getElementById("mouseTestButton");
// Click event
mouseTestButton.addEventListener("click", function() {
    mouseOutput.textContent = "Click event triggered!";
});
// Double-click event
mouseTestButton.addEventListener("dblclick", function() {
    mouseOutput.textContent = "Double-click event triggered!";
});

// Mouseover event
mouseTestButton.addEventListener("mouseover", function() {
    mouseOutput.textContent = "Mouseover event triggered!";
});

// Mouseout event
mouseTestButton.addEventListener("mouseout", function() {
    mouseOutput.textContent = "Mouseout event triggered!";
});
const keyboardInput = document.getElementById("keyboardInput");
const keyOutput = document.getElementById("keyOutput");
const keyboardTestButton = document.getElementById("keyboardTestButton");
keyboardInput.addEventListener("keydown", function(event) {
    keyOutput.textContent = "Key pressed: " + event.key;
});
keyboardInput.addEventListener("keyup", function(event) {
    keyOutput.textContent = "Key released: " + event.key;
});
keyboardTestButton.addEventListener("click", function() {
    keyOutput.textContent = "Type something in the input field to test keyboard events.";
    keyboardInput.focus();
});
const eventForm = document.getElementById("eventForm");
const customerName = document.getElementById("customerName");
const formOutput = document.getElementById("formOutput");
customerName.addEventListener("focus", function() {
    formOutput.textContent = "Input field is focused.";
});
customerName.addEventListener("blur", function() {
    formOutput.textContent = "Input field lost focus.";
});
// Input event
customerName.addEventListener("input", function() {
    formOutput.textContent = "You are entering: " + customerName.value;
});
// Change event
customerName.addEventListener("change", function() {
    formOutput.textContent = "Input value changed to: " + customerName.value;
});
// Submit event
eventForm.addEventListener("submit", function(event) {
    event.preventDefault();
    formOutput.textContent =
        "Form submitted successfully. Welcome, " +
        customerName.value + "!";
});
// Form Events button
document.getElementById("formTestButton")
.addEventListener("click", function() {
    formOutput.textContent =
        "Enter your name to test the form events.";
    customerName.focus();
});
// MODULE 4: EVENT TRIGGERS AND EVENT HANDLING
const triggerOutput = document.getElementById("triggerOutput");
// A. INLINE EVENT HANDLING
function inlineEvent() {
    triggerOutput.textContent =
        "Inline event handling executed successfully!";
}
// B. DOM EVENT PROPERTY
document.getElementById("domEventButton").onclick = function() {
    triggerOutput.textContent =
        "DOM event property executed successfully!";
};
// C. addEventListener()
const addEventButton = document.getElementById("addEventButton");
function showEventMessage() {
    triggerOutput.textContent =
        "addEventListener executed successfully!";
}
addEventButton.addEventListener("click", showEventMessage);
// D. removeEventListener()
document.getElementById("removeEventButton")
.addEventListener("click", function() {
    addEventButton.removeEventListener("click", showEventMessage);
    triggerOutput.textContent =
        "Event listener removed successfully!";
});
// E. PROGRAMMATICALLY TRIGGERING EVENTS
const targetButton = document.getElementById("targetButton");
// Target button click event
targetButton.addEventListener("click", function() {
    triggerOutput.textContent =
        "Target button was clicked!";
});
// Automatically trigger the target button
document.getElementById("autoClickButton")
.addEventListener("click", function() {
    targetButton.click();
    triggerOutput.textContent =
        "Target button clicked programmatically!";
});
document.addEventListener("itemAdded", function(event) {
    triggerOutput.textContent =
        "Custom event triggered: " + event.detail;
});
document.getElementById("customEventButton")
.addEventListener("click", function() {
    const customEvent = new CustomEvent("itemAdded", {
        detail: "Item added successfully!"
    });
    document.dispatchEvent(customEvent);
});
const popupOutput = document.getElementById("popupOutput");
// A. ALERT BOX
document.getElementById("alertButton")
.addEventListener("click", function() {
    alert("Your order has been placed successfully!");
    popupOutput.textContent = "Alert box displayed successfully.";
});
// B. CONFIRM BOX
document.getElementById("confirmButton")
.addEventListener("click", function() {
    const result = confirm("Are you sure you want to place your order?");
    if (result) {
        popupOutput.textContent = "Order confirmed!";
    } else {
        popupOutput.textContent = "Order cancelled.";
    }
});
// C. PROMPT BOX
document.getElementById("promptButton")
.addEventListener("click", function() {
    const customer = prompt("Please enter your name:");
    if (customer !== null && customer.trim() !== "") {
        popupOutput.textContent = "Welcome, " + customer + "!";
    } else {
        popupOutput.textContent = "No name entered.";
    }
});
// MODULE 6: CAMPUS CANTEEN ORDERING SYSTEM
// A. VARIABLES
const canteenName6 = "RGUKT Canteen";
const gstRate6 = 5;
let cart6 = [];
const foodItems6 = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

function calculateSubtotal6() {
    return cart6.reduce(function(total, item) {
        return total + item.price * item.quantity;
    }, 0);
}
const calculateGST6 = function(amount) {
    return amount * gstRate6 / 100;
};
// Arrow function: Calculate discount (10%)
const calculateDiscount6 = (amount) => amount * 10 / 100;
function displayCart6() {
    const cartDisplay = document.getElementById("cartItems6");
    if (cart6.length === 0) {
        cartDisplay.textContent = "Your cart is empty.";
    } else {
        cartDisplay.innerHTML = cart6.map(function(item) {
            return `
                <div class="cart-row6">
                    <strong>${item.name}</strong>
                    <p>Price: ₹${item.price}</p>

                    <label>Quantity:</label>
                    <input type="number" min="1"
                        value="${item.quantity}"
                        data-id="${item.id}"
                        class="quantityInput6">

                    <button class="removeItem6"
                        data-id="${item.id}">Remove</button>

                    <p>Item Total: ₹${item.price * item.quantity}</p>
                </div>
            `;
        }).join("");
    }

    updateBill6();
}
function updateBill6() {
    const subtotal = calculateSubtotal6();
    const gst = calculateGST6(subtotal);
    const discount = calculateDiscount6(subtotal);
    const finalTotal = subtotal + gst - discount;
    document.getElementById("subtotal6").textContent =
        "Subtotal: ₹" + subtotal.toFixed(2);
    document.getElementById("gst6").textContent =
        "GST (5%): ₹" + gst.toFixed(2);
    document.getElementById("discount6").textContent =
        "Discount (10%): ₹" + discount.toFixed(2);
    document.getElementById("total6").textContent =
        "Final Total: ₹" + finalTotal.toFixed(2);
}
// D. ADD ITEMS TO CART
document.querySelectorAll(".addToCart6").forEach(function(button) {
    button.addEventListener("click", function() {
        const foodId = Number(button.dataset.id);
        const selectedFood = foodItems6.find(function(item) {
            return item.id === foodId;
        });
        const existingItem = cart6.find(function(item) {
            return item.id === foodId;
        });
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart6.push({
                ...selectedFood,
                quantity: 1
            });
        }
        displayCart6();
        document.dispatchEvent(new CustomEvent("cartUpdated6", {
            detail: selectedFood.name
        }));
    });
});
document.getElementById("cartItems6")
.addEventListener("change", function(event) {
    if (event.target.classList.contains("quantityInput6")) {
        const foodId = Number(event.target.dataset.id);
        const quantity = Number(event.target.value);
        const item = cart6.find(function(item) {
            return item.id === foodId;
        });
        if (item && quantity >= 1) {
            item.quantity = quantity;
            displayCart6();
        }
    }
});

document.getElementById("cartItems6")
.addEventListener("click", function(event) {
    if (event.target.classList.contains("removeItem6")) {
        const foodId = Number(event.target.dataset.id);
        cart6 = cart6.filter(function(item) {
            return item.id !== foodId;
        });
        displayCart6();
    }
});
// G. SEARCH FOOD USING INPUT EVENT
document.getElementById("foodSearch6")
.addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();
    document.querySelectorAll(".menu-card").forEach(function(card) {
        const foodName =
            card.querySelector("h4").textContent.toLowerCase();
        card.style.display =
            foodName.includes(searchValue) ? "block" : "none";
    });
});
// H. CUSTOM EVENT
document.addEventListener("cartUpdated6", function(event) {
    document.getElementById("orderOutput6").textContent =
        event.detail + " added to cart successfully!";
});
document.getElementById("placeOrder6")
.addEventListener("click", function() {
    if (cart6.length === 0) {
        alert("Your cart is empty. Please add items.");
        return;
    }
    const confirmation = confirm("Do you want to place your order?");
    if (confirmation) {
        const customerName = prompt("Enter your name:");
        if (customerName === null || customerName.trim() === "") {
            alert("Please enter a valid name.");
            return;
        }
        const subtotal = calculateSubtotal6();
        const gst = calculateGST6(subtotal);
        const discount = calculateDiscount6(subtotal);
        const finalTotal = subtotal + gst - discount;
        document.getElementById("orderOutput6").textContent =
            "Thank you, " + customerName +
            "! Your order at " + canteenName6 +
            " has been placed. Final Bill: ₹" +
            finalTotal.toFixed(2);
        alert("Order placed successfully!");
        cart6 = [];
        displayCart6();
    }
});

(function() {
    displayCart6();
    console.log(canteenName6 + " initialized successfully!");
})();*/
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
