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
});


// Q14. Success and Failure 
// Create a Promise containing:
// let success = true;

// - If true, resolve with "Operation successful".
// - If false, reject with "Operation failed".
// Handle both conditions using .then() and .catch().

const promise2 = new Promise ((resolve,reject) =>{

    let success = true;

    if (success) {

         resolve("operation successful");

    } 
    else {

         reject ("operation failed");

    }

});

promise2.then((result)=>{
    console.log(result);

})

.catch((error)=>{
    console.log(error);
})

// 17. Fetch User from Database 
// Use the following dummy database:
// const users = [
//     { id: 1, name: "Shivam", age: 22 },
//     { id: 2, name: "Rahul", age: 23 },
//     { id: 3, name: "Aman", age: 21 }
// ];

// Create a function called fetchUser(id) that returns a Promise.

// After 2 seconds:
// - Find the user using .find().
// - Resolve with the user object if found.
// - Reject with an error if the user does not exist.


const users = [
    { id: 1, name: "Shivam", age: 22 },
    { id: 2, name: "Rahul", age: 23 },
    { id: 3, name: "Aman", age: 21 }
];

function fetchUser(id) {

    return new Promise ((resolve,reject)=>{

        setTimeout(()=>{

          const user = users.find((user)=> user.id === id);

          if (user) {
            resolve(user);
          }

          else 
          {
            reject("User not found");
          }
 
          },2000);

        });
    }

    fetchUser(2)
    .then ((result)=>{
        console.log(result);
    })

    .catch((error)=>{
        console.log(error);
    })


//     Q20. Create an Async Function 
// Create an async function called getName() that returns "Shivam".

// Perform the following tasks:
// 1. Call the function and print its return value directly.
// 2. Check whether its return value is a Promise using instanceof.
// 3. Receive its fulfilled value using .then().
// 4. Receive its fulfilled value using await inside another async function.

async function getName() {
    return "Shivam Maletha";
}

const result = getName();
console.log(result);

console.log(result instanceof Promise);

result.then((result)=>
console.log(result));

async function displayName() {

    const result = await getName();
    console.log(result);
}


displayName();

// Q21. Convert Promise to Async/Await 
// Convert the following code into async/await syntax.


// const p1 = new Promise((resolve, reject) => {

//     setTimeout(() => {
//         resolve("Data fetched");
//     }, 2000);

// });

// p1.then((data) => {
//     console.log(data);
// })
// .catch((error) => {
//     console.log(error);
// });



// Use:
// - async
// - await
// - try
// - catch



const p3 = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Data fetched");
    }, 2000);

});

async function getData() {

    try {
        const data = await p3;
        console.log(data);
    }

    catch (error) {

        console.log(error);

    }
}
getData();