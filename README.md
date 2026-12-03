# 🍕 LAB | Pizza Order Manager

Requirements

You have been asked to build a small pizza order management system using JavaScript.

A pizza restaurant needs a program that can calculate order prices, check whether a customer is eligible for a discount, and generate a summary of their order.

You will build this application using functions.

Important: You don't need to create a website or use HTML/CSS. All your work will happen in a JavaScript file, and you will use console.log() to display the results.

## 🕐 Part 1 – Create your first functions 

Before building the order manager, let's practice creating and invoking functions.

### Task 1.1 – Welcome message

Create a function named `showWelcomeMessage()`.

It should display the following message:

```text
Welcome to Mario's Pizza!
```

Call the function to check that it works.

### Task 1.2 – Greet the customer

Create a function named `greetCustomer()` that accepts one parameter: `customerName`.

The function should display:

```text
Hello, John! Welcome to Mario's Pizza!
```

Test your function with at least three different customer names.

### Task 1.3 – Calculate a pizza price

Create a function named `calculatePizzaPrice()` that accepts two parameters:

- `pizzaPrice`
- `quantity`

The function should return the total price.

Example:

```js
calculatePizzaPrice(12, 3);
// Expected result: 36
```

Test the function with different prices and quantities.

---

## 🕐 Part 2 – Work with conditions and return

The restaurant offers different discounts depending on the order amount.

### Task 2.1 – Check customer eligibility

Create a function named `getDiscount()` that accepts one parameter: `totalPrice`.

The discount rules are:

| Order amount | Discount |
|---|---|
| Less than 30€ | 0% |
| 30€ to 49.99€ | 5% |
| 50€ to 99.99€ | 10% |
| 100€ or more | 15% |

The function must return the discount percentage as a number.

Examples:

```js
getDiscount(20);  // 0
getDiscount(35);  // 5
getDiscount(75);  // 10
getDiscount(120); // 15
```

### Task 2.2 – Calculate the final price

Create a function named `calculateFinalPrice()`.

It should accept two parameters:

- `totalPrice`
- `discount`

The function should calculate and return the final price after applying the discount.

Example:

```js
calculateFinalPrice(100, 10);
// Expected result: 90
```

**Bonus:** Make sure the result has only two decimal places.

---

## 🕐 Part 3 – Work with arrays and objects

Now let's imagine that the restaurant has a menu.

Use the following array:

```js
const menu = [
  {
    name: "Margherita",
    price: 10,
    vegetarian: true
  },
  {
    name: "Pepperoni",
    price: 13,
    vegetarian: false
  },
  {
    name: "Four Cheese",
    price: 14,
    vegetarian: true
  },
  {
    name: "BBQ Chicken",
    price: 15,
    vegetarian: false
  },
  {
    name: "Vegetarian",
    price: 12,
    vegetarian: true
  }
];
```

### Task 3.1 – Display the menu

Create a function named `displayMenu()` that accepts the menu array as a parameter.

It should display every pizza with its name and price.

Expected output:

```text
Margherita - 10€
Pepperoni - 13€
Four Cheese - 14€
BBQ Chicken - 15€
Vegetarian - 12€
```

### Task 3.2 – Find a pizza

Create a function named `findPizza()` that accepts:

- `menu`
- `pizzaName`

The function should return the pizza object matching the provided name.

Example:

```js
const pizza = findPizza(menu, "Pepperoni");

console.log(pizza);

// Expected result:
// { name: "Pepperoni", price: 13, vegetarian: false }
```

What should happen if the pizza doesn't exist?

Make sure your function handles that situation.
