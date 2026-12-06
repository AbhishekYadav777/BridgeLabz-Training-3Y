
// 1. Get selected day and fetch timetable
function loadTimetable(day) {

    let url = "http://localhost:3005/timetable?day=" +
              encodeURIComponent(day);

    // Display loading message
    document.getElementById("message").textContent =
        "Loading timetable...";

    document.getElementById("timetable").innerHTML = "";

    // 2. Fetch timetable data from JSON Server
    fetch(url)

    .then(function (response) {

        if (!response.ok) {
            throw new Error("Unable to fetch timetable");
        }

        return response.json();

    })

    .then(function (classes) {

        let container = document.getElementById("timetable");

        document.getElementById("message").textContent =
            "Timetable for " + day;

        // 3. Check if classes are available
        if (classes.length === 0) {

            document.getElementById("message").textContent =
                "No classes today.";

            return;
        }

        // 4. Create table dynamically
        let table = document.createElement("table");

        table.innerHTML = `
            <thead>
                <tr>
                    <th>Subject</th>
                    <th>Faculty</th>
                    <th>Time</th>
                </tr>
            </thead>
            <tbody></tbody>
        `;

        let tbody = table.querySelector("tbody");

        // Add timetable records
        classes.forEach(function (item) {

            let row = document.createElement("tr");

            [item.subject, item.faculty, item.time]
                .forEach(function (value) {

                    let cell = document.createElement("td");

                    cell.textContent = value;

                    row.appendChild(cell);

                });

            tbody.appendChild(row);

        });

        container.appendChild(table);

    })

    .catch(function (error) {

        document.getElementById("message").textContent =
            "Error loading timetable.";

        console.log(error);

    });

}


// 5. Reload timetable when day changes
document.getElementById("day").addEventListener(
    "change",
    function () {

        loadTimetable(this.value);

    }
);


// Load Monday timetable initially
loadTimetable("Monday");
