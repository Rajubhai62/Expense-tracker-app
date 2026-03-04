// DOM Elements
const expenseForm = document.getElementById('expense-form');
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const expenseList = document.getElementById('expense-list');
const totalExpenseEl = document.getElementById('total-expense');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Initialize
window.addEventListener('DOMContentLoaded', displayExpenses);

// Add expense
expenseForm.addEventListener('submit', function(e){
    e.preventDefault();

    const expense = {
        id: Date.now(),
        title: titleInput.value,
        amount: parseFloat(amountInput.value)
    };

    expenses.push(expense);
    localStorage.setItem('expenses', JSON.stringify(expenses));

    displayExpenses();

    titleInput.value = '';
    amountInput.value = '';
});

// Display expenses
function displayExpenses(){
    expenseList.innerHTML = '';

    let total = 0;

    expenses.forEach(exp => {
        total += exp.amount;

        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.innerHTML = `
            ${exp.title} - ₹${exp.amount.toFixed(2)}
            <div>
                <button class="btn btn-sm btn-warning me-2" onclick="editExpense(${exp.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteExpense(${exp.id})">Delete</button>
            </div>
        `;
        expenseList.appendChild(li);
    });

    totalExpenseEl.textContent = total.toFixed(2);
}

// Delete expense
function deleteExpense(id){
    expenses = expenses.filter(exp => exp.id !== id);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    displayExpenses();
}

// Edit expense
function editExpense(id){
    const exp = expenses.find(e => e.id === id);
    titleInput.value = exp.title;
    amountInput.value = exp.amount;

    // Remove from list before updating
    expenses = expenses.filter(e => e.id !== id);
    localStorage.setItem('expenses', JSON.stringify(expenses));
}