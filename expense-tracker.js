const expenses = [];

function renderExpenses () {
  let expenseHTML = '';

  for (let i = 0; i < expenses.length; i++) {
    let expenseObject = expenses[i];
    const amount = expenseObject.amount;
    const category = expenseObject.category;

    const html =`
    <div class="expenses">
      <p class="expenses-bd">${category}</p> 
      
      <p class="expenses-bd">
        \u{20A6}${amount}
        <button class="remove-btn" onclick="
          expenses.splice(${i}, 1);
          renderExpenses();
          calculateExpenses();
        ">&#128465;</button>
      </p>
    
    </div>
    `;

    if (category === "" || amount === 0) {
      return;
    }

    expenseHTML += html;
  }

  document.querySelector('.js-expenses').innerHTML = `${expenseHTML}`;
}

function addToExpenses () {
  const categoryInput = document.querySelector('.js-input-category');

  const amountInput = document.querySelector('.js-input-amount');

  const category = categoryInput.value;
  const amount = amountInput.value;

  expenses.push({
    category,
    amount
  });
  console.log(expenses);

  categoryInput.value = '';
  amountInput.value = '';

  renderExpenses();
}

function calculateExpenses () {
  const budgetInput = document.querySelector('.js-input-budget');

  const budget = budgetInput.value;

  let totalAmount = 0;

  for (let i = 0; i < expenses.length; i++) {
    totalAmount += Number(expenses[i].amount);
  }

  let balance = budget - totalAmount;

  console.log(balance);

  

  if (balance < 0) {
    document.querySelector('.js-balance').innerHTML = `Your current balance is insufficient, try reducing expenses`;

    return;
  } else {
    document.querySelector('.js-balance').innerHTML = `\u{20A6}${balance}`;
  }

  document.querySelector('.js-total-spent').innerHTML = `\u{20A6}${totalAmount}`

  renderExpenses();


}

function modeSwitch () {
  const button = document.querySelector('.js-mode-switch-btn');
  const body = document.body;
  if (button.innerText === 'Dark') {
    document.querySelector('.js-mode-switch-btn').innerText = 'Light';
    body.classList.add('light-mode');
  } else {
    document.querySelector('.js-mode-switch-btn').innerHTML = 'Dark';
    body.classList.remove('light-mode')
  }
}