// Task 1.1 – Welcome message

function showWelcomeMessage(){
    console.log(`Welcome to Mario's Pizza!`)    
}

showWelcomeMessage()


//Task 1.2 – Greet the customer
function greetCustomer(customerName){
    console.log(`Hello, ${customerName}! Welcome to Mario's Pizza!`)
}

greetCustomer(`Andreas`)


//Task 1.3 – Calculate a pizza price
function calculatePizzaPrice(pizzaPrice, quantity) {
    return pizzaPrice*quantity
}

console.log(calculatePizzaPrice(14.99, 5))


//Task 2.1 – Check customer eligibility
function getDiscount(totalPrice) {
if (totalPrice < 30) {
    return 0
}
else if (totalPrice >= 30 && totalPrice < 50) {
    return 5
}
else if (totalPrice >= 50 && totalPrice < 100) {
    return 10
}
else if (totalPrice >= 100) {
    return 15
}
}

console.log(getDiscount(-19872489316519))


//Task 2.2 – Calculate the final price
function calculateFinalPrice(totalPrice, discount) {
    return totalPrice*(1-discount/100)
}

console.log(calculateFinalPrice(110, 10))


//🕐 Part 3 – Work with arrays and objects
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

  //Task 3.1 – Display the menu
function displayMenu (menu) {
    for (let i = 0; i < menu.length; i++) {
console.log(`${menu[i].name} ${menu[i].price}`)
}
}
displayMenu (menu) 

//Task 3.2 – Find a pizza
function filterMenu(menu, maxPrice, vegetarian) {

    function checkPizza(pizza) {
        return pizza.price <= maxPrice
            && pizza.vegetarian === vegetarian;
    }

    return menu.filter(checkPizza);
}

console.log(filterMenu(menu, 15, true));