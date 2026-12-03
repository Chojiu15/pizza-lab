const showWelcomeMessage = () => {
 console.log("Welcome to Mario's Pizza!")
}
   showWelcomeMessage()
 
  const greetCustomer = (customerName) => {
  console.log(`Hello, ${customerName}! Welcome to Mario's Pizza!`) 
  }

  greetCustomer("John")
  greetCustomer("Anna")
  greetCustomer("Katya")

  const calculatePizzaPrice = (pizzaPrice, quantity) => pizzaPrice * quantity
  console.log(calculatePizzaPrice(5, 8))
  console.log(calculatePizzaPrice(13, 1))
  console.log(calculatePizzaPrice(10, 2))


const getDiscount = (totalPrice) => {
    if (totalPrice <= 30) {console.log(0)}
   else if (totalPrice > 30 && totalPrice <= 49.99) {console.log(5)}
    else if (totalPrice > 50 && totalPrice <= 99.99) {console.log(10)}
    else {console.log(15)}
}

getDiscount(20);  // 0
getDiscount(35);  // 5
getDiscount(75);  // 10
getDiscount(120); //15


const calculateFinalPrice = (totalPrice, discount) => (totalPrice - discount).toFixed(2)
console.log(calculateFinalPrice(10,2))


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

const displayMenu = (menu) => {
    for (let i = 0; i < menu.length; i++) {
console.log(`${menu[i].name} - ${menu[i].price}€`)
    
}
}

displayMenu(menu)

const findPizza = (menu, pizzaName) =>  {
    for (let i =0; i < menu.length; i++) {
        if (menu[i].name === pizzaName) {
            return menu[i]}

    }
}


const pizza = findPizza(menu, "Pepperoni");

console.log(pizza);

