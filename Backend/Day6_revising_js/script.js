// Level 1 — Constructor Functions and new

// Q1. Create a User object 
// Create a constructor function called User that accepts:
// - Name
// - Age
// - City
// Create three different objects using the new keyword and print them.

function User (name,age,city) {
    this.name = name;
    this.age = age;
    this.city = city;
}

const user1 = new User("Shivam",22,"Dehradun");
const user2 = new User("Arjun",21,"Delhi");
const user3 = new User("karan",20,"Karnataka");

console.log(user1);
console.log(user2);
console.log(user3);


// Q2. Product Management 
// Create a constructor function called Product with the following properties:
// - Product name
// - Price
// - Quantity


function Product (name,price,quality) {
    this.name = name;
    this.price = price;
    this.quality = quality;
}

const prod1 = new Product ("amla",30,"good");
const prod2 = new Product ("lamda",50,"bad");

console.log(prod1);
console.log(prod2);



// Level 3 — Callback Functions

// Q9. Basic Callback 
// Create a function called greet() that prints "Hello Shivam".
// Create another function called execute() that accepts a callback function and executes it.

function greet () {
    console.log("Hello Shivam");
}

function execute(callback) {
    callback();
}

execute (greet);

// Level 4 — Promises, resolve and reject

// Q13. Create Your First Promise 
// Create a Promise using new Promise() that resolves with:
// Hello Shivam

// Receive and print the result using .then().

const p1 = new Promise ((resolve,reject)=>{

    resolve("hello Shivam, promise");

});

// the callback function inside .then() receives the fulfilled value of the Promise.
p1.then((result)=>{
    console.log(result);
})