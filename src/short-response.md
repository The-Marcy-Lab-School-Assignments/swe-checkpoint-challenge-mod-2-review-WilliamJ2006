# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. Composition because a `House` has a `Room`.
2. Inheritance because a `Bicycle` is a `Vehicle`.
3. Composition because a `School` has a `Teacher`.
4. Inheritance because a `Penguin` is a `Bird`.
5. Composition because a `OrderItem` class doesn't exist without an `Order`.
6. . Inheritance because a `CheckingAccount` is a `BankAccount`.

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) To prevent access to the value or memory address to stop modifications from being made to properties outside of the class itself. Also prevents invalids from changed properties.

b) If `books` and `checkedOut` were public, they could be modified outside the class, leading to them being assigned as something other then an array, which would break certain methods because they use array methods. `name` is public because no changes to its data type would break the methods.

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: "withdrawal", amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000; // Uh oh! Anyone can modify the balance directly
account.transactions = []; // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:

- Private properties where appropriate
- Getter methods to access private data
- Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) `balance` and `transactions` should be private because one is an array that would break the methods if reassigned to a different data type and the other is an integer which would lead to unexpected results in the method if data type was reassigned.

b) Your rewritten class...

```js
// Write your fixed BankAccount class here
class BankAccount {
  #balance;

  #transactions;

  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }

  get balance() {
    return this.#balance;
  }

  get transactions() {
    return this.#transactions;
  }

  deposit(amount) {
    if (amount <= 0) {
      return `Nothing to deposit!`;
    }
    this.#balance += amount;
    this.#transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    if (amount > this.#balance) {
      return `Not enough funds to withdraw!`;
    }
    this.#balance -= amount;
    this.#transactions.push({ type: "withdrawal", amount });
  }
}
```

c) `withdraw` method doesn't check if there's enough `balance` to withdraw, can lead to a negative `balance`.
