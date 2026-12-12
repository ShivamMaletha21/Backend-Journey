// questions on async/await

// Q1. Retrieve a value using await
// Given:
// async function getNumber() {
//     return 100;
// }

// Create another async function called displayNumber().
// - Call getNumber() inside it.
// - Use await to receive the value.
// - Store it in a variable.
// - Print the value.

async function getNumber() {
    return 100;
}

async function DisplayNumber() {

    let p = await getNumber();
    console.log(p);
}

DisplayNumber();


// Q2. Addition using await
// Given:
// async function getNumber() {
//     return 50;
// }

// Create an async function called calculate() that:
// - Receives the value using await.
// - Adds 100 to it.
// - Prints the final result.

async function getNumber() {
    return 50;
}

async function calculate() {
    let value = await getNumber();
    let new_value = value + 100;

    console.log(new_value);
}
calculate();

// Q3. Return an object
// Create an async function called getUser() that returns:
// {
//     name: "Shivam",
//     age: 22,
//     city: "Dehradun"
// }
// Create another async function called displayUser().
// Receive the object using await and print its individual properties.

async function getUser() {

    let user  = {
    name:"shivam",
    age:22,
    city:"dehradun",
    }

    return user;
}

async function displayUser(){

    let value = await getUser();
    console.log(value); 
};

displayUser();

// Q6. Wait for a Promise

// Create an async function that:
// - Waits for p1.
// - Stores its fulfilled value.
// - Prints it.
// Expected output after 2 seconds

const p1 = new Promise ((resolve,reject)=>{

    setTimeout(()=>{
        resolve("Hello Shivam");
    },2000);

});

async function user() {

    let uservalue = await p1;
    console.log(uservalue);
}
user();


