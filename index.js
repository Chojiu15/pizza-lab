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

function displayMenu(menuArray) {
    for (i=0; i < menuArray.length; i++) {
        console.log(`${menuArray[i].name} - ${menuArray[i].price} euros`);
    }
}
displayMenu(menu);
//I didn't fully understand the .find function.
function findPizza(menu, pizza){

    return menu.find(function(foundItem) {
        return foundItem.name === pizza;
    } )
}

const pizza = findPizza(menu, "Pepperoni");

console.log(pizza);


function showWelcomeMessage() {
    console.log("Welcome to Mario's Pizza!");
}

function calculatePizzaPrice(pizzaPrice, quantity){
    console.log("the price is", pizzaPrice * quantity);

}
function getDiscount(totalPrice){
    if (totalPrice < 30){
        return 0;
    }
    else if (totalPrice > 30 && totalPrice < 50) {
        return 5;
    }
    else if (totalPrice >= 50 && totalPrice < 100) {
        return 10;
    }
    else  {
        return 15;
    }
}
function calculateFinalPrice(totalPrice, getDiscount) {
    return totalPrice - (totalPrice * getDiscount / 100);
}

//showWelcomeMessage();
// calculatePizzaPrice(2, 5);
//console.log(getDiscount(calculatePizzaPrice(30, 2)));
//console.log(calculateFinalPrice (100, 10));