
$(document).ready(function () {

    // 1. Display greeting according to current time
    let hour = new Date().getHours();

    if (hour < 12) {
        $("#greeting").text("Good Morning!");
    }
    else if (hour < 17) {
        $("#greeting").text("Good Afternoon!");
    }
    else {
        $("#greeting").text("Good Evening!");
    }

    // 2. Change greeting to motivational quote
    $("#changeGreeting").click(function () {
        $("#greeting").text("Believe in Yourself! Keep Learning!");
    });

    // 3. Hide or show welcome message
    $("#toggleMessage").click(function () {
        $("#welcomeMessage").toggle();
    });

    // 4. Display alert on button click
    $("#greetingAlert").click(function () {
        alert("Welcome! Have a wonderful day!");
    });

    // 5. Greeting itself is also clickable
    $("#greeting").click(function () {
        alert("Thank you for visiting our website!");
    });

});
