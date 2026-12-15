// let max = prompt("enter the maximum number: ");
// let random = Math.floor(Math.random() * max) + 1;
// // console.log(`random no: ${random}`);
// let guess = prompt("enter the guess No: ");
// while (true) {
//     if (guess == "quiet") {
//         console.log("you quieted the game");
//         break;
//     } else if (guess == random) {
//         console.log("you are right!! congrats!! your random was: ", random);
//         break;
//     } else if (guess < random) {
//         guess = prompt("hint: your guess was too small.pls try again: ");
//     } else {
//         guess = prompt("hint: your geuss was too large.ples try again: ");
//     }
// }


// alert("are you ready for the dice game: ");
// let random = Math.floor(Math.random() * 6) + 1;
// let guess = prompt("enter guess dice no: ");

// while (true) {
//     if (guess == "quiet") {
//         console.log("you quieted the game: ");
//         break;
//     } else if (guess == random) {
//         console.log("you are right!! congrats!! the guess no was: ", random);
//         break;
//     } else if (guess < random) {
//         guess = prompt("hint: your guess was too small.pls try again: ");
//     } else {
//         guess = prompt("hint: your guess was too large.pls try again: ");
//     }
// }//assignment 2

// const car = {
//     name: "maruti",
//     model: "S3-400",
//     color: "yellow"
// }

// const person = {
//     name: "vishwajeet kumar",
//     age: 22,
//     city: "bangaluru"
// }

// function printPoem() {
//     console.log("Twincal twincal little star");
//     console.log("how i wonder what you are");
// };
// printPoem();

// function rollDice() {
//     let rand = Math.floor(Math.random() * 6) + 1;
//     console.log(rand);
// };
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();


// function calAvg(a, b, c) {
//     let avg = a + b + c;
//     console.log("Avg: ", avg);
// };
// calAvg(10, 20, 30);


// //print table
// function printTable(n) {
//     for (let i = n; i <= n * 10; i += n) {
//         console.log(i);
//     }
// };
// printTable(6);

// function sumOfNInt(n) {
//     let sum = 0;
//     for (let i = n; i >= 1; i--) {
//         sum += i;
//     }
//     return sum;
// };
// console.log(sumOfNInt(5));

// let str = ["hi", "hello", "bye", "!"];

// function concat(str) {
//     let result = "";
//     for (let i = 0; i < str.length; i++) {
//         result += str[i];
//     }
//     return result;
// };
// console.log(concat(str));

// function outerFun() {
//     let x = 9;
//     let y = 8;

//     function innerFun() {
//         let a = 9;
//         console.log(x, y);
//     }
//     innerFun();
//     console.log(a);
// }
// outerFun();
// 
function multipleGreet(func, count) {
    for (let i = 0; i < count; i++) {
        console.log(func);
    }
};
//print multiple greet

// let greet = function() {
//     console.log("hello");
// };
// greet();
// greet();
// greet();
// greet();
// greet();
// greet();
// greet();
// multipleGreet(function() { console.log("namasty friends ") }, 5); //greee()x
// let odd = function(n) {
//     console.log(!(n % 2 == 0));
// };

// let even = function(n) {
//     console.log(n % 2 == 0);
// };
// odd(5);
// even(4);

function evenOrOddFactory(request) {
    if (request == "odd") {
        let odd = function(n) {
            console.log(!(n % 2 == 0));
        };
        return odd;
    } else if (request == "even") {
        let even = function(n) {
            console.log(n % 2 == 0);
        };
        return even;
    }
};
let request = "even";
// const calculator = {
//     add: function(a, b) {
//         return a + b;
//     },

//     sub: function(a, b) {
//         return a - b;
//     },
//     mul: function(a, b) {
//         return a * b;
//     }
// };


// const calculator = {
//     add(a, b) {
//         return a + b;
//     },

//     sub(a, b) {
//         return a - b;
//     },
//     mul(a, b) {
//         return a * b;
//     }
// };

// let arr = [1, 2, 6, 8, 10];
// let num = 5;

// function larger(arr, num) {
//     for (let i = 0; i < arr.length; i++) {
//         if (num < arr[i]) {
//             console.log(arr[i]);
//         }
//     }
// };
// larger(arr, num); //extract unick char
// let str = "abcabcdefehty";

// function uniqueChar(str) {
//     let ans = ""
//     for (let i = 0; i < str.length; i++) {
//         let currChar = str[i];
//         if (ans.indexOf(currChar) == -1) {
//             ans += currChar;
//         }
//     }
//     return ans;
// };

// console.log(uniqueChar(str));
// let country = ["india", "united state of america", "chaina", "australia"];

// let large = country[0].length;
// let idx = 0;

// function longerCounty(country) {
//     for (let i = 1; i < country.length; i++) {
//         let currLarge = country[i].length;
//         if (currLarge > large) {
//             large = currLarge;
//             idx = i;
//         }
//     }
//     return country[idx];
// }
// console.log(longerCounty(country));

// let str1 = "aeitya";
// let c = 0;

// function countVowel(str1) {
//     for (let i = 0; i < str1.length; i++) {
//         if (str1[i] == 'a') c++;
//         else if (str1.charAt(i) == 'e') c++;
//         else if (str1.charAt(i) == 'o') c++;
//         else if (str1[i] == 'i') c++;
//         else if (str1[i] == 'u') c++;
//     }
//     return c;
// };



