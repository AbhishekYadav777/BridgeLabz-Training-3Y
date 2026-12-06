
$(document).ready(function () {

    // 1. Highlight direct reports of manager
    $(".manager").click(function () {
        $(this).nextUntil(".manager").filter(".employee")
            .addClass("highlight");
    });

    // 2. Show employee contact using next()
    $(".employee").hover(
        function () {
            $(this).find(".contact").show();
        },
        function () {
            $(this).find(".contact").hide();
        }
    );

    // 3. Change background of department members using children()
    $(".departmentTitle").click(function () {
        $(this).parent().children(".employee")
            .css("background", "#fde68a");
    });

    // 4. Select random employee and highlight siblings
    $("#random").click(function () {
        let employees = $(".employee").not(".manager");
        let randomIndex = Math.floor(Math.random() * employees.length);

        let selected = employees.eq(randomIndex);

        selected.siblings(".employee").addClass("highlight");
        selected.addClass("highlight");
    });

    // 5. Collapse or expand team using parent() and find()
    $("#collapse").click(function () {
        $(".team").find(".teamContent").toggle();
    });

});
