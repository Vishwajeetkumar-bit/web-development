// let jsonString = '{"name":"Aarav","age":24}';

// let obj = JSON.parse(jsonString);

// console.log(obj.name);

// let a = {
//     name: "satyam",
//     age: 24
// };
// let jsonObj = JSON.stringify(a);
// console.log(jsonObj);

// let url = "https://catfact.ninja/fact";
// fetch(url).then((res) => {
//     console.log(res);
//     return res.json();
// }).then((data) => {
//     console.log("fact 1: ", data.fact)
//     return fetch(url);
// }).then((res) => {
//     return res.json();
// }).then((data) => { console.log("fact 2: ", data.fact) }).catch((error) => { console.log("ERROR - ", error) });

// console.log("i am vishwajeet kumar");

// let url = "https://catfact.ninja/fact";

// async function getFacts() {
//     try {
//         let res = await fetch(url);
//         let data = await res.json();
//         console.log("fact 1: ", data.fact);

//         let res2 = await fetch(url);
//         let data2 = await res2.json();
//         console.log("fact 2: ", data2.fact);

//     } catch (error) {
//         console.log("ERROR: ", error);
//     }

//     console.log("vimal");
// };
// getFacts();

// //use axios
// let url = "https://catfact.ninja/fact";
// async function getFacts() {
//     try {
//         let res = await axios.get(url);
//         console.log("fact 1: ", res.data.fact);
//     } catch (error) {
//         console.log("ERROR: ", error);

//     }
// }
// getFacts();.

// let jsonString = '{"name":"Aarav","age":24}';

// let obj = JSON.parse(jsonString);

// console.log(obj.name);

// let a = {
//     name: "satyam",
//     age: 24
// };
// let jsonObj = JSON.stringify(a);
// console.log(jsonObj);

// let url = "https://catfact.ninja/fact";
// fetch(url).then((res) => {
//     console.log(res);
//     return res.json();
// }).then((data) => {
//     console.log("fact 1: ", data.fact)
//     return fetch(url);
// }).then((res) => {
//     return res.json();
// }).then((data) => { console.log("fact 2: ", data.fact) }).catch((error) => { console.log("ERROR - ", error) });

// console.log("i am vishwajeet kumar");

// let url = "https://catfact.ninja/fact";

// async function getFacts() {
//     try {
//         let res = await fetch(url);
//         let data = await res.json();
//         console.log("fact 1: ", data.fact);

//         let res2 = await fetch(url);
//         let data2 = await res2.json();
//         console.log("fact 2: ", data2.fact);

//     } catch (error) {
//         console.log("ERROR: ", error);
//     }

//     console.log("vimal");
// };
// getFacts();


//this is for cat api
// let btn = document.querySelector("button");
// btn.addEventListener("click", async() => {
//     // console.log("button was clicked");
//     let fact = await getFacts();
//     let p = document.querySelector("#result");
//     p.innerText = fact;
// });

// let url = "https://catfact.ninja/fact";
// async function getFacts() {
//     try {
//         let res = await axios.get(url);
//         // console.log("fact 1: ", res.data.fact);
//         return res.data.fact;
//     } catch (error) {
//         console.log("ERROR: ", error);
//         return "No Fact Found";
//     }
// }


//this is for dog api
// let url = "https://dog.ceo/api/breeds/image/random";
// let btn = document.querySelector("button");

// btn.addEventListener("click", async() => {
//     let randImg = await getImage();
//     let img = document.querySelector("#result");
//     img.setAttribute("src", randImg);
//     console.log("link: ", randImg);
// });
// async function getImage() {
//     try {
//         let res = await axios.get(url);
//         console.log(res);
//         return res.data.message;
//     } catch (error) {
//         console.log("ERROR: ", error);
//         return "No Image found"
//     }
// } //we can also accept data in ourformat using a header
// async function getData() {
//     try {
//         const config = {
//             header: { Accept: "applicatin/json" }
//         };
//         let res = await axios.get(url, config);
//         console.log(res.data);
//     } catch (error) {
//         console.log("Error: ", error);
//     }
// }


let url = "http://universities.hipolabs.com/search?name=";
// let country = "nepal";
let btn = document.querySelector("button");
btn.addEventListener("click", async() => {
    let country = document.querySelector("input").value;
    console.log(country);

    let colArr = await getCollege(country);
    // console.log(colArr);
    show(colArr);
});

function show(colArr) {
    let list = document.querySelector("#result");
    list.innerText = "";
    for (col of colArr) {
        console.log(col.name);

        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);
    }
}
async function getCollege(country) {
    try {
        let res = await axios.get(url + country);
        console.log(res);
        return res.data;
    } catch (error) {
        console.log("error:  ", error);
        return [];
    }
}