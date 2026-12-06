
$(document).ready(function () {

    // 1. Click question to show or hide answer
    $(".question").click(function () {
        $(this).next(".answer").slideToggle();
    });

    // 2. Change question color on hover
    $(".question").hover(
        function () {
            $(this).css("color", "blue");
        },
        function () {
            $(this).css("color", "black");
        }
    );

    // 3. Double click to close all answers
    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    // 4. Focus on input highlights parent question
    $(".answer input").focus(function () {
        $(this).closest(".faq")
            .find(".question")
            .css("background", "#bbf7d0");
    });

    // 5. Blur resets question background
    $(".answer input").blur(function () {
        $(this).closest(".faq")
            .find(".question")
            .css("background", "transparent");
    });

});
