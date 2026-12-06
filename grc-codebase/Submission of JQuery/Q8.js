
$(document).ready(function () {

    // 1. Append a new post at the bottom
    $("#add").click(function () {

        $("#posts").append(`
            <article class="post">
                <h2>New Blog Post</h2>
                <p>This is a newly added blog post.</p>
            </article>
        `);

    });

    // 2. Prepend featured post at the top
    $("#featured").click(function () {

        $("#posts").prepend(`
            <article class="post">
                <h2>Featured Blog Post</h2>
                <p>This is our featured article.</p>
            </article>
        `);

    });

    // 3. Remove the last post
    $("#remove").click(function () {

        $("#posts .post").last().remove();

    });

    // 4. Add tags using before() and after()
    $("#tag").click(function () {

        $(".post").each(function (index) {

            if (index === 0) {
                $(this).before('<span class="tag">START</span>');
            }

            $(this).after('<span class="tag">BLOG</span>');

        });

    });

    // 5. Highlight posts containing specific keywords
    $("#highlight").click(function () {

        $(".post").each(function () {

            let text = $(this).text().toLowerCase();

            if (text.includes("cybersecurity") ||
                text.includes("artificial intelligence")) {

                $(this).addClass("highlight");

            }

        });

    });

});
