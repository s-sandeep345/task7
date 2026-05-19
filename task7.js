// 1. API Task - User Names Uppercase

let api = "https://jsonplaceholder.typicode.com/users";
fetch(api)
.then(randomData => randomData.json())

.then(jsdata => {
    let upperUsers = jsdata.map(user => {

        return user.username.toUpperCase();
    });

    console.log(upperUsers);
})

.catch(error => {
    console.log(error);
});



// 2. API Task - Expensive Products

let api2 = "https://fakestoreapi.com/products";

fetch(api2)
.then(randomData => randomData.json())

.then(products => {
    let highcostProducts = products.filter(product => {
        return product.price > 100;
    });

    console.log(highcostProducts);
})

.catch(error => {
    console.log(error);
});



// 3. Date Concept Task - Digital Clock

let data = new Date();

let hours = data.getHours();

let minutes = data.getMinutes();

let seconds = data.getSeconds();

console.log(hours + " : " + minutes + " : " + seconds);



// 4. String Concept Task - Username Checker

str = "   Naveen Kumar   ";
console.log(str.trim());
console.log(str.trim().toUpperCase());
console.log(str.trim().toUpperCase().includes("KUMAR"));

//output:
//Naveen Kumar
//NAVEEN KUMAR
//true



// 5. Array Concept Task - Student Rank System

let marks = [450, 300, 700, 200, 900];

marks.sort((a, b) => b - a);

let topMarks = marks.slice(0, 3);

console.log(topMarks);

//output:
//[900, 700, 450]