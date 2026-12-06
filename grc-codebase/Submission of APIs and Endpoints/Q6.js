
const API_URL = "http://localhost:3006/users";

// 1. Handle registration form submission
document.getElementById("registerForm")
.addEventListener("submit", async function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get form values
    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email")
                    .value.trim().toLowerCase();

    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    // Basic validation
    if (name === "" || password.length < 8) {

        message.style.color = "red";

        message.textContent =
            "Enter valid name and password (minimum 8 characters).";

        return;
    }

    try {

        message.style.color = "blue";
        message.textContent = "Checking email...";

        // 2. GET request to check duplicate email
        let response = await axios.get(API_URL, {
            params: {
                email: email
            }
        });

        // 3. Check whether email already exists
        if (response.data.length > 0) {

            message.style.color = "red";

            message.textContent =
                "Email already registered.";

            return;
        }

        // 4. POST request to register new user
        let newUser = {
            name: name,
            email: email,
            password: password
        };

        let result = await axios.post(API_URL, newUser);

        // 5. Display successful registration
        if (result.status === 201) {

            message.style.color = "green";

            message.textContent =
                "Registration Successful! Welcome " + name;

            document.getElementById("registerForm").reset();

        }

    }

    catch (error) {

        message.style.color = "red";

        message.textContent =
            "Registration failed. Please try again.";

        console.log(error);

    }

});
