
$(document).ready(function () {

    // 1. Highlight product when clicked
    $(".product").click(function () {
        $(this).toggleClass("highlight");

        // 5. Check stock using data attribute
        if ($(this).attr("data-stock") === "no") {
            alert("Sorry! This product is out of stock.");
        }
    });

    // 2. Show additional details on hover
    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").hide();
        }
    );

    // 3. Toggle favorite selected class
    $(".favorite").click(function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
    });

    // 4. Apply different styles to discounted products
    $("[data-discount='true']").css({
        "border": "2px solid orange"
    });

});
