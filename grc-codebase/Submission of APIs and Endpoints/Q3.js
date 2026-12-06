
$(document).ready(function () {

    // 1. Load tasks using jQuery AJAX
    function loadTasks(filter = "all") {

        let query = {};

        // 2. Set query parameters according to selection
        if (filter === "completed") {
            query.completed = true;
        }
        else if (filter !== "all") {
            query.priority = filter;
        }

        $.ajax({

            url: "http://localhost:3003/tasks",
            method: "GET",
            data: query,

            success: function (tasks) {

                $("#taskList").empty();

                $("#message").text(
                    "Total Tasks: " + tasks.length
                );

                if (tasks.length === 0) {
                    $("#taskList").html(
                        "<h3>No tasks found!</h3>"
                    );
                    return;
                }

                // Display tasks
                $.each(tasks, function (index, task) {

                    let row = $("<div>").addClass("task");

                    let title = $("<span>")
                        .text(task.title)
                        .toggleClass("completed", task.completed);

                    let priority = $("<span>")
                        .text(task.priority.toUpperCase());

                    let checkbox = $("<input>")
                        .attr("type", "checkbox")
                        .prop("checked", task.completed);

                    // 3. PATCH request when checkbox changes
                    checkbox.on("change", function () {

                        let newStatus = $(this).is(":checked");

                        $.ajax({

                            url: "http://localhost:3003/tasks/" + task.id,
                            method: "PATCH",

                            contentType: "application/json",

                            data: JSON.stringify({
                                completed: newStatus
                            }),

                            success: function () {

                                task.completed = newStatus;

                                title.toggleClass(
                                    "completed",
                                    newStatus
                                );

                                $("#message").text(
                                    "Task status updated!"
                                );

                                // Reload list if Completed filter is selected
                                if ($("#filter").val() === "completed") {
                                    loadTasks("completed");
                                }
                            },

                            error: function () {

                                checkbox.prop(
                                    "checked",
                                    !newStatus
                                );

                                $("#message").text(
                                    "Unable to update task!"
                                );
                            }

                        });

                    });

                    row.append(title, priority, checkbox);

                    $("#taskList").append(row);

                });

            },

            error: function () {
                $("#message").text("Error loading tasks!");
            }

        });

    }

    // 4. Reload tasks when dropdown changes
    $("#filter").change(function () {

        loadTasks($(this).val());

    });

    // 5. Load all tasks initially
    loadTasks();

});
