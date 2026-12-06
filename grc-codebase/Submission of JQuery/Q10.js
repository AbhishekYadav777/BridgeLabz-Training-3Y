
$(document).ready(function () {

    // Example of already registered emails
    let existingEmails = [
        "test@gmail.com",
        "admin@gmail.com"
    ];

    $("#registerForm").submit(function (event) {

        // Prevent page from refreshing
        event.preventDefault();

        // Get form values
        let name = $("#name").val().trim();
        let email = $("#email").val().trim().toLowerCase();
        let password = $("#password").val();
        let confirmPassword = $("#confirmPassword").val();
        let phone = $("#phone").val().trim();

        let valid = true;

        // Reset previous error styles
        $("input").css("border", "1px solid #ccc");

        // 1. Check name field
        if (name === "") {
            $("#name").css("border", "2px solid red");
            valid = false;
        }

        // 2. Validate email format
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            $("#email").css("border", "2px solid red");
            valid = false;
        }

        // 3. Check email uniqueness
        else if (existingEmails.includes(email)) {
            $("#email").css("border", "2px solid red");
            valid = false;
        }

        // 4. Check password length
        if (password.length < 8) {
            $("#password").css("border", "2px solid red");
            valid = false;
        }

        // Check confirm password
        if (password !== confirmPassword ||
            confirmPassword === "") {
            $("#confirmPassword").css("border", "2px solid red");
            valid = false;
        }

        // Check phone number
        if (!/^\d{10}$/.test(phone)) {
            $("#phone").css("border", "2px solid red");
            valid = false;
        }

        // 5. Display result
        if (valid) {

            $("#message")
                .css("color", "green")
                .text("Registration Successful!");

            // Add email to local list to prevent duplicate registration
            existingEmails.push(email);

            // Reset form after successful registration
            $("#registerForm")[0].reset();

        } else {

            $("#message")
                .css("color", "red")
                .text("Please correct the highlighted fields!");

        }

    });

});
