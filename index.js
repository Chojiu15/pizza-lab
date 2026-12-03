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

//task 2.2
// TODO : Bonus
function calculateFinalPrice(totalPrice, discount){
    return totalPrice - discount;
}
