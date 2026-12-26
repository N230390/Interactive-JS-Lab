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