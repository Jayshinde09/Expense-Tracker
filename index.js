// Store expenses in array (temporary)
    let expenseArray = [];
    let editPosition = null;

    // Form submit event
    document.getElementById("expenseForm").addEventListener("submit", function(event) {
        event.preventDefault();
        saveExpense();
    });

    function saveExpense() {

        let amount = document.getElementById("expenseAmount").value;
        let description = document.getElementById("expenseDescription").value;
        let category = document.getElementById("expenseCategory").value;

        if (amount === "" || description === "" || category === "") {
            alert("Please fill all fields");
            return;
        }

        let expenseObject = {
            amount: amount,
            description: description,
            category: category
        };

        if (editPosition !== null) {
            expenseArray[editPosition] = expenseObject;
            editPosition = null;
        } else {
            expenseArray.push(expenseObject);
        }

        document.getElementById("expenseForm").reset();
        displayExpenses();
    }

    function displayExpenses() {

        let list = document.getElementById("expenseList");
        list.innerHTML = "";

        expenseArray.forEach(function(item, index) {

            let listItem = document.createElement("li");
            listItem.className = "list-group-item d-flex justify-content-between align-items-center";

            listItem.innerHTML = 
                item.amount + " - " + item.description + " - " + item.category +
                `<div>
                    <button class="btn btn-warning btn-sm me-2" onclick="editExpense(${index})">
                        Edit
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteExpense(${index})">
                        Delete
                    </button>
                </div>`;

            list.appendChild(listItem);
        });
    }

    function deleteExpense(index) {
        expenseArray.splice(index, 1);
        displayExpenses();
    }

    function editExpense(index) {

        let selectedExpense = expenseArray[index];

        document.getElementById("expenseAmount").value = selectedExpense.amount;
        document.getElementById("expenseDescription").value = selectedExpense.description;
        document.getElementById("expenseCategory").value = selectedExpense.category;

        editPosition = index;
    }
