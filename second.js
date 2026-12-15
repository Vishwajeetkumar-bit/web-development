// let todo = [];
// let req = prompt("pls enter your request: ");
// while (true) {
//     if (req == 'quiet') {
//         console.log("quieting from todo: ");
//         break;
//     } else if (req == 'list') {
//         console.log("__________________________");
//         for (let i = 0; i < todo.length; i++) {
//             console.log(i, todo[i]);
//         }
//         console.log("__________________________");

//     } else if (req == 'add') {
//         let task = prompt("enter the task you want to add: ");
//         todo.push(task);
//         console.log("task added")
//     } else if (req == 'delete') {
//         let task = prompt("enter the task you want to delete: ");
//         let idx = todo.indexOf(task);
//         if (idx != -1) {
//             todo.splice(idx, 1);
//             console.log("task deleted");
//         }
//     } else {
//         prompt("you enterd the wrong req: ");
//     }
//     req = prompt("pls enter your request: ");
// }

// let arr = [1, 2, 4, 6, -1, 2, 9];
// let num = 2;
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === num) {
//         arr.splice(i, 1);
//     }
// }
// console.log(arr);
// // let number = 123456;
// // let count = 0;
// // let copy = number;
// // while (copy > 0) {
// //     count++;
// //     copy = Math.floor(copy / 10);
// // }
// // console.log(`count of no ${number} is=${count}`);
// let number = 12367;
// let copy = number;
// let sum = 0;
// while (copy > 0) {
//     sum += Math.floor(copy % 10);
//     copy = Math.floor(copy / 10);
// }
// number = 5;
// console.log(sum);
// let factorial = 1;
// for (let i = 1; i <= number; i++) {
//     factorial *= i;
// }
// console.log(`factorial of ${number} is = ${factorial}`);
// const post = {
//     username: "@vishwajeet65676",
//     likes: 134,
//     tages: ["@vimal894", 'kamelesh98393'],
// };



//js object literal
const students = {
    name: 'satyam',
    age: 23,
    marks: 96.89,
    branch: "MCA",
    null: "d",
    undefined: "c"
};
const MCA = {
    arjeet: { marks: 18, age: 21 },
    jitender: { marks: 23, age: 25 },
    manshi: { marks: 27, age: 21 },
    neha: { marks: 28, age: 25 },
    saman: { marks: 30, age: 22 }
}
const myFamily = [{
    name: "sanjeev kumar",
    age: 55,
    salary: 17000,
    gender: "male",
    relation: "father"
}, { name: "sangeeta devi", age: 46, gender: "female", salary: 12000, realtion: "mother" }, { name: "satyam kumar", age: 25, salary: 16000, relation: "elder brother" }, { name: "murti devi", age: 77, salary: "No Job", relation: "grand mother" }, { name: "vishwajeet kumar", age: 22, salary: "student" }];