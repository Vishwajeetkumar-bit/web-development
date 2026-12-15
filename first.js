console.log("hello world!");
console.log("vishwajeet Kumar");
let marks = 76;
if (marks >= 90) {
    console.log("grade:A");
} else if (marks >= 80) {
    console.log("grade:B");
} else {
    console.log("grade:C");
}

let month = "january";
if (month === "january") {
    console.log("the winter month");
} else {
    console.log("not the winter month");
}

let str = "ag";
if ((str[0] === `a`) && (str.length >= 3)) {
    console.log("good string: ");
} else {
    console.log("not a good string");
}


let color = "yellow";
switch (color) {
    case "red":
        console.log("stop");
        break;
    case "green":
        console.log("go");
        break;
    case "yellow":
        console.log("slow down you vehicle");
        break;
    default:
        console.log("light is broken: ");
}
let day = 9;
switch (day) {
    case 1:
        console.log("monday");
        break;
    case 2:
        console.log("tuesday ");
        break;
    case 3:
        console.log("wednesday");
        break;
    case 4:
        console.log("thursday");
        break;
    case 5:
        console.log("friday");
        break;
    case 6:
        console.log("saturday");
        break;
    case 7:
        console.log("sunday");
        break;

    default:
        console.log("invalid day");
}
// console.error("you have enter wrong password: ");
// console.warn("you have enter wrong password: ");
// let firstName = prompt("enter your first name: ");
// let lastName = prompt("enter your last name:");
// alert("welcome to my website: " + firstName + " " + lastName + "!"); //firts assignment question
let n = 100;
if (n % 10 === 0) {
    console.log("good");
} else {
    console.log("bad");
}
// let userName = prompt("enter your name: ");
// let userAge = prompt("enter your age: ");
// alert(userName + " your age is: " + userAge);
// let str1 = "golen string";
// let n1 = str.length;
// if ((str[0] === 'a' &&
//         n > 5) || (str[0] === 'A' &&
//         n > 5)) {
//     console.log("it is golden");
// } else {
//     console.log("not golden");
// }

// let a = 2453;
// let b = 3223;
// let c = 12;
// if ((a > b) && (a > c)) {
//     console.log("a is greater");
// }

// // let e = prompt("reset you name: ");
// // let trimmedName = e.trim();

// // console.log(trimmedName);
// // let name = "Vishwajeet Kumar";
// // name.toUpperCase();
// let name5 = "vimalCodingWala";
// console.log(name5.slice(5, 11));
// let cars = ["BMW", "maruti", "audi", "xuv"];

// let primary = ["red", 'green', "blue"];
// let secondary = ['violet', "orange", "indigo"];
// let colors = ["red", "green", "blue", "violet", "orange", "indigo"];
// let car = ["bmw", "maruti", "audi", "xuv"];
// let months = ["january", "march", "febuary", "november"];
// let lang = ["c", "c++", "java", "python", "javascript"];
// // let str5 = prompt("enter the string: ");
// // console.log(`original string: ${str5}`);
// // console.log(`string without space:${str5.trim()}`);
// let n8 = prompt("enter the number: ");

// // n8 = parseInt(n8);
// // for (let i = n8; i <= n8 * 10; i += n8) {
// //     console.log(i);
// // }
// // for (let i = 9; i <= 90; i += 9) {
// //     console.log(i);
// // }

// const favMovie = "avtar";

// let guess = prompt("guess my favMovie: ");
// // while ((guess != favMovie) && (guess != "quiet")) {
// //     guess = prompt(`wrong guess please enter newguess`);

// // }

// // if (guess === favMovie) {
// //     alert(`congrats!! correct guess: `);
// // } else {
// //     console.log("you quiet from my game: ");
// // }

// while (guess != favMovie) {
//     if (guess === "quiet") {
//         console.log("you quiet");
//         break;
//     }
//     guess = prompt(`wrong guess please enter newguess`);

// }

// if (guess === favMovie) {
//     alert(`congrats!! correct guess: `);
// }
let heroes = [
    ["ironman", "spiderman", "thor"],
    ["superman", "wonder women", "flash"]
];
// for (let i = 0; i < heroes.length; i++) {
//     console.log(heroes[i][2]);
// }
for (list of heroes) {
    for (hero of list)
        console.log(hero);
}
let fruits = ["apple", "mango", "lichi", "guavaa", "orange"];
for (fruit of fruits) {
    console.log(fruit);
}