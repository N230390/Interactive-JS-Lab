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