// console.log(countVowel(str1));

// function generateRan(s, e) {
//     let diff = e - s;
//     return Math.floor(Math.random() * diff) + s;
// };
// console.log(generateRan(20, 27));


// console.log("hello");
// console.log("hello");
// console.log("hello");
// console.log("hello");
// try {
//     console.log(a);
// } catch (err) {
//     console.log("caught an error a is not defined");
//     console.log(err);
// }

// console.log("hello2");
// console.log("hell02");
// console.log("hello2");

// let student = {
//     math: 98,
//     science: 69,
//     phy: 78,
//     chem: 87,
//     bio: 98,
//     getAvg() {
//         return (this.phy + this.chem + this.bio) / 3;
//     }

// };
// console.log(student.getAvg());

// function getAvg() {
//     console.log(this)
// };
// const pow = (a, b) => {
//     return a ** b;
// };
// const hello = n => console.log(n);
// const sum = (a, b) => console.log(a + b);
// const add = (a, b) => (a + b);
// const pow1 = (a, b) => (a ** b);
// console.log("hi vishwajeet");
// setTimeout(() => { console.log("apna college") }, 1000);
// console.log("welcome here");
// let id = setInterval(() => {
//     console.log("hello!!");
// }, 1000);


// const student2 = {
//     name: "vishwajeet kumar",
//     age: 23,
//     marks: 79,
//     getName: function() {
//         console.log(this);
//         return this.name;
//     },

//     getMarks: () => {
//         console.log(this);
//         return this.marks;
//     },
//     getInfo1: function() {
//         return this;
//     },
//     getInfo2: () => {
//         return this;
//     }
// };
// const square = (n) => (n * n);

// let id2 = (() => {
//     console.log("hello");
// }, 2000);
// setTimeout((id2) => {
//     clearInterval(id2)
//     console.log("clear Interval ran")
// }, 10000);


// let arr3 = [10, 20, 30, 24];
// let avg = (arr3) => {
//     let sum = 0;
//     for (let i = 0; i < arr3.length; i++) {
//         sum += arr3[i];
//     }
//     return sum / arr.length;
// }

// let check = (n) => n % 2 == 0;

let object = {
    message: "heelo!! world",
    logMessage() {
        console.log(this.message);
    }
};
setTimeout(object.logMessage(), 9000);
let arr = [1, 2, 3, 4, 5];
let print = function(el) {
        console.log(el);
    }
    // arr.forEach(print);
    // arr.forEach((el) => {
    // console.log(el);
    // });

// arr.forEach(function(el) {
//     console.log(el);
// });
let obj = [{
    name: "vishwajeet",
    marks: 98.2
}, {
    name: "saman",
    marks: 95.21
}, {
    name: "satyam",
    marks: 97.2
}];
obj.forEach((el) => {
    console.log(el.marks);
});
let arr1 = [1, 2, 3, 9, 4, 5];

let double = arr1.map((el) => (el * 2));

let student = obj.map((el) => (el.marks / 10));
let even = arr1.filter((n) => (n % 2 == 0));
let odd = arr1.filter((n) => !(n % 2 == 0));

let sum = arr1.reduce((acc, el) => {
    console.log(acc);
    return acc + el;
});

let max = arr1.reduce((max, el) => {
    if (max < el) {
        return el;
    } else {
        return max;
    }
});
let arr2 = [10, 45, 60, 98, 80];
let mul = arr2.every((n) => (n % 10 == 0)); //false
function getMin(arr2) {
    let min = arr2.reduce((min, el) => {
        if (min < el) {
            return min;
        } else {
            return el;
        }
    });
    return min;
}

let mu = (a = 2, b) => (a * b);
let newArr = {...arr2
};

let obj2 = {...obj, id: 123, city: "new York" };
let data = {
    name: "vishwajeet",
    email: "vishwajeet65676@mail.com"
};
let datacopy = {...data, id: 123, contact: 9311245697 };

function min(msg, ...args) {
    console.log(msg);
    return args.reduce((min, el) => {
        if (min > el) {
            return el;
        } else {
            return min;
        }
    });
}
let student4 = {
    name: "harshit",
    age: 18,
    class: 9,
    subjects: ["math", "hindi", "english", "science"],
    username: "harshit125",
    password: "1289467",
    city: "pune",


};

const { username: user, password: secret, city = "mumbai" } = student4;
let arr6 = [1, 2, 3, 4, 5];
const square = arr6.map((el) => (el * el));
const sum1 = arr6.reduce((acc, el) => (acc + el));
const avg = sum1 / arr6.length;
let res = arr6.map((elt) => (elt + 5));
console.log(res);

let strings = ["aman", "raj", "mosham"];
console.log();
let newString = strings.map((elt) => (elt.toUpperCase()));
const doubleAndReturnArgu = (arr, ...args) => [...arr, ...args.map((elt) => (elt * 2))];
const mergeObj = (obj1, ...obj2) => ({...obj1, ...obj2 });
console.log(mergeObj({ a: "a", b: "b" }, { c: "c" }, { d: "d", e: "e" }));