const apiUrl = "http://localhost:8081/employees";

function addItem() {
    const data = {
        name: document.getElementById("field1").value,
        department: document.getElementById("field2").value
    };

    fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(() => {
        clearFields();
        loadItems();
    });
}

function loadItems() {
    fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
        const table = document.getElementById("itemTable");
        table.innerHTML = "";

        data.forEach(item => {
            const row = `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.name}</td>
                    <td>${item.department}</td>
                    <td>
                        <button class="action-btn update" onclick="updateItem(${item.id})">Update</button>
                        <button class="action-btn delete" onclick="deleteItem(${item.id})">Delete</button>
                    </td>
                </tr>
            `;
            table.innerHTML += row;
        });
    });
}

function updateItem(id) {
    const data = {
        name: document.getElementById("field1").value,
        department: document.getElementById("field2").value
    };

    fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(() => loadItems());
}

function deleteItem(id) {
    fetch(`${apiUrl}/${id}`, { method: "DELETE" })
    .then(() => loadItems());
}

function clearFields() {
    document.getElementById("field1").value = "";
    document.getElementById("field2").value = "";
}