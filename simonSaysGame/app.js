// let gameSeq = [];
// let userSeq = [];
// let btns = ["yellow", "green", "purple", "red"];
// let started = false;
// let level = 0;

// let h2 = document.querySelector("h2");


// document.addEventListener("keypress", function() {
//     // console.log("game started");
//     if (started == false) {
//         console.log("game started");
//         started = true;


//         levelUp();
//     }
// });

// function btnFlash(btn) {
//     btn.classList.add("flash");
//     setTimeout(function() {
//         btn.classList.remove("flash");
//     }, 250);
// }

// function levelUp() {
//     level++;
//     userSeq = [];
//     h2.innerHTML = `Level ${level}`;

//     let randIdx = Math.floor(Math.random() * 4);
//     let randCol = btns[randIdx];

//     let randBtn = document.querySelector(`.${randCol}`);
//     console.log(randIdx);
//     console.log(randCol);
//     console.log(randBtn);
//     gameSeq.push(randCol);
//     btnFlash(randBtn);
// }

// function checkAns(idx) {
//     if (userSeq[idx] === gameSeq[idx]) {
//         if (userSeq.length == gameSeq.length) {
//             setTimeout(levelUp, 1000);
//         }
//     } else {
//         h2.innerHTML = `Game Over! your score was <b>${level}</b><br/> Press any key to start game.`;
//         document.querySelector("body").style.backgroundColor = "red";
//         setTimeout(function() {
//             document.querySelector("body").style.backgroundColor = "white";
//         }, 150);
//         reset();
//     }
// }

// function btnPress() {
//     let btn = this;
//     btnFlash(btn);


//     userColor = btn.getAttribute("id");
//     userSeq.push(userColor);


//     checkAns(userSeq.length - 1);
// }

// let allBtns = document.querySelectorAll(".btn");
// for (btn of allBtns) {
//     btn.addEventListener("click", btnPress);
// }

// function reset() {
//     started = false;
//     gameSeq = [];
//     userSeq = [];
//     level = 0;
//}



// function one() {
//     return 1;
// }

// function two() {
//     return one() + one();
// }

// function three() {
//     let ans = two() + one();
//     console.log(ans);
// }
// three();


// let h1 = document.querySelector("h1");


// setTimeout(() => { h1.style.color = "red" }, 1000);
// setTimeout(() => { h1.style.color = "orange" }, 2000);
// setTimeout(() => { h1.style.color = "green" }, 3000);

// function changeColor(color) {
//     h1.style.color = color;
// }
// setTimeout(changeColor("red"), 1000);
// setTimeout(changeColor("orange"), 2000);
// setTimeout(changeColor("green"), 3000);
// setTimeout(changeColor("yellow"), 4000);
// function changeColor(color, delay) {
//     setTimeout(() => {
//         h1.style.color = color;
//     }, delay)
// }


// changeColor("red", 1000);
// changeColor("green", 2000);
// changeColor("yellow", 3000);


// function changeColor(color, delay, nextColorChange) {
//     setTimeout(() => {
//         h1.style.color = color;
//         if (nextColorChange) nextColorChange();
//     }, delay);
// }


// changeColor("red", 1000, () => changeColor("orange", 1000, () => { changeColor("yellow", 1000, () => { changeColor("green", 1000) }) }));
// function savetoDb(data, success, failure) {;
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if (internetSpeed > 4) {
//         // console.log("success:you data was saved: ", data);
//         success(data);
//     } else {
//         // console.log("failure:week connection data not saved");
//         failure();
//     }

// }


// savetoDb("lloyd college", (data) => {
//     console.log("success:your data was saved: ", data);
//     savetoDb("MCA", () => {
//         console.log("success2:your data2 was saved: ", data);
//         savetoDb("Vishwajeet Kumar", () => {
//             console.log("success3:your data3was saved: ", data);
//         }, () => { console.log("failure3:week connection data3 not saved"); });
//     }, () => { console.log("failure2:week connection data2 not saved"); });
// }, () => { console.log("failure:week connection data not saved"); });


//store data in db through promise
// function savetoDb(data) {
//     return new Promise((resolve, reject) => {
//         let internetSpeed = Math.floor(Math.random() * 10) + 1;
//         if (internetSpeed > 4) {
//             resolve("success: your data was saved: ", data);
//         } else {
//             reject("failure: week connection.data not saved");
//         }
//     });
// }

// savetoDb("Lloyd College");


// let request = savetoDb("Lloyd College");
// request.then(() => {
//         console.log("promise was Accepted")
//     })
//     .catch(() => {
//         console.log("promise was Rejected")
//     });


//improved version of callback hell

// function savetoDb(data) {
//     return new Promise((resolve, reject) => {
//         let internetSpeed = Math.floor(Math.random() * 10) + 1;
//         if (internetSpeed > 4) {
//             resolve("success: your data was saved: ", data);
//         } else {
//             reject("failure: week connection.data not saved");
//         }
//     });
// }

// savetoDb("Lloyd College").then((result) => {
//         console.log("data1 saved: ");
//         console.log("result of promise: ", result);
//         return savetoDb("MCA");
//     }).then((result) => {
//         console.log("data2 saved: ");
//         console.log("result of promise: ", result);

//         return savetoDb("Vishwajeet Kumar");
//     }).then((result) => {
//         console.log("data3 saved: ");
//         console.log("result of promise: ", result);

//     })
//     .catch((error) => {
//         console.log("promise was Rejected");
//         console.log("error of promise: ", error);

//     });


// function changeColor(color, delay) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             h1.style.color = color;
//             resolve("color changed");
//         }, delay)
//     });
// }
// changeColor("red", 1000).then(() => {
//     console.log("red color was completly changed: ");
//     return changeColor("orange", 1000);
// }).then(() => {
//     console.log("orange color was completly chnaged: ");
//     return changeColor("yellow", 1000);
// }).then(() => {
//     console.log("yellow color was completly changed :");
//     return changeColor("pink", 1000);
// });
// async function greet() {
//     // throw "404 page not found"
//     return "hello";
// }
// greet().then((result) => {
//     console.log("promise was solved");
//     console.log("the result was: ", result);
// }).catch((error) => { console.log("promise was rejected: ", error); });


// let demo = async() => { return 5; };

// function getNum() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let num = Math.floor(Math.random() * 10) + 1;
//             console.log(num);
//             resolve("resolve promise");
//         }, 1000)
//     });
// }
// async function demo() {
//     await getNum();
//     await getNum();
//     await getNum();
//     await getNum();
// }


function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            let rand = Math.floor(Math.random() * 10) + 1;

            if (rand > 5) { reject("promise rejected: "); }
            h1.style.color = color;
            console.log(`color change to ${color}`);
            resolve("color changed");
        }, delay)
    });
}

let h1 = document.querySelector("h1");

async function demo() {
    try {
        await changeColor("red", 1000);
        await changeColor("yellow", 1000);
        await changeColor("pink", 1000);
        await changeColor("blue", 1000);
        await changeColor("black", 1000);
    } catch (error) {
        console.log("error caught: ");
        console.log(error);
    }

    let a = 3;
    console.log(a);
    console.log(a + 3);
}
demo();