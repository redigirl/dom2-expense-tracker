
const app = document.getElementById('app');

// Title
const title = document.createElement('h1');
title.textContent = 'Expense Tracker';

// Total
const totalBox = document.createElement('div');

const totalText = document.createElement('p');
totalText.textContent = 'Total Spent';

const totalSpentDisplay = document.createElement('h2');
totalSpentDisplay.textContent = '$0.00';

totalBox.appendChild(totalText);
totalBox.appendChild(totalSpentDisplay);

// Expense name input
const expenseNameInput = document.createElement('input');
expenseNameInput.type = 'text';
expenseNameInput.placeholder = 'Expense name';

// Amount input
const expenseAmountInput = document.createElement('input');
expenseAmountInput.type = 'number';
expenseAmountInput.placeholder = 'Amount';

// Button
const addBtn = document.createElement('button');
addBtn.textContent = 'Add Expense';

// List
const expenseList = document.createElement('ul');

// Put everything into #app
app.appendChild(title);
app.appendChild(totalBox);
app.appendChild(expenseNameInput);
app.appendChild(expenseAmountInput);
app.appendChild(addBtn);
app.appendChild(expenseList);


// Button click
addBtn.addEventListener('click', function () {

    const name = expenseNameInput.value;
    const amount = Number(expenseAmountInput.value);

    if (name === '' || amount <= 0) {
        alert('Please enter a valid expense');
        return;
    }

    const expense = document.createElement('li');
    expense.textContent = name + ' - $' + amount;

    expenseList.appendChild(expense);

    expenseNameInput.value = '';
    expenseAmountInput.value = '';
});
