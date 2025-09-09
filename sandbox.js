'use strict';

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumBiggest = document.querySelector('.summary__value--biggest');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const form = document.querySelector('.form');
const inputAmount = document.querySelector('.form__input--amount');
const inputType = document.querySelector('.form__input--type');
const inputCategory = document.querySelector('.form__input--category');
const addNew = document.querySelector('.form__btn');

const account = {
  owner: 'Octane',
  transactions: [],
};

const savedTransactions = JSON.parse(localStorage.getItem('transactions'));
if (savedTransactions) {
  account.transactions = savedTransactions;
}

const displayTransactions = function (transaction) {
  const movement = [];

  containerMovements.innerHTML = '';

  transaction.forEach(function (acc, index) {
    movement.push(acc.amount);

    const type = acc.amount > 0 ? 'income' : 'expense';

    const html = `
  <div class="movements__row">
    <div class="movements__type movements__type--${type}">
      ${index + 1} ${type}
    </div>
    <div class="movements__value">${acc.amount}</div>
    <div class="movements__category">${acc.category}</div>
    <div class="movements__date">${acc.date}</div>
  </div>`;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};
displayTransactions(account.transactions);

const calcDisplayBalance = function (account) {
  const balance = account.transactions.reduce(function (acc, tx) {
    return acc + tx.amount;
  }, 0);

  labelBalance.textContent = `₦${balance}`;
};

calcDisplayBalance(account);

const calcDisplaySummary = function (account) {
  const income = account.transactions
    .filter(function (tx) {
      return tx.amount > 0;
    })
    .reduce(function (acc, sum) {
      return acc + sum.amount;
    }, 0);

  labelSumIn.textContent = `₦${income}`;

  const expenses = account.transactions
    .filter(function (tx) {
      return tx.amount < 0;
    })
    .reduce(function (acc, sum) {
      return acc + sum.amount;
    }, 0);

  labelSumOut.textContent = `₦${Math.abs(expenses)}`;

  let bigExpense = 0;
  if (account.transactions.length > 0) {
    bigExpense = Math.min(...account.transactions.map((tx) => tx.amount));
  }

  labelSumBiggest.textContent = `₦${Math.abs(bigExpense)}`;
};

calcDisplaySummary(account);

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const amount = inputType.value === 'income' ? +inputAmount.value : -inputAmount.value;
  const type = inputType.value;
  const category = inputCategory.value;
  const date = new Date().toISOString().split('T')[0];

  const txObj = { amount, type, category, date };

  account.transactions.push(txObj);

  localStorage.setItem('transactions', JSON.stringify(account.transactions));

  inputAmount.value = inputType.value = inputCategory.value = '';

  displayTransactions(account.transactions);
  calcDisplayBalance(account);
  calcDisplaySummary(account);
});
