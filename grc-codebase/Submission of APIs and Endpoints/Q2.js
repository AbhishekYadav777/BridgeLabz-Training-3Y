
// 1. Fetch employees using XMLHttpRequest
function loadEmployees() {

    let xhr = new XMLHttpRequest();

    xhr.open("GET", "http://localhost:3002/employees", true);

    xhr.onload = function () {

        if (xhr.status === 200) {

            let employees = JSON.parse(xhr.responseText);

            let container = document.getElementById("employees");

            container.innerHTML = "";

            employees.forEach(function (employee) {

                let row = document.createElement("div");
                row.className = "employee";

                let name = document.createElement("span");
                name.textContent = employee.name;

                let status = document.createElement("span");
                status.className = employee.status;
                status.textContent = employee.status.toUpperCase();

                let button = document.createElement("button");
                button.textContent = "Toggle Status";

                // 2. Attach toggle event
                button.onclick = function () {
                    toggleStatus(employee, status);
                };

                row.append(name, status, button);

                container.appendChild(row);

            });

        } else {
            document.getElementById("message").textContent =
                "Unable to load employees.";
        }
    };

    xhr.onerror = function () {
        document.getElementById("message").textContent =
            "Network error!";
    };

    xhr.send();
}


// 3. Toggle employee status using PATCH
function toggleStatus(employee, statusElement) {

    let oldStatus = employee.status;

    let newStatus =
        oldStatus === "active" ? "inactive" : "active";

    // Immediately update UI (optimistic update)
    statusElement.textContent = newStatus.toUpperCase();
    statusElement.className = newStatus;

    let xhr = new XMLHttpRequest();

    xhr.open(
        "PATCH",
        "http://localhost:3002/employees/" + employee.id,
        true
    );

    xhr.setRequestHeader(
        "Content-Type",
        "application/json"
    );

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {

            employee.status = newStatus;

            document.getElementById("message").textContent =
                "Status updated successfully!";

        } else {

            // 4. Revert UI if request fails
            statusElement.textContent = oldStatus.toUpperCase();
            statusElement.className = oldStatus;

            document.getElementById("message").textContent =
                "Error updating employee status!";
        }
    };

    xhr.onerror = function () {

        // Revert changes if network request fails
        statusElement.textContent = oldStatus.toUpperCase();
        statusElement.className = oldStatus;

        document.getElementById("message").textContent =
            "Network error! Status reverted.";
    };

    xhr.send(JSON.stringify({
        status: newStatus
    }));
}


// Load employees when page opens
loadEmployees();
