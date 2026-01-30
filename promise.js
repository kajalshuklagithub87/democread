
// // function saveData(data){
// //     return new Promise((saved, failed) => {
// //         let internetSpeed = Math.floor(Math.random() *10 ) + 1;

// //         if(internetSpeed > 4){
// //             saved("Good Connection");
// //         } else{
// //             failed("week");
// //         }
// //     })
// // }

// // saveData("Sachin")
// // .then(() => {
// //     console.log("Good Connection");
// // })
// // .catch(() => {
// //     console.log("Weeked");
    
// // })
// // saveData("Sachin")
// // .then((res) => {
// //     console.log( res);
// // })
// // .catch((e) => {
// //     console.log(e);
// // })



// // let p = new Promise((resolve, reject) => {
// //     resolve("hello")
// // })

// // p.then((el) => {
// //     console.log(el);
// // })



// // async function get(){
// //     // ab.ab();
// //     // return "Hello3";
// //     throw "404 not found";
// //     // return ["Sachin" ,"Pintu", "Bitu"];
// // }

// // get()
// // .then((res) => {
// //     console.log(res);
// // })
// // .catch((err) => {
// //     console.log(err);
// // })



// // let p = async () => {
// //     return "Hey! world";
// // }



// function hello(){
//     return new Promise((res, rej) => {
//         setTimeout(() => {
//         let num = Math.floor(Math.random() * 10 ) + 1;
//         console.log(num);
//         res();
//     }, 3000)
//     })}


// async function rnum() {
//      await hello();
//     await hello();
//     await hello();
//     await hello();
//     await hello();
//          hello();
// }

// let p = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Done after 2 sec");
//     }, 2000);
// });

// p.then(data => console.log(data));




console.log("Start");

Promise.resolve("Promise resolved")
.then(res => console.log(res));

console.log("End");

