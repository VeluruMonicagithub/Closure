function createBankAccount() {
    let balance = 0;
    let history = [];

    return {
        deposit(amount) {
            balance += amount;
            history.push({ type: "deposit", amount });
            console.log("Deposited:", amount);
        },
        withdraw(amount) {
            if (amount > balance) {
                console.log("Insufficient balance");
                return;
            }
            balance -= amount;
            history.push({ type: "withdraw", amount });
            console.log("Withdrawn:", amount);
        },
        checkBalance() {
            console.log("Current balance:", balance);
        },
        getHistory() {
            console.log(history);
        }
    };
}

const account = createBankAccount();
account.deposit(500);
account.withdraw(200);
account.withdraw(400);
console.log(account.balance);
account.checkBalance();
account.getHistory();