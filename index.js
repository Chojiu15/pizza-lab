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

//Welcome message
function showWelcomeMessage(){
    return 'Welcome to Mario\'s Pizza!'
}
console.log(showWelcomeMessage());

//greet customer

function greetCustomer(name){
    return `Hello, ${name}! Welcome to Mario's Pizza!`;
}
console.log(greetCustomer('John'));

//get menu items
function displayMenu(menu) {
    let menuString = "Menu: ";

    for (let i = 0; i < menu.length; i++) {
        menuString += `${menu[i].name} - $${menu[i].price} -${menu[i].vegetarian}`;

        if (i < menu.length - 1) {
            menuString += ", ";
        }
    }

    return menuString;
}
   
console.log(displayMenu(menu));
//find pizza by name
//const pizza = findPizza(menu, "Pepperoni");
function findPizza(menu, pizzaName){
    for (let i = 0; i < menu.length; i++) {
        //console.log("Searching for pizza: " + pizzaName);
        //console.log("Checking menu item: " + menu[i].name.toLowerCase());
        //console.log(pizzaName.toLowerCase());
        if (menu[i].name.toLowerCase() === pizzaName.toLowerCase()) {
            console.log("Pizza found:" +menu[i].name);
           // console.log('Enter the quantity of pizzas you want to order:');
          
           return menu[i].price;
        }
}
        console.log("Pizza not found.");
        return null;
    
}
let price = findPizza(menu, "Pepperoni");
console.log("price of each pizza is: " + price);

//calculate total price
let totalPrice = 0;
function calculateTotalPrice(price, quantity){
    totalPrice = price * quantity;
    return `Total price is ${totalPrice}`;
}
           console.log(calculateTotalPrice(price, 6));


//check customer eligibility for discount
let discountPercentage;
function getDiscount(totalPrice){
    //console.log(totalPrice);
    if (totalPrice < 30) {
        return `Sorry, you are not eligible for a discount.`;
    }else if (totalPrice >= 30 && totalPrice <= 49.99) {
        discountPercentage = 5;
        return `Congratulations! You are eligible for a ${discountPercentage}% discount.`;
    } else if (totalPrice >= 50 && totalPrice <= 99.99) {
        discountPercentage = 10;
        return `Congratulations! You are eligible for a ${discountPercentage}% discount.`;
    } else if (totalPrice >= 100) {
        discountPercentage = 15;
        return `Congratulations! You are eligible for a ${discountPercentage}% discount.`;
    }
}
console.log(getDiscount(totalPrice));// 0
//console.log(getDiscount(35));// 5
//console.log(getDiscount(60));// 10
//onsole.log(getDiscount(100));// 15

//calculate final price after discount
function calculateFinalPrice(totalPrice, discountPercentage){
    const discountAmount = totalPrice * (discountPercentage / 100);
    const finalPrice = totalPrice - discountAmount;
    return `Final price after ${discountPercentage}% discount is ${finalPrice}`;
}

console.log(calculateFinalPrice(totalPrice, discountPercentage)); 

