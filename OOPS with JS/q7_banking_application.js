class BankAccount {
    #balance;

    constructor(initialBalance = 0) {
        if (initialBalance < 0) throw new Error("Initial balance cannot be negative.");
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (amount <= 0) throw new Error("Deposit amount must be positive.");
        this.#balance += amount;
        return this.#balance;
    }

    withdraw(amount) {
        if (amount <= 0) throw new Error("Withdrawal amount must be positive.");
        if (amount > this.#balance) throw new Error("Insufficient balance.");
        this.#balance -= amount;
        return this.#balance;
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount(1000);

try {
    account.deposit(500);
    console.log("After deposit: ₹", account.getBalance());
    account.withdraw(300);
    console.log("After withdrawal: ₹", account.getBalance());
    account.withdraw(2000);
} catch (error) {
    console.log("Banking error:", error.message);
}
