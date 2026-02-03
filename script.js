let expenses = [];

const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");

function addExpense() {
    const name = document.getElementById("expenseName").value.trim();
    const amount = document.getElementById("expenseAmount").value;
    const category = document.getElementById("expenseCategory").value;

    if (name === "" || amount === "" || category === "") {
        alert("Please fill all fields");
        return;
    }

    const expense = {
        name,
        amount: Number(amount),
        category
    };

    expenses.push(expense);
    clearInputs();
    displayExpenses();
    updateTotal();
}

function displayExpenses() {
    expenseList.innerHTML = "";

    expenses.forEach((expense, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${expense.name} (${expense.category}) - ₹${expense.amount}
            <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
        `;

        expenseList.appendChild(li);
    });
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    displayExpenses();
    updateTotal();
}

function updateTotal() {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    totalAmount.textContent = total;
}

function clearInputs() {
    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseCategory").value = "";
}
