
$(document).ready(function () {

    // Function to show success message
    function showMessage(text) {
        $("#message").text(text);
    }

    // 1. Subscribe and enable notifications
    $("#topics").on("click", ".subscribe", function () {
        let topic = $(this).closest(".topic");

        topic.attr("data-notification", "enabled");

        showMessage("Successfully subscribed!");
    });

    // 2. Unsubscribe and disable notifications
    $("#topics").on("click", ".unsubscribe", function () {
        let topic = $(this).closest(".topic");

        topic.attr("data-notification", "disabled");

        showMessage("Successfully unsubscribed!");
    });

    // 3. Dynamically add new subscription topic
    $("#addTopic").click(function () {
        let name = $("#newTopic").val().trim();

        if (name === "") {
            showMessage("Please enter a topic name!");
            return;
        }

        let newItem = `
            <div class="topic">
                <span>${$("<div>").text(name).html()}</span>
                <button class="subscribe">Subscribe</button>
                <button class="unsubscribe">Unsubscribe</button>
            </div>
        `;

        $("#topics").append(newItem);

        // Events work on newly added topics because of .on()
        $("#newTopic").val("");

        showMessage("New topic added successfully!");
    });

    // 4. Remove a specific topic and detach its events
    $("#topics").on("click", ".remove", function () {
        let topic = $(this).closest(".topic");

        topic.find(".subscribe, .unsubscribe").off("click");

        topic.remove();

        showMessage("Topic removed successfully!");
    });

    // Add a Remove button to every topic
    $(".topic").append('<button class="remove">Remove</button>');

});
