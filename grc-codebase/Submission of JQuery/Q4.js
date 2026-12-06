
$(document).ready(function () {

    let banners = $(".banner");

    // 1. Hide specific banner
    $("#hide").click(function () {
        banners.first().hide();
    });

    // 2. Show all hidden banners
    $("#show").click(function () {
        banners.show();
    });

    // 3. Slide up and slide down
    $("#slideUp").click(function () {
        banners.slideUp();
    });

    $("#slideDown").click(function () {
        banners.slideDown();
    });

    // 4. Fade out and fade in
    $("#fadeOut").click(function () {
        banners.fadeOut(1000);
    });

    $("#fadeIn").click(function () {
        banners.fadeIn(1000);
    });

    // 5. Automatically rotate banners every 5 seconds
    let index = 0;

    banners.hide();
    banners.eq(index).fadeIn();

    setInterval(function () {
        banners.eq(index).fadeOut(500);

        index = (index + 1) % banners.length;

        banners.eq(index).fadeIn(500);

    }, 5000);

});
