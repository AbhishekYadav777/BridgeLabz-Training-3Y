
$(document).ready(function () {

    // 1. Filter courses in real time using keyup()
    $("#search").keyup(function () {

        let value = $(this).val().toLowerCase();
        let matched = 0;

        $(".course").each(function () {

            // Get complete course text
            let text = $(this).text().toLowerCase();

            // Remove previous highlighting
            $(this).find("h3, p").each(function () {
                $(this).text($(this).text());
            });

            if (text.includes(value)) {

                // 2. Show matching courses
                $(this).show();
                matched++;

                // Highlight matched text
                if (value !== "") {
                    $(this).find("h3, p").each(function () {
                        let original = $(this).text();

                        let escaped = value.replace(
                            /[.*+?^${}()|[\]\\]/g, "\\$&"
                        );

                        let regex = new RegExp(escaped, "gi");

                        let highlighted = original.replace(
                            regex,
                            function (match) {
                                return "<mark>" + match + "</mark>";
                            }
                        );

                        $(this).html(highlighted);
                    });
                }

            } else {
                // 3. Hide courses that do not match
                $(this).hide();
            }
        });

        // 4. Display number of matching courses
        $("#count").text("Matched Courses: " + matched);

    });

    // 5. Clear search and display all courses
    $("#clear").click(function () {

        $("#search").val("");

        $(".course").show();

        $(".course h3, .course p").each(function () {
            $(this).text($(this).text());
        });

        $("#count").text("Total Courses: " + $(".course").length);

    });

});
