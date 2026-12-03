//Part 1 
//Task 1.1
function showWelcomeMessage(){
    console.log("Welcome to Mario's Pizza!");
}

//Task 1.2
function greetCustomer(customerName){
    console.log(`Hello, ${customerName}! Welcome to Mario's Pizza!`);
}

//Task 1.3
function calculatePizzaPrice(pizzaPrice, quantity){
    return pizzaPrice * quantity;
}

console.log(calculatePizzaPrice(12, 3)); // 36

//Part2 
// Task 2.1
function getDiscount(totalPrice){
    let discount = 0;
    if(totalPrice < 30 ){
        discount = 0;
    }
    else if(totalPrice >= 30 && totalPrice <= 49.99){
        discount = 5;
    }
    else if (totalPrice >= 50 && totalPrice <= 99.99){
        discount = 10;
    }
    else{
        discount = 15;
    }

    return discount;
}

console.log(getDiscount(20));  // 0
console.log(getDiscount(35));  // 5
console.log(getDiscount(75));  // 10
console.log(getDiscount(120)); // 15

//task 2.2
// TODO : Bonus
function calculateFinalPrice(totalPrice, discount){

    // toFixed() format the NUMBER to n 
    return (totalPrice - discount).toFixed(2);
}
console.log(calculateFinalPrice(100, 10)); // 90.00

//Part 3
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

// Task 3.1
function displayMenu(menu){

    for (let i = 0; i < menu.length; i++){
        const pizza = menu[i];
        console.log(`${pizza.name} - $${pizza.price}`);
}
}

 displayMenu(menu)

//Task 3.2
function findPizza(menu, pizzaName) {
    const pizza = menu.find(pizza => pizza.name === pizzaName);
    if (pizza) {
        return pizza;
    } else {
        console.log(`Sorry, we don't have ${pizzaName} on the menu.`);
        return null;
    }
}

const pizza = findPizza(menu, "Pepperoni");

console.log(pizza);