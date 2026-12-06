
// 1. Create three API requests simultaneously
let usersAPI = fetch("http://localhost:3004/users");
let ordersAPI = fetch("http://localhost:3004/orders");
let productsAPI = fetch("http://localhost:3004/products");

// 2. Use Promise.all() to wait for all APIs
Promise.all([usersAPI, ordersAPI, productsAPI])

.then(function (responses) {

    // Check whether any HTTP response failed
    if (responses.some(response => !response.ok)) {
        throw new Error("API request failed");
    }

    // Convert all responses into JSON
    return Promise.all(
        responses.map(response => response.json())
    );

})

.then(function (data) {

    let users = data[0];
    let orders = data[1];
    let products = data[2];

    // 3. Display total records
    document.getElementById("users").textContent =
        users.length;

    document.getElementById("orders").textContent =
        orders.length;

    document.getElementById("products").textContent =
        products.length;

    // Remove skeleton styles
    document.getElementById("users").className = "number";
    document.getElementById("orders").className = "number";
    document.getElementById("products").className = "number";

})

.catch(function (error) {

    // 4. Display warning if any API fails
    document.getElementById("warning").textContent =
        "Some data could not be loaded.";

    console.log(error);

    // 5. Replace remaining skeletons with unavailable message
    ["users", "orders", "products"].forEach(function (id) {

        let element = document.getElementById(id);

        if (element.classList.contains("skeleton")) {
            element.className = "number";
            element.textContent = "N/A";
        }

    });

});
