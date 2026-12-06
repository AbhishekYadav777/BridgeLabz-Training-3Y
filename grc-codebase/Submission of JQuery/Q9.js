
$(document).ready(function () {

    // Store jQuery version 1 separately
    let jq1 = jQuery.noConflict();

    // 1. Version 1 handles carousel rotation
    let slides = [
        "Slide 1",
        "Slide 2",
        "Slide 3",
        "Slide 4",
        "Slide 5"
    ];

    let index = 0;

    setInterval(function () {

        index = (index + 1) % slides.length;

        jq1("#slide").text(slides[index]);

    }, 2000);

    // 2. Version 2 handles modal popup
    let jq2 = jQuery.noConflict();

    jq2(document).ready(function () {

        jq2("#notify").click(function () {
            jq2("#modal").fadeIn();
        });

        jq2("#close").click(function () {
            jq2("#modal").fadeOut();
        });

        // 3. Version 1 highlights active widget
        jq1(".widget").click(function () {

            jq1(".widget").removeClass("active");

            jq1(this).addClass("active");

        });

        // 4. Version 2 displays tooltip on hover
        jq2(".tip").hover(
            function () {
                jq2(".tooltip").show();
            },
            function () {
                jq2(".tooltip").hide();
            }
        );

    });

});
