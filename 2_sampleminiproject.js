function BankAccount(accountNumber, accountHolderName, initialBalance) {
  this.accountNumber = accountNumber;
  this.accountHolderName = accountHolderName;
  this.balance = initialBalance;
  this.transactions = []; // To keep a history of deposits and withdrawals

  this.deposit = function(amount) {
    if (amount > 0) {
      this.balance += amount;
      this.transactions.push(`Deposit: +₹${amount}`);
      console.log(`Amount $${amount} deposited into account ${this.accountNumber}.`);
    } else {
      console.log("Deposit amount must be positive.");
    }
  };

  this.withdraw = function(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      this.transactions.push(`Withdrawal: -$${amount}`);
      console.log(`Amount $${amount} withdrawn from account ${this.accountNumber}.`);
    } else if (amount <= 0) {
      console.log("Withdrawal amount must be positive.");
    } else {
      console.log(`Insufficient balance in account ${this.accountNumber}.`);
    }
  };

  this.displayBalance = function() {
    console.log(`Account ${this.accountNumber} balance: $${this.balance}`);
  };

  this.getTransactions = function() {
    console.log(`Transaction history for account ${this.accountNumber}:`);
    this.transactions.forEach(transaction => console.log(transaction));
  };
}

// Creating a new bank account
const myAccount = new BankAccount("123456789", "John Doe", 1000);

// Performing operations
myAccount.deposit(500);
myAccount.withdraw(200);
myAccount.displayBalance(300);
myAccount.withdraw(1500); // Attempting to withdraw more than balance
myAccount.deposit(100);
myAccount.getTransactions();