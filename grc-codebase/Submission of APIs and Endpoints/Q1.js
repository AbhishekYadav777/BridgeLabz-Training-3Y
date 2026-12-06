
$(document).ready(function () {

    let timer;

    // Search products whenever the user types
    $("#search").on("input", function () {

        let value = $(this).val().trim();

        clearTimeout(timer);

        // Clear results when search box is empty
        if (value === "") {
            $("#results").html("<p>Start typing to search products.</p>");
            $("#loading").hide();
            return;
        }

        // Show loading indicator
        $("#loading").show();

        // Small delay to reduce unnecessary API requests
        timer = setTimeout(function () {

            // GET request with search query parameter
            $.ajax({
                url: "http://localhost:3001/products",
                method: "GET",
                data: { q: value },

                success: function (products) {

                    $("#loading").hide();
                    $("#results").empty();

                    // Show message if no products found
                    if (products.length === 0) {
                        $("#results").html(
                            "<h3>No products found</h3>"
                        );
                        return;
                    }

                    // Display matching products
                    $.each(products, function (index, product) {

                        let item = $("<article>").addClass("product");

                        let image = $("<img>")
                            .attr("src", product.image)
                            .attr("alt", product.name);

                        let details = $("<div>");

                        details.append(
                            $("<h3>").text(product.name)
                        );

                        details.append(
                            $("<p>").text("Price: ₹" + product.price)
                        );

                        item.append(image, details);

                        $("#results").append(item);
                    });
                },

                error: function () {
                    $("#loading").hide();
                    $("#results").html(
                        "<p>Unable to load products.</p>"
                    );
                }
            });

        }, 300);

    });

});
