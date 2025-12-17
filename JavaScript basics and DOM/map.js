// map =>Array ke har element par function chalata hai
// Naya array return karta hai
// ek array ko naya array banana ho
// Original array ko change nahi karta



// let arr = [1, 6, 3, 8];
// console.log(arr);
// let brr = [];
// for (const ele of arr){
//     brr.push(ele*ele);
//     brr.push(ele*2);
// }

// console.log(brr);

// let arr = [1, -6, -3, 8];
// console.log(arr);
// let brr = [];
// for (const ele of arr){
//     brr.push(Math.abs(ele));
// }
// console.log(brr);

// ya

// function twice(ele){
//     return 2*ele;
// }
// let arr = [1, -6, -3, 8];
// console.log(arr);
// let brr = arr.map(twice);
// console.log(brr);

// function twice(ele){
//     return 2*ele;
// }
// function square(ele){
//     return 2*ele;
// }
// let arr = [1, -6, -3, 8];
// console.log(arr);
// let brr = arr.map(square);
// console.log(brr);

// let arr = [1, -6, -3, 8];
// console.log(arr);
// let brr = arr.map((ele)=>{
//     return ele*ele;
// });
// console.log(brr);

// 4 types map ka use kr skta 

function add10(ele) {
  [1, -6, -3, 8];
  return ele + 10;
}
let arr = [1, -6, -3, 8];
console.log(arr);

arr = arr.map(add10);
console.log(arr);

arr = arr.map(function (ele) {
  return ele * ele;
});
console.log(arr);

arr = arr.map((ele) => {
  return ele / 10;
});
console.log(arr);

arr = arr.map((ele) => ele * 2);
console.log(arr);
