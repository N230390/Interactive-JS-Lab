function showVariables() {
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
// FUNCTION SCOPE
function showOrder() {
    let foodItem = "Biryani";
    return "Food Item: " + foodItem;
}
// BLOCK SCOPE
function showBlock() {
    let result = "";
    if (true) {
        let customer = "Student";
        result = "Customer: " + customer;
    }
    return result;
}
// LEXICAL SCOPE
function orderFood() {
    let food = "Veg Fried Rice";
    function displayFood() {
        return "Selected Food: " + food;
    }
    return displayFood();
}
// DISPLAY ALL SCOPES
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
// MODULE 2: JAVASCRIPT FUNCTIONS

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

// MODULE 3: JAVASCRIPT EVENTS

// A. MOUSE EVENTS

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


// B. KEYBOARD EVENTS

const keyboardInput = document.getElementById("keyboardInput");
const keyOutput = document.getElementById("keyOutput");
const keyboardTestButton = document.getElementById("keyboardTestButton");

// Keydown event
keyboardInput.addEventListener("keydown", function(event) {
    keyOutput.textContent = "Key pressed: " + event.key;
});

// Keyup event
keyboardInput.addEventListener("keyup", function(event) {
    keyOutput.textContent = "Key released: " + event.key;
});

// Keyboard Events button
keyboardTestButton.addEventListener("click", function() {
    keyOutput.textContent = "Type something in the input field to test keyboard events.";
    keyboardInput.focus();
});


// C. FORM EVENTS

const eventForm = document.getElementById("eventForm");
const customerName = document.getElementById("customerName");
const formOutput = document.getElementById("formOutput");

// Focus event
customerName.addEventListener("focus", function() {
    formOutput.textContent = "Input field is focused.";
});

// Blur event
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


// F. DISPATCHING A CUSTOM EVENT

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

// MODULE 5: JAVASCRIPT POPUP BOXES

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
// B. FUNCTIONS
// Function declaration: Calculate subtotal
function calculateSubtotal6() {
    return cart6.reduce(function(total, item) {
        return total + item.price * item.quantity;
    }, 0);
}
// Function expression: Calculate GST
const calculateGST6 = function(amount) {
    return amount * gstRate6 / 100;
};
// Arrow function: Calculate discount (10%)
const calculateDiscount6 = (amount) => amount * 10 / 100;
// C. DISPLAY CART AND BILL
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

// Calculate and display final bill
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
// E. UPDATE QUANTITY USING CHANGE EVENT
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
// F. REMOVE ITEMS FROM CART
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
// I. PLACE ORDER USING CONFIRM, PROMPT AND ALERT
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
// J. IIFE: INITIALIZE APPLICATION
(function() {
    displayCart6();
    console.log(canteenName6 + " initialized successfully!");
})